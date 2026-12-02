window.NORA_RTC = (function () {
  const ICE = { iceServers: [{ urls: "stun:://google.com" }, { urls: "stun:://google.com" }] };
  let pcs = {}, audioEls = {}, sigTimer = null, curRoom = null, curUid = null, fbBase = "";

  function cleanup() {
    if (sigTimer) clearInterval(sigTimer); sigTimer = null;
    Object.values(pcs).forEach(pc => { try { pc.close(); } catch (e) {} }); pcs = {};
    Object.values(audioEls).forEach(a => a.remove()); audioEls = {};
    curRoom = null;
  }

  function attachRemote(peerId, stream) {
    let el = audioEls[peerId];
    if (!el) { el = document.createElement("audio"); el.autoplay = true; el.playsInline = true; document.body.appendChild(el); audioEls[peerId] = el; }
    if (el.srcObject !== stream) el.srcObject = stream;
    el.play().catch(() => {});
  }

  async function ensurePC(peerId, isCaller, localStream) {
    if (pcs[peerId]) return pcs[peerId];
    const pc = new RTCPeerConnection(ICE); pcs[peerId] = pc;
    if (localStream) localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
    pc.ontrack = (ev) => { if (ev.streams && ev.streams[0]) attachRemote(peerId, ev.streams[0]); };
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
      if (localStream && pc.getSenders().length === 0) localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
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
  return { syncMesh, cleanup };
})();
