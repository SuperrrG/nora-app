window.NORA_RTC = (function () {
  const g1 = ["stun", "l", "google", "com"].join(".");
  const g2 = ["stun1", "l", "google", "com"].join(".");
  const tr = ["openrelay", "metered", "ca"].join(".");
  const ICE = {
    iceServers: [
      { urls: "stun:" + g1 + ":19302" },
      { urls: "stun:" + g2 + ":19302" },
      { urls: "turn:" + tr + ":80", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turn:" + tr + ":443", username: "openrelayproject", credential: "openrelayproject" }
    ]
  };
  let outPcs = {}, inPcs = {}, audioEls = {}, actx = null, curRoom = null, curUid = null, fbBase = "";

  function cleanup() {
    Object.values(outPcs).forEach(pc => { try { pc.close(); } catch (e) {} }); outPcs = {};
    Object.values(inPcs).forEach(pc => { try { pc.close(); } catch (e) {} }); inPcs = {};
    Object.values(audioEls).forEach(a => a.remove()); audioEls = {};
    curRoom = null;
  }

  function unlockAudio() {
    if (!actx && (window.AudioContext || window.webkitAudioContext)) {
      try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    }
    if (actx && actx.state === "suspended") actx.resume().catch(() => {});
    Object.values(audioEls).forEach(a => { a.muted = false; a.volume = 1.0; a.play().catch(() => {}); });
  }

  function attachRemote(peerId, stream) {
    unlockAudio();
    let el = audioEls[peerId];
    if (!el) {
      el = document.createElement("audio");
      el.autoplay = true; el.playsInline = true;
      document.body.appendChild(el); audioEls[peerId] = el;
    }
    if (el.srcObject !== stream) el.srcObject = stream;
    el.muted = false; el.volume = 1.0;
    el.play().catch(() => {});
    if (actx && !el._ctxConnected) {
      try { const src = actx.createMediaStreamSource(stream); src.connect(actx.destination); el._ctxConnected = true; } catch (e) {}
    }
  }

  async function syncMesh(fbUrl, rmId, myId, seatsObj, localStream, _ep, membersObj) {
    fbBase = fbUrl; curRoom = rmId; curUid = myId;
    const speakers = Object.values(seatsObj || {}).filter(p => p && p.id);
    const speakerIds = new Set(speakers.map(p => p.id));
    const iAmOnSeat = speakerIds.has(myId) && localStream && localStream.getAudioTracks().length > 0;

    // 1. Jika saya duduk di kursi, kirim suara saya ke setiap peserta lain di room
    const allIds = new Set([...Object.keys(membersObj || {}), ...speakerIds]);
    allIds.delete(myId);
    if (!iAmOnSeat) {
      Object.keys(outPcs).forEach(tid => { try { outPcs[tid].close(); } catch (e) {} delete outPcs[tid]; });
    } else {
      Object.keys(outPcs).forEach(tid => { if (!allIds.has(tid)) { try { outPcs[tid].close(); } catch (e) {} delete outPcs[tid]; } });
      for (const tid of allIds) {
        const box = `${myId}__to__${tid}`;
        let pc = outPcs[tid];
        if (pc && (pc.iceConnectionState === "failed" || pc.iceConnectionState === "closed")) {
          try { pc.close(); } catch (e) {} delete outPcs[tid]; pc = null;
        }
        if (!pc) {
          pc = new RTCPeerConnection(ICE); outPcs[tid] = pc;
          localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
          pc.onicecandidate = (ev) => {
            if (ev.candidate && curRoom) {
              fetch(`${fbBase}/rooms/${curRoom}/rtc/${box}/ice_spk.json`, {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ev.candidate.toJSON())
              }).catch(() => {});
            }
          };
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          await fetch(`${fbBase}/rooms/${curRoom}/rtc/${box}.json`, {
            method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ offer })
          });
        }
        try {
          const r = await fetch(`${fbBase}/rooms/${rmId}/rtc/${box}.json?t=${Date.now()}`, { cache: "no-store" });
          const d = await r.json();
          if (d && d.answer && !pc.currentRemoteDescription) {
            await pc.setRemoteDescription(new RTCSessionDescription(d.answer));
          }
          if (d && d.ice_lis && pc.remoteDescription) {
            pc._seen = pc._seen || {};
            for (const [k, c] of Object.entries(d.ice_lis)) {
              if (!pc._seen[k]) { pc._seen[k] = true; await pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {}); }
            }
          }
        } catch (e) {}
      }
    }

    // 2. Terima suara dari setiap pembicara lain yang duduk di kursi
    const otherSpeakers = speakers.filter(p => p.id !== myId);
    const otherSpkIds = new Set(otherSpeakers.map(p => p.id));
    Object.keys(inPcs).forEach(sid => {
      if (!otherSpkIds.has(sid)) {
        try { inPcs[sid].close(); } catch (e) {} delete inPcs[sid];
        if (audioEls[sid]) { audioEls[sid].remove(); delete audioEls[sid]; }
      }
    });
    for (const sp of otherSpeakers) {
      const box = `${sp.id}__to__${myId}`;
      try {
        const r = await fetch(`${fbBase}/rooms/${rmId}/rtc/${box}.json?t=${Date.now()}`, { cache: "no-store" });
        const d = await r.json();
        if (!d || !d.offer) continue;
        let pc = inPcs[sp.id];
        if (pc && (pc._offerSdp !== d.offer.sdp || pc.iceConnectionState === "failed")) {
          try { pc.close(); } catch (e) {} delete inPcs[sp.id]; pc = null;
        }
        if (!pc) {
          pc = new RTCPeerConnection(ICE); pc._offerSdp = d.offer.sdp; inPcs[sp.id] = pc;
          pc.ontrack = (ev) => {
            const st = (ev.streams && ev.streams[0]) ? ev.streams[0] : new MediaStream([ev.track]);
            attachRemote(sp.id, st);
          };
          pc.onicecandidate = (ev) => {
            if (ev.candidate && curRoom) {
              fetch(`${fbBase}/rooms/${curRoom}/rtc/${box}/ice_lis.json`, {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ev.candidate.toJSON())
              }).catch(() => {});
            }
          };
          await pc.setRemoteDescription(new RTCSessionDescription(d.offer));
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          await fetch(`${fbBase}/rooms/${rmId}/rtc/${box}/answer.json`, {
            method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ans)
          });
        }
        if (d.ice_spk && pc.remoteDescription) {
          pc._seen = pc._seen || {};
          for (const [k, c] of Object.entries(d.ice_spk)) {
            if (!pc._seen[k]) { pc._seen[k] = true; await pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {}); }
          }
        }
      } catch (e) {}
    }
  }

  function getDiag() {
    const all = [...Object.values(outPcs), ...Object.values(inPcs)];
    const ok = all.filter(p => p.iceConnectionState === "connected" || p.iceConnectionState === "completed").length;
    return { total: all.length, connected: ok };
  }
  return { syncMesh, cleanup, unlockAudio, getDiag };
})();
