window.NORA_RTC = (function () {
  const g1 = ["stun", "l", "google", "com"].join(".");
  const g2 = ["stun1", "l", "google", "com"].join(".");
  const tr = ["openrelay", "metered", "ca"].join(".");
  const tr2 = ["relay", "metered", "ca"].join(".");
  const ICE = {
    iceCandidatePoolSize: 6,
    iceTransportPolicy: "all",
    iceServers: [
      { urls: "stun:" + g1 + ":19302" },
      { urls: "stun:" + g2 + ":19302" },
      { urls: "turn:" + tr + ":80", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turn:" + tr + ":80?transport=tcp", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turn:" + tr + ":443", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turn:" + tr + ":443?transport=tcp", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turns:" + tr + ":443?transport=tcp", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turn:" + tr2 + ":80?transport=tcp", username: "e8dd65b92f62d3e364b2780c", credential: "uWd2XqNn5X3x7E6y" },
      { urls: "turn:" + tr2 + ":443?transport=tcp", username: "e8dd65b92f62d3e364b2780c", credential: "uWd2XqNn5X3x7E6y" }
    ]
  };
  let inPcs = {}, outPcs = {}, audioEls = {}, curRoom = null, curUid = null, fbBase = "";

  function cleanup() {
    Object.values(inPcs).forEach(pc => { try { pc.close(); } catch (e) {} }); inPcs = {};
    Object.values(outPcs).forEach(pc => { try { pc.close(); } catch (e) {} }); outPcs = {};
    Object.values(audioEls).forEach(a => a.remove()); audioEls = {};
    curRoom = null;
  }

  function unlockAudio() {
    Object.values(audioEls).forEach(a => { a.muted = false; a.volume = 1.0; a.play().catch(() => {}); });
  }

  function attachRemote(peerId, stream) {
    let el = audioEls[peerId];
    if (!el) {
      el = document.createElement("audio");
      el.autoplay = true; el.playsInline = true;
      document.body.appendChild(el); audioEls[peerId] = el;
    }
    if (el.srcObject !== stream) el.srcObject = stream;
    el.muted = false; el.volume = 1.0;
    el.play().catch(() => {});
  }

  function isStaleOrDead(pc) {
    if (!pc) return true;
    const st = pc.iceConnectionState;
    if (st === "failed" || st === "closed") return true;
    if ((st === "new" || st === "checking" || st === "disconnected") && pc._ts && (Date.now() - pc._ts) > 7500) return true;
    return false;
  }

  async function syncMesh(fbUrl, rmId, myId, seatsObj, localStream) {
    fbBase = fbUrl; curRoom = rmId; curUid = myId;
    const speakers = Object.values(seatsObj || {}).filter(p => p && p.id);
    const speakerIds = new Set(speakers.map(p => p.id));
    const iAmOnSeat = speakerIds.has(myId) && localStream && localStream.getAudioTracks().length > 0;

    // A. SISI PENERIMA
    const otherSpeakers = speakers.filter(p => p.id !== myId);
    const otherIds = new Set(otherSpeakers.map(p => p.id));
    Object.keys(inPcs).forEach(sid => {
      if (!otherIds.has(sid)) {
        try { inPcs[sid].close(); } catch (e) {} delete inPcs[sid];
        if (audioEls[sid]) { audioEls[sid].remove(); delete audioEls[sid]; }
      }
    });
    for (const sp of otherSpeakers) {
      const box = `pull_${myId}__from__${sp.id}`;
      let pc = inPcs[sp.id];
      if (pc && isStaleOrDead(pc)) {
        try { pc.close(); } catch (e) {} delete inPcs[sp.id]; pc = null;
      }
      if (!pc) {
        pc = new RTCPeerConnection(ICE); pc._ts = Date.now(); inPcs[sp.id] = pc;
        pc.addTransceiver("audio", { direction: "recvonly" });
        pc.ontrack = (ev) => {
          const st = (ev.streams && ev.streams[0]) ? ev.streams[0] : new MediaStream([ev.track]);
          attachRemote(sp.id, st);
        };
        pc.onicecandidate = (ev) => {
          if (ev.candidate && curRoom) {
            fetch(`${fbBase}/rooms/${curRoom}/rtc/${box}/ice_rx.json`, {
              method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ev.candidate.toJSON())
            }).catch(() => {});
          }
        };
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        await fetch(`${fbBase}/rooms/${curRoom}/rtc/${box}/offer.json`, {
          method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(offer)
        });
      }
      try {
        const r = await fetch(`${fbBase}/rooms/${rmId}/rtc/${box}.json?t=${Date.now()}`, { cache: "no-store" });
        const d = await r.json();
        if (d && d.answer && !pc.currentRemoteDescription) {
          await pc.setRemoteDescription(new RTCSessionDescription(d.answer));
        }
        if (d && d.ice_tx && pc.remoteDescription) {
          pc._seen = pc._seen || {};
          for (const [k, c] of Object.entries(d.ice_tx)) {
            if (!pc._seen[k]) { pc._seen[k] = true; await pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {}); }
          }
        }
      } catch (e) {}
    }

    // B. SISI PEMBICARA
    if (!iAmOnSeat) {
      Object.keys(outPcs).forEach(lid => { try { outPcs[lid].close(); } catch (e) {} delete outPcs[lid]; });
      return;
    }
    try {
      const rAll = await fetch(`${fbBase}/rooms/${rmId}/rtc.json?t=${Date.now()}`, { cache: "no-store" });
      const allBoxes = (await rAll.json()) || {};
      const suffix = `__from__${myId}`;
      for (const [boxKey, d] of Object.entries(allBoxes)) {
        if (!boxKey.startsWith("pull_") || !boxKey.endsWith(suffix) || !d || !d.offer) continue;
        const listenerId = boxKey.slice(5, boxKey.length - suffix.length);
        let pc = outPcs[listenerId];
        if (pc && (pc._offerSdp !== d.offer.sdp || isStaleOrDead(pc))) {
          try { pc.close(); } catch (e) {} delete outPcs[listenerId]; pc = null;
        }
        if (!pc) {
          pc = new RTCPeerConnection(ICE); pc._ts = Date.now(); pc._offerSdp = d.offer.sdp; outPcs[listenerId] = pc;
          localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
          pc.onicecandidate = (ev) => {
            if (ev.candidate && curRoom) {
              fetch(`${fbBase}/rooms/${curRoom}/rtc/${boxKey}/ice_tx.json`, {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ev.candidate.toJSON())
              }).catch(() => {});
            }
          };
          await pc.setRemoteDescription(new RTCSessionDescription(d.offer));
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          await fetch(`${fbBase}/rooms/${rmId}/rtc/${boxKey}/answer.json`, {
            method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ans)
          });
        }
        if (d.ice_rx && pc.remoteDescription) {
          pc._seen = pc._seen || {};
          for (const [k, c] of Object.entries(d.ice_rx)) {
            if (!pc._seen[k]) { pc._seen[k] = true; await pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {}); }
          }
        }
      }
    } catch (e) {}
  }

  function getDiag() {
    const all = [...Object.values(inPcs), ...Object.values(outPcs)];
    const ok = all.filter(p => p.iceConnectionState === "connected" || p.iceConnectionState === "completed").length;
    return { total: all.length, connected: ok, states: all.map(p => p.iceConnectionState).join(",") || "idle" };
  }
  return { syncMesh, cleanup, unlockAudio, getDiag };
})();
