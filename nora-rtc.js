(function(){
  if (window.LivekitClient || window._lkLoading) return;
  window._lkLoading = true;
  var s = document.createElement("script");
  s.src = "livekit-client.min.js?v=104";
  s.onload = function() {
    if (window._lastRtcArgs && window.NORA_RTC) {
      var a = window._lastRtcArgs;
      window.NORA_RTC.syncMesh(a[0], a[1], a[2], a[3], a[4]);
    }
  };
  s.onerror = function() {
    if (window.NORA_RTC) window.NORA_RTC._setStatus("🔴 Modul suara tidak ditemukan");
  };
  document.head.appendChild(s);
})();

window.NORA_RTC = (function () {
  var LK_URL = "wss://nora-5ocnazu5.livekit.cloud";
  var LK_KEY = "APIpTRbu9r5CwqC";
  var LK_SEC = "8fy1cp33S0Eh6dOIZXHqbGpjB7hqal0opRayUgyvDxI";
  var lkRoom = null, curRoom = null, curUid = null, curCanPub = false;
  var audioEls = {}, connecting = false, lastStatus = "🟡 Menyiapkan suara...";

  function b64u(buf) {
    var bytes = buf instanceof Uint8Array ? buf : new TextEncoder().encode(buf);
    var bin = "";
    bytes.forEach(function(b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  async function buatKunciLokal(room, identity, canPublish) {
    var now = Math.floor(Date.now() / 1000);
    var hdr = b64u(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    var pay = b64u(JSON.stringify({
      iss: LK_KEY,
      sub: identity,
      name: identity,
      iat: now,
      nbf: now - 15,
      exp: now + 86400,
      video: {
        room: room,
        roomJoin: true,
        canPublish: !!canPublish,
        canSubscribe: true,
        canPublishData: true
      }
    }));
    var data = hdr + "." + pay;
    var key = await window.crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(LK_SEC),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    var sig = await window.crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
    return data + "." + b64u(new Uint8Array(sig));
  }

  function setStatus(txt) {
    lastStatus = txt;
    var badge = document.getElementById("nora-rtc-badge");
    if (!badge && document.body.classList.contains("in-room-mode")) {
      badge = document.createElement("div");
      badge.id = "nora-rtc-badge";
      badge.style.cssText = "position:fixed;top:52px;left:50%;transform:translateX(-50%);z-index:950;background:rgba(15,13,24,.88);border:1px solid rgba(167,139,250,.4);color:#e9d5ff;font-size:10.5px;font-weight:800;padding:4px 12px;border-radius:99px;pointer-events:none;backdrop-filter:blur(4px);max-width:88vw;text-align:center;";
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
    Object.values(audioEls).forEach(function(a) { try { a.remove(); } catch (e) {} });
    audioEls = {};
    var b = document.getElementById("nora-rtc-badge"); if (b) b.remove();
  }

  function unlockAudio() {
    try { if (lkRoom && lkRoom.startAudio) lkRoom.startAudio().catch(function() {}); } catch (e) {}
    Object.values(audioEls).forEach(function(a) {
      try { a.muted = false; a.volume = 1.0; a.play().catch(function() {}); } catch (e) {}
    });
  }

  async function syncMesh(fbUrl, rmId, myId, seatsObj, localStream) {
    window._lastRtcArgs = [fbUrl, rmId, myId, seatsObj, localStream];
    if (!rmId || !myId) return;
    if (!window.LivekitClient) { setStatus("🟡 Memuat modul suara..."); return; }

    var speakers = Object.values(seatsObj || {}).filter(function(p) { return p && p.id; });
    var speakerIds = new Set(speakers.map(function(p) { return p.id; }));
    var iAmOnSeat = speakerIds.has(myId);
    var micTrack = (localStream && localStream.getAudioTracks && localStream.getAudioTracks()[0]) || null;
    var wantMicOn = iAmOnSeat && (!micTrack || micTrack.enabled !== false);

    if (localStream && localStream.getAudioTracks) {
      localStream.getAudioTracks().forEach(function(t) { try { t.stop(); } catch (e) {} });
    }

    if (lkRoom && (curRoom !== rmId || curUid !== myId || (iAmOnSeat && !curCanPub))) {
      cleanup();
    }

    if (!lkRoom && !connecting) {
      connecting = true;
      setStatus("🟡 Menyambung suara LiveKit...");
      try {
        var token = await buatKunciLokal(rmId, myId, iAmOnSeat);
        var LK = window.LivekitClient;
        var room = new LK.Room({
          adaptiveStream: true,
          dynacast: true,
          audioCaptureDefaults: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });

        room.on(LK.RoomEvent.TrackSubscribed, function(track, pub, participant) {
          if (track.kind === LK.Track.Kind.Audio) {
            var pid = participant.identity || ("p_" + Date.now());
            if (audioEls[pid]) { try { audioEls[pid].remove(); } catch (e) {} }
            var el = track.attach();
            el.autoplay = true; el.playsInline = true; el.setAttribute("playsinline", "");
            el.muted = false; el.volume = 1.0;
            document.body.appendChild(el);
            audioEls[pid] = el;
            el.play().catch(function() {});
            setStatus("🟢 Suara LiveKit Aktif (Mendengar)");
          }
        });

        room.on(LK.RoomEvent.TrackUnsubscribed, function(track, pub, participant) {
          try { track.detach().forEach(function(el) { el.remove(); }); } catch (e) {}
          var pid = participant && participant.identity;
          if (pid && audioEls[pid]) delete audioEls[pid];
        });

        room.on(LK.RoomEvent.Disconnected, function() {
          lkRoom = null;
          setStatus("🟡 Terputus, menyambung ulang...");
        });

        await room.connect(LK_URL, token);
        lkRoom = room; curRoom = rmId; curUid = myId; curCanPub = iAmOnSeat;
        unlockAudio();
        setStatus(iAmOnSeat ? "🟢 Terhubung • Mikrofon Siap" : "🟢 Terhubung • Mode Pendengar");
      } catch (e) {
        lkRoom = null;
        setStatus("🔴 Gagal sambung: " + (e && e.message ? e.message : "jaringan"));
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
      setStatus("🔴 Mic tertahan: " + (e && e.message ? e.message.slice(0, 30) : "izin"));
    }
  }

  function getDiag() {
    if (!lkRoom) return { total: 0, connected: 0, states: lastStatus };
    var st = lkRoom.state || "idle";
    return { total: 1, connected: st === "connected" ? 1 : 0, states: lastStatus };
  }

  return { syncMesh: syncMesh, cleanup: cleanup, unlockAudio: unlockAudio, getDiag: getDiag, _setStatus: setStatus };
})();
document.addEventListener("touchstart", function() { if (window.NORA_RTC) window.NORA_RTC.unlockAudio(); }, { passive: true });
document.addEventListener("click", function() { if (window.NORA_RTC) window.NORA_RTC.unlockAudio(); }, { passive: true });
