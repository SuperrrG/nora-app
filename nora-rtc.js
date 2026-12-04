(function(){
  if (window.LivekitClient || window._lkLoading) return;
  window._lkLoading = true;
  const urls = [
    "https://unpkg.com",
    "https://jsdelivr.net",
    "https://cloudflare.com"
  ];
  let idx = 0;
  function loadNext(){
    if (window.LivekitClient) {
      if (window._lastRtcArgs && window.NORA_RTC) {
        const a = window._lastRtcArgs;
        window.NORA_RTC.syncMesh(a[0], a[1], a[2], a[3], a[4]);
      }
      return;
    }
    if (idx >= urls.length) {
      if (window.NORA_RTC) window.NORA_RTC._setStatus("🔴 Gagal memuat modul suara");
      return;
    }
    const s = document.createElement("script");
    s.src = urls[idx++]; s.async = true;
    s.onload = () => {
      if (window._lastRtcArgs && window.NORA_RTC) {
        const a = window._lastRtcArgs;
        window.NORA_RTC.syncMesh(a[0], a[1], a[2], a[3], a[4]);
      }
    };
    s.onerror = loadNext;
    document.head.appendChild(s);
  }
  loadNext();
})();

window.NORA_RTC = (function () {
  const LK_URL = "wss://nora-5ocnazu5.livekit.cloud";
  const WORKER_URL = "https://workers.dev";
  let lkRoom = null, curRoom = null, curUid = null, curCanPub = false;
  let audioEls = {}, connecting = false, lastStatus = "🟡 Menyiapkan suara...";

  function setStatus(txt) {
    lastStatus = txt;
    let badge = document.getElementById("nora-rtc-badge");
    if (!badge && document.body.classList.contains("in-room-mode")) {
      badge = document.createElement("div");
      badge.id = "nora-rtc-badge";
      badge.style.cssText = "position:fixed;top:52px;left:50%;transform:translateX(-50%);z-index:950;background:rgba(15,13,24,.82);border:1px solid rgba(167,139,250,.35);color:#e9d5ff;font-size:10.5px;font-weight:800;padding:3px 11px;border-radius:99px;pointer-events:none;backdrop-filter:blur(4px);";
      document.body.appendChild(badge);
    }
    if (badge) {
      if (!document.body.classList.contains("in-room-mode")) { badge.remove(); return; }
      badge.innerText = txt;
    }
  }

  function cleanup() {
    try { if (lkRoom) lkRoom.disconnect(); } catch (e) {}
    lkRoom = null; curRoom = null; curUid = null; curCanPub = false; connecting = false;
    Object.values(audioEls).forEach(a => { try { a.remove(); } catch (e) {} });
    audioEls = {};
    const b = document.getElementById("nora-rtc-badge"); if (b) b.remove();
  }

  function unlockAudio() {
    try { if (lkRoom && lkRoom.startAudio) lkRoom.startAudio().catch(() => {}); } catch (e) {}
    Object.values(audioEls).forEach(a => {
      try { a.muted = false; a.volume = 1.0; a.play().catch(() => {}); } catch (e) {}
    });
  }

  async function syncMesh(fbUrl, rmId, myId, seatsObj, localStream) {
    window._lastRtcArgs = [fbUrl, rmId, myId, seatsObj, localStream];
    if (!rmId || !myId) return;
    if (!window.LivekitClient) { setStatus("🟡 Memuat modul suara..."); return; }

    const speakers = Object.values(seatsObj || {}).filter(p => p && p.id);
    const speakerIds = new Set(speakers.map(p => p.id));
    const iAmOnSeat = speakerIds.has(myId);
    const micTrack = (localStream && localStream.getAudioTracks && localStream.getAudioTracks()[0]) || null;
    const wantMicOn = iAmOnSeat && (!micTrack || micTrack.enabled !== false);

    if (lkRoom && (curRoom !== rmId || curUid !== myId || (iAmOnSeat && !curCanPub))) {
      cleanup();
    }

    if (!lkRoom && !connecting) {
      connecting = true;
      setStatus("🟡 Menyambung suara LiveKit...");
      try {
        const q = `${WORKER_URL}?room=${encodeURIComponent(rmId)}&id=${encodeURIComponent(myId)}&pub=${iAmOnSeat ? 1 : 0}`;
        const res = await fetch(q, { cache: "no-store" });
        const data = await res.json();
        if (!data || !data.token) {
          setStatus("🔴 Gagal mengambil kunci suara");
          connecting = false;
          return;
        }

        const LK = window.LivekitClient;
        const room = new LK.Room({
          adaptiveStream: true,
          dynacast: true,
          audioCaptureDefaults: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });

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
            setStatus("🟢 Suara LiveKit Aktif (Mendengar)");
          }
        });

        room.on(LK.RoomEvent.TrackUnsubscribed, (track, pub, participant) => {
          try { track.detach().forEach(el => el.remove()); } catch (e) {}
          const pid = participant && participant.identity;
          if (pid && audioEls[pid]) delete audioEls[pid];
        });

        room.on(LK.RoomEvent.Disconnected, () => {
          lkRoom = null;
          setStatus("🟡 Terputus, menyambung ulang...");
        });

        await room.connect(LK_URL, data.token);
        lkRoom = room; curRoom = rmId; curUid = myId; curCanPub = iAmOnSeat;
        unlockAudio();
        setStatus(iAmOnSeat ? "🟢 Terhubung • Mikrofon Siap" : "🟢 Terhubung • Mode Pendengar");
      } catch (e) {
        lkRoom = null;
        setStatus("🔴 Gagal sambung: " + (e && e.message ? e.message.slice(0, 28) : "jaringan"));
      } finally {
        connecting = false;
      }
    }

    if (!lkRoom || lkRoom.state !== "connected") return;

    try {
      if (iAmOnSeat) {
        if (lkRoom.localParticipant.isMicrophoneEnabled !== wantMicOn) {
          await lkRoom.localParticipant.setMicrophoneEnabled(wantMicOn);
        }
        setStatus(wantMicOn ? "🟢 LiveKit Aktif • Mic Hidup" : "🟠 LiveKit Aktif • Mic Bisu");
      } else if (lkRoom.localParticipant.isMicrophoneEnabled) {
        await lkRoom.localParticipant.setMicrophoneEnabled(false);
        setStatus("🟢 Terhubung • Mode Pendengar");
      }
    } catch (e) {
      setStatus("🔴 Izin mic ditolak browser");
    }
  }

  function getDiag() {
    if (!lkRoom) return { total: 0, connected: 0, states: lastStatus };
    const st = lkRoom.state || "idle";
    return { total: 1, connected: st === "connected" ? 1 : 0, states: lastStatus };
  }

  return { syncMesh, cleanup, unlockAudio, getDiag, _setStatus: setStatus };
})();
document.addEventListener("touchstart", () => { if (window.NORA_RTC) window.NORA_RTC.unlockAudio(); }, { passive: true });
document.addEventListener("click", () => { if (window.NORA_RTC) window.NORA_RTC.unlockAudio(); }, { passive: true });
