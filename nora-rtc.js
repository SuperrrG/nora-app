window.NORA_RTC = (function () {
  const gHost = ["stun", "l", "google", "com"].join(".");
  const gHost2 = ["stun1", "l", "google", "com"].join(".");
  const tHost = ["openrelay", "metered", "ca"].join(".");
  const ICE = {
    iceServers: [
      { urls: "stun:" + gHost + ":19302" },
      { urls: "stun:" + gHost2 + ":19302" },
      { urls: "turn:" + tHost + ":80", username: "openrelayproject", credential: "openrelayproject" },
      { urls: "turn:" + tHost + ":443", username: "openrelayproject", credential: "openrelayproject" }
    ]
  };
  let pcs = {}, audioEls = {}, curRoom = null, curUid = null, fbBase = "";

  function cleanup() {
    Object.values(pcs).forEach(pc => { try { pc.close(); } catch (e) {} }); pcs = {};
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

  async function ensurePC(peerId, isCaller, localStream) {
    if (pcs[peerId]) {
      const st = pcs[peerId].iceConnectionState;
      if (st === "failed" || st === "closed") { try { pcs[peerId].close(); } catch (e) {} delete pcs[peerId]; }
      else {
        if (localStream) {
          const track = localStream.getAudioTracks()[0];
          const snd = pcs[peerId].getSenders().find(s => s.track && s.track.kind === "audio");
          if (track && snd && snd.track !== track) await snd.replaceTrack(track).catch(() => {});
          else if (track && !snd) pcs[peerId].addTrack(track, localStream);
        }
        return pcs[peerId];
      }
    }
    const pc = new RTCPeerConnection(ICE); pcs[peerId] = pc;
    if (localStream) localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
    else pc.addTransceiver("audio", { direction: "recvonly" });
    pc.ontrack = (ev) => {
      const st = (ev.streams && ev.streams[0]) ? ev.streams[0] : new MediaStream([ev.track]);
      attachRemote(peerId, st);
    };
    const pairKey = [curUid, peerId].sort().join("__");
    pc.onicecandidate = (ev) => {
      if (ev.candidate && curRoom) {
        fetch(`${fbBase}/rooms/${curRoom}/rtc/${pairKey}/ice_${curUid}.json`, {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ev.candidate.toJSON())
        }).catch(() => {});
      }
    };
    if (isCaller) {
      const offer = await pc.createOffer({ offerToReceiveAudio: true });
      await pc.setLocalDescription(offer);
      await fetch(`${fbBase}/rooms/${curRoom}/rtc/${pairKey}/offer.json`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from: curUid, sdp: offer })
      });
    }
    return pc;
  }

  async function syncMesh(fbUrl, rmId, myId, seatsObj, localStream) {
    fbBase = fbUrl; curRoom = rmId; curUid = myId;
    const speakers = Object.values(seatsObj || {}).filter(p => p && p.id && p.id !== myId);
    const activeIds = new Set(speakers.map(p => p.id));
    Object.keys(pcs).forEach(pid => { if (!activeIds.has(pid)) { try { pcs[pid].close(); } catch (e) {} delete pcs[pid]; } });
    for (const sp of speakers) {
      const pairKey = [myId, sp.id].sort().join("__");
      const iAmCaller = myId < sp.id;
      const pc = await ensurePC(sp.id, iAmCaller, localStream);
      try {
        const res = await fetch(`${fbBase}/rooms/${rmId}/rtc/${pairKey}.json?t=${Date.now()}`, { cache: "no-store" });
        const sig = await res.json();
        if (!sig) continue;
        if (!iAmCaller && sig.offer && sig.offer.from === sp.id && !pc.currentRemoteDescription) {
          await pc.setRemoteDescription(new RTCSessionDescription(sig.offer.sdp));
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          await fetch(`${fbBase}/rooms/${rmId}/rtc/${pairKey}/answer.json`, {
            method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ from: myId, sdp: ans })
          });
        }
        if (iAmCaller && sig.answer && sig.answer.from === sp.id && !pc.currentRemoteDescription) {
          await pc.setRemoteDescription(new RTCSessionDescription(sig.answer.sdp));
        }
        const remIce = sig["ice_" + sp.id];
        if (remIce && pc.remoteDescription) {
          pc._seenIce = pc._seenIce || {};
          for (const [k, cand] of Object.entries(remIce)) {
            if (!pc._seenIce[k]) { pc._seenIce[k] = true; await pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {}); }
          }
        }
      } catch (e) {}
    }
  }
  function getDiag() {
    const list = Object.values(pcs);
    const ok = list.filter(p => p.iceConnectionState === "connected" || p.iceConnectionState === "completed").length;
    return { total: list.length, connected: ok };
  }
  return { syncMesh, cleanup, unlockAudio, getDiag };
})();
