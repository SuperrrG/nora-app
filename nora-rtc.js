(function(){
  if (window.LivekitClient || window._lkLoading) return;
  window._lkLoading = true;
  const urls = [
    "https://unpkg.com",
    "https://jsdelivr.net"
  ];
  let idx = 0;
  function loadNext(){
    if (window.LivekitClient || idx >= urls.length) return;
    const s = document.createElement("script");
    s.src = urls[idx++]; s.async = true;
    s.onerror = loadNext;
    document.head.appendChild(s);
  }
  loadNext();
})();
window.NORA_RTC = (function () {
  const LK_URL = "wss://nora-5ocnazu5.livekit.cloud";
  const WORKER_URL = "https://workers.dev";
  let lkRoom = null, curRoom = null, curUid = null, curCanPub = false;
  let pubTrack = null, audioEls = {}, connecting = false;

  function cleanup() {
    try { if (lkRoom) lkRoom.disconnect(); } catch (e) {}
    lkRoom = null; curRoom = null; curUid = null; curCanPub = false; pubTrack = null; connecting = false;
    Object.values(audioEls).forEach(a => { try { a.remove(); } catch (e) {} });
    audioEls = {};
  }

  function unlockAudio() {
    try { if (lkRoom && lkRoom.startAudio) lkRoom.startAudio().catch(() => {}); } catch (e) {}
    Object.values(audioEls).forEach(a => {
      try { a.muted = false; a.volume = 1.0; a.play().catch(() => {}); } catch (e) {}
    });
  }

  async function syncMesh(fbUrl, rmId, myId, seatsObj, localStream) {
    if (!window.LivekitClient || !rmId || !myId) return;
    const speakers = Object.values(seatsObj || {}).filter(p => p && p.id);
    const speakerIds = new Set(speakers.map(p => p.id));
    const micTrack = (localStream && localStream.getAudioTracks && localStream.getAudioTracks()[0]) || null;
    const iAmOnSeat = speakerIds.has(myId) && !!micTrack;

    // Jika pindah ruang, ganti akun, atau status pendengar naik menjadi pembicara (perlu izin kirim suara baru)
    if (lkRoom && (curRoom !== rmId || curUid !== myId || (iAmOnSeat && !curCanPub))) {
      cleanup();
    }

    if (!lkRoom && !connecting) {
      connecting = true;
      try {
        const q = `${WORKER_URL}?room=${encodeURIComponent(rmId)}&id=${encodeURIComponent(myId)}&pub=${iAmOnSeat ? 1 : 0}`;
        const res = await fetch(q, { cache: "no-store" });
        const data = await res.json();
        if (!data || !data.token) { connecting = false; return; }

        const LK = window.LivekitClient;
        const room = new LK.Room({ adaptiveStream: true, dynacast: true });

        room.on(LK.RoomEvent.TrackSubscribed, (track, pub, participant) => {
          if (track.kind === LK.Track.Kind.Audio) {
            const pid = participant.identity || ("p_" + Date.now());
            if (audioEls[pid]) { try { audioEls[pid].remove(); } catch (e) {} }
            const el = track.attach();
            el.autoplay = true; el.playsInline = true; el.setAttribute("playsinline", "");
            el.muted = false; el.volume = 1.0;
            document.body.appendChild(el);
            audioEls[pid] = el;
            el.play().catch(() => {});
          }
        });

        room.on(LK.RoomEvent.TrackUnsubscribed, (track, pub, participant) => {
          try { track.detach().forEach(el => el.remove()); } catch (e) {}
          const pid = participant && participant.identity;
          if (pid && audioEls[pid]) { delete audioEls[pid]; }
        });

        room.on(LK.RoomEvent.Disconnected, () => {
          lkRoom = null; pubTrack = null;
        });

        await room.connect(LK_URL, data.token);
        lkRoom = room; curRoom = rmId; curUid = myId; curCanPub = iAmOnSeat;
        unlockAudio();
      } catch (e) {
        lkRoom = null;
      } finally {
        connecting = false;
      }
    }

    if (!lkRoom || lkRoom.state !== "connected") return;

    // Kelola pengiriman suara mikrofon saat di kursi
    if (iAmOnSeat && micTrack) {
      if (!pubTrack || pubTrack.mediaStreamTrack !== micTrack) {
        try {
          if (pubTrack) await lkRoom.localParticipant.unpublishTrack(pubTrack);
        } catch (e) {}
        try {
          const LK = window.LivekitClient;
          const localAudio = new LK.LocalAudioTrack(micTrack, undefined, false);
          await lkRoom.localParticipant.publishTrack(localAudio, {
            name: "mic",
            source: LK.Track.Source.Microphone
          });
          pubTrack = localAudio;
        } catch (e) {}
      }
      if (pubTrack) {
        try {
          if (micTrack.enabled && pubTrack.isMuted) await pubTrack.unmute();
          else if (!micTrack.enabled && !pubTrack.isMuted) await pubTrack.mute();
        } catch (e) {}
      }
    } else if (!iAmOnSeat && pubTrack) {
      try { await lkRoom.localParticipant.unpublishTrack(pubTrack); } catch (e) {}
      pubTrack = null;
    }
  }

  function getDiag() {
    if (!lkRoom) return { total: 0, connected: 0, states: "idle" };
    const st = lkRoom.state || "idle";
    return { total: 1, connected: st === "connected" ? 1 : 0, states: "livekit:" + st };
  }

  return { syncMesh, cleanup, unlockAudio, getDiag };
})();
document.addEventListener("touchstart", () => { if (window.NORA_RTC) window.NORA_RTC.unlockAudio(); }, { passive: true });
document.addEventListener("click", () => { if (window.NORA_RTC) window.NORA_RTC.unlockAudio(); }, { passive: true });
