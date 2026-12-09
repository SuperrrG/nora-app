window.NORA_MEDIA_IC = {
  plus: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#e9d5ff" stroke-width="2.3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  mic: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3" fill="rgba(255,255,255,.22)"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z" fill="rgba(255,255,255,.22)"/></svg>',
  once: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8"/><path d="M10 10l2-2"/></svg>',
  img: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4" fill="rgba(56,189,248,.16)"/><circle cx="8.5" cy="8.5" r="1.5" fill="#38bdf8"/><path d="M21 15l-5-5L5 21"/></svg>',
  gift: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2.1" stroke-linecap="round"><rect x="3" y="8" width="18" height="4" rx="1" fill="rgba(253,230,138,.2)"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><line x1="12" y1="8" x2="12" y2="21"/></svg>',
  lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="rgba(253,230,138,.2)"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  pause: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>'
};
window.NORA_CHAT_MEDIA = {
  _viewOnce: false,
  toggleViewOnce: () => {
    NORA_CHAT_MEDIA._viewOnce = !NORA_CHAT_MEDIA._viewOnce;
    const btn = document.getElementById("dm-vo-btn");
    if (btn) { btn.style.color = NORA_CHAT_MEDIA._viewOnce ? "#f472b6" : "#94a3b8"; btn.style.background = NORA_CHAT_MEDIA._viewOnce ? "rgba(244,114,182,.18)" : "transparent"; }
    NORA_PROFILE_MOD?._toastIkuti?.(NORA_CHAT_MEDIA._viewOnce ? "① Mode Sekali Lihat aktif" : "Mode Sekali Lihat dimatikan");
  },
  syncInputMode: () => {
    const inp = document.getElementById("dm-inp"), act = document.getElementById("dm-act-btn");
    if (!inp || !act) return;
    const hasTxt = inp.value.trim().length > 0;
    act.dataset.mode = hasTxt ? "send" : "mic";
    act.innerHTML = hasTxt ? NORA_MEDIA_IC.send : NORA_MEDIA_IC.mic;
  },
  bukaLaciPlus: (pairId, peer) => {
    document.querySelectorAll(".nora-ctx-pill,.nora-ctx-bg").forEach(e => e.remove());
    const ic = NORA_MEDIA_IC;
    const bg = document.createElement("div"); bg.className = "nora-ctx-bg";
    bg.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.18);";
    const menu = document.createElement("div"); menu.className = "nora-ctx-pill";
    menu.style.cssText = "position:fixed;bottom:68px;left:12px;width:236px;background:rgba(28,24,44,.98);backdrop-filter:blur(16px);border:1px solid rgba(167,139,250,.4);border-radius:16px;padding:6px;display:flex;flex-direction:column;gap:2px;z-index:9999;box-shadow:0 14px 34px rgba(0,0,0,.68);animation:noraMsgPop .16s ease;";
    const tutup = () => { bg.remove(); menu.remove(); }; bg.onclick = tutup;
    const bDev = '<span style="margin-left:auto;font-size:9px;font-weight:800;padding:1px 6px;border-radius:99px;background:rgba(251,191,36,.16);border:1px solid rgba(251,191,36,.38);color:#fde68a;">Segera</span>';
    const row = (id, svg, lbl, ex) => '<button id="' + id + '" style="display:flex;align-items:center;gap:10px;width:100%;background:none;border:none;color:#f4f1fa;padding:10px 11px;border-radius:11px;font-size:13.5px;font-weight:800;text-align:left;cursor:pointer;">' + svg + '<span>' + lbl + '</span>' + (ex || "") + '</button>';
    menu.innerHTML = row("pl-img", ic.img, "Kirim Foto") + row("pl-gift", ic.gift, "Kirim Gift Diamond", bDev);
    document.body.appendChild(bg); document.body.appendChild(menu);
    document.getElementById("pl-img").onclick = () => { tutup(); NORA_CHAT_MEDIA.pilihFoto?.(pairId, peer, false); };
    document.getElementById("pl-img1").onclick = () => { tutup(); NORA_CHAT_MEDIA.pilihFoto?.(pairId, peer, true); };
    document.getElementById("pl-gift").onclick = () => { tutup(); NORA_APP.noraAlert("Kirim Gift di Chat Pribadi", "Fitur mengirim <b>Gift & Diamond</b> langsung di chat 1-on-1 saat ini sedang <b>Dalam Pengembangan</b>.", "🎁"); };
  },
  bukaPesanSekaliLihat: async (pairId, mid, senderName) => {
    const u = NORA_APP.getUser(); if (!u) return;
    const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
    const m = await r.json();
    if (!m || m.voOpened) { NORA_APP.noraAlert("Sudah Dibuka", "Pesan sekali lihat ini sudah dibuka dan isinya telah terhapus.", "①"); return; }
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div class="card" style="width:100%;max-width:340px;text-align:center;border-color:rgba(244,114,182,.5);padding:20px 16px;">' +
      '<div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.16);border:1px solid rgba(244,114,182,.4);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' PESAN SEKALI LIHAT</div>' +
      '<div style="font-size:12px;color:#a59ec2;margin-bottom:10px;">Dari <b>' + senderName + '</b> • Otomatis terhapus setelah ditutup</div>' +
      '<div style="background:#12101c;border:1px solid rgba(167,139,250,.28);border-radius:14px;padding:14px;font-size:15px;color:#fff;line-height:1.5;margin-bottom:14px;word-break:break-word;">' + (m.voText || m.text || "") + '</div>' +
      '<button id="vo-close-btn" class="btn-soft" style="width:100%;padding:11px;font-size:14px;">Tutup & Hapus Pesan</button></div>';
    await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, voText: "", text: "Pesan sekali lihat telah dibuka" }) }).catch(() => {});
    document.getElementById("vo-close-btn").onclick = () => { ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
  }
};

window.NORA_CHAT_MEDIA.renderIsiPesan = (m, mine, pairId, peerNama) => {
  const ic = window.NORA_MEDIA_IC?.once || "①";
  if (m.isVo) {
    if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + ic + ' Dibuka</div>';
    if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + ic + ' Pesan Sekali Lihat</div>';
    const safeName = String(peerNama || "").replace(/'/g, "");
    return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaPesanSekaliLihat(\'' + pairId + '\',\'' + m.id + '\',\'' + safeName + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + ic + ' Pesan Sekali Lihat <span style="font-size:11px;opacity:.85;">(Ketuk)</span></div>';
  }
  return '<div style="' + (m.pulled ? 'font-style:italic;opacity:.65;' : '') + '">' + (m.text || "") + '</div>';
};

window.NORA_CHAT_MEDIA._vnState = null;
window.NORA_CHAT_MEDIA._curAudio = null;
window.NORA_CHAT_MEDIA.seekVn = (e, barEl, mid) => {
  e.stopPropagation();
  const au = NORA_CHAT_MEDIA._curAudio;
  if (!au || au.dataset?.mid !== mid || !au.duration || !isFinite(au.duration)) return;
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const rc = barEl.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (cx - rc.left) / rc.width));
  au.currentTime = ratio * au.duration;
  const fill = barEl.querySelector(".vn-fill"); if (fill) fill.style.width = (ratio * 100) + "%";
};
window.NORA_CHAT_MEDIA.playVn = (btn, src, pairId, mid, isVoOnce) => {
  const row = btn.closest(".vn-player-box"), fill = row?.querySelector(".vn-fill"), tmEl = row?.querySelector(".vn-dur-txt");
  if (NORA_CHAT_MEDIA._curAudio) {
    const pm = NORA_CHAT_MEDIA._curAudio.dataset?.mid;
    NORA_CHAT_MEDIA._curAudio.pause();
    document.querySelectorAll(".vn-play-btn").forEach(b => b.innerHTML = NORA_MEDIA_IC.play);
    if (pm === mid) { NORA_CHAT_MEDIA._curAudio = null; return; }
  }
  const au = new Audio(src); au.dataset.mid = mid; NORA_CHAT_MEDIA._curAudio = au;
  btn.innerHTML = NORA_MEDIA_IC.pause;
  au.ontimeupdate = () => { if (au.duration && isFinite(au.duration)) { if (fill) fill.style.width = ((au.currentTime / au.duration) * 100) + "%"; if (tmEl) tmEl.textContent = "0:" + String(Math.floor(au.currentTime)).padStart(2, "0"); } };
  au.play().catch(() => { btn.innerHTML = NORA_MEDIA_IC.play; });
  au.onended = async () => {
    btn.innerHTML = NORA_MEDIA_IC.play; if (fill) fill.style.width = "0%"; NORA_CHAT_MEDIA._curAudio = null;
    if (isVoOnce && pairId && mid) {
      await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, vnData: "", text: "VN sekali dengar telah diputar" }) }).catch(() => {});
      const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = "";
    }
  };
};
window.NORA_CHAT_MEDIA.bukaVnSekaliDengar = async (pairId, mid, senderName) => {
  const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
  const m = await r.json();
  if (!m || m.voOpened || !m.vnData) { NORA_APP.noraAlert("Sudah Diputar", "VN sekali dengar ini sudah diputar dan telah terhapus.", "①"); return; }
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:330px;text-align:center;border-color:rgba(244,114,182,.5);padding:20px 16px;"><div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.16);border:1px solid rgba(244,114,182,.4);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' VN SEKALI DENGAR</div><div style="font-size:12.5px;color:#cbd5e1;margin-bottom:14px;">Dari <b>' + senderName + '</b> (' + (m.vnDur || "0:03") + ')</div><button id="vo-vn-play" class="btn-soft" style="width:64px;height:64px;border-radius:50%;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;">' + NORA_MEDIA_IC.play + '</button><div id="vo-vn-st" style="font-size:12px;color:#a59ec2;margin-bottom:12px;">Ketuk tombol putar di atas</div><button id="vo-vn-cls" style="width:100%;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;">Tutup</button></div>';
  await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, vnData: "", text: "VN sekali dengar telah diputar" }) }).catch(() => {});
  const au = new Audio(m.vnData);
  document.getElementById("vo-vn-play").onclick = () => { document.getElementById("vo-vn-st").textContent = "Memutar VN..."; au.play().catch(() => {}); };
  au.onended = () => { ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
  document.getElementById("vo-vn-cls").onclick = () => { au.pause(); ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
};
window.NORA_CHAT_MEDIA.bindMicButton = (btn, u, peer, pairId) => {
  if (!btn || btn.dataset.micBound === "1") return;
  btn.dataset.micBound = "1";
  let sx = 0, sy = 0, holding = false, locked = false, voVn = false, sec = 0, iv = null, rec = null, chunks = [], stream = null, cancelled = false;
  const tutupOverlay = () => { document.getElementById("dm-vn-bar")?.remove(); document.getElementById("dm-vn-lock-pill")?.remove(); btn.style.transform = ""; btn.style.boxShadow = ""; btn.style.background = ""; };
  const hapusBar = () => { tutupOverlay(); if (iv) { clearInterval(iv); iv = null; } };
  const stopStream = () => { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } };
  const stopAll = (isCancel) => { holding = false; cancelled = isCancel; if (rec && rec.state === "recording") { try { rec.stop(); } catch (e) {} } else { stopStream(); hapusBar(); } };

  const renderBar = () => {
    tutupOverlay();
    const inbar = document.getElementById("dm-inbar"); if (!inbar) return;
    const bar = document.createElement("div"); bar.id = "dm-vn-bar";
    if (!locked) {
      btn.style.position = "relative"; btn.style.zIndex = "45"; btn.style.background = "linear-gradient(135deg,#ef4444,#ec4899)"; btn.style.boxShadow = "0 0 0 10px rgba(239,68,68,.24), 0 8px 24px rgba(239,68,68,.65)";
      bar.style.cssText = "position:absolute;top:0;bottom:0;left:0;right:72px;background:#1a1729;display:flex;align-items:center;justify-content:space-between;padding:0 12px;gap:6px;z-index:30;border-top:1px solid rgba(244,114,182,.45);";
      bar.innerHTML = '<div id="vn-cancel-zone" style="display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:99px;background:rgba(251,113,133,.14);border:1px dashed rgba(251,113,133,.45);color:#fda4af;font-size:11.5px;font-weight:900;transition:all .12s;">← Batal</div><div style="display:flex;align-items:center;gap:7px;"><span style="width:10px;height:10px;border-radius:50%;background:#ef4444;animation:softPulse .8s infinite;"></span><b id="vn-tm" style="color:#fff;font-size:15px;">0:' + String(sec).padStart(2, "0") + '</b></div>';
      const lkPill = document.createElement("div"); lkPill.id = "dm-vn-lock-pill";
      lkPill.style.cssText = "position:absolute;right:12px;bottom:68px;width:48px;padding:8px 0;border-radius:99px;background:rgba(28,24,44,.96);border:1.5px dashed rgba(253,230,138,.55);display:flex;flex-direction:column;align-items:center;gap:4px;z-index:40;box-shadow:0 8px 24px rgba(0,0,0,.55);transition:all .12s;";
      lkPill.innerHTML = NORA_MEDIA_IC.lock + '<span style="font-size:11px;font-weight:900;color:#fde68a;">↑</span>';
      inbar.appendChild(lkPill);
    } else {
      bar.style.cssText = "position:absolute;inset:0;background:#1a1729;display:flex;align-items:center;justify-content:space-between;padding:0 12px;gap:8px;z-index:50;border-top:1px solid rgba(244,114,182,.55);";
      bar.innerHTML = '<button id="vn-batal" type="button" style="background:rgba(251,113,133,.18);border:1px solid rgba(251,113,133,.45);color:#fda4af;border-radius:99px;padding:8px 13px;font-size:12.5px;font-weight:900;cursor:pointer;">🗑️ Batal</button><div style="display:flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:50%;background:#ef4444;animation:softPulse .8s infinite;"></span><b id="vn-tm" style="color:#fff;font-size:15px;">0:' + String(sec).padStart(2, "0") + '</b><span style="font-size:11px;color:#fde68a;font-weight:800;">🔒</span></div><div style="display:flex;align-items:center;gap:7px;"><button id="vn-vo" type="button" title="VN Sekali Dengar" style="width:40px;height:40px;border-radius:50%;border:1px solid rgba(167,139,250,.45);background:' + (voVn ? "rgba(244,114,182,.28)" : "transparent") + ';color:' + (voVn ? "#f472b6" : "#cbd5e1") + ';display:flex;align-items:center;justify-content:center;cursor:pointer;">' + NORA_MEDIA_IC.once + '</button><button id="vn-kirim" type="button" class="btn-soft" style="height:44px;padding:0 16px;border-radius:99px;display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:900;cursor:pointer;">Kirim ' + NORA_MEDIA_IC.send + '</button></div>';
    }
    inbar.appendChild(bar);
    if (locked) {
      document.getElementById("vn-batal").onclick = () => stopAll(true);
      document.getElementById("vn-vo").onclick = () => { voVn = !voVn; renderBar(); };
      document.getElementById("vn-kirim").onclick = () => stopAll(false);
    }
  };

  const mulai = async (x, y) => {
    if (btn.dataset.mode !== "mic" || holding) return;
    sx = x; sy = y; holding = true; locked = false; voVn = false; sec = 0; cancelled = false; chunks = [];
    renderBar();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!holding && !locked) { stopStream(); hapusBar(); return; }
      const opts = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? { mimeType: "audio/webm;codecs=opus", audioBitsPerSecond: 24000 } : { audioBitsPerSecond: 24000 };
      rec = new MediaRecorder(stream, opts);
      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
      rec.onstop = () => {
        stopStream(); hapusBar();
        if (cancelled || !chunks.length || sec < 1) return;
        const durStr = "0:" + String(sec).padStart(2, "0"), blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" }), rd = new FileReader();
        rd.onloadend = async () => {
          const b64 = rd.result, mid = "vn_" + Date.now(), nowTs = Date.now(), jamNow = new Date(nowTs).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
          const payload = voVn ? { id: mid, from: u.id, text: "① VN Sekali Dengar", isVn: true, isVo: true, voOpened: false, vnData: b64, vnDur: durStr, ts: nowTs } : { id: mid, from: u.id, text: "🎤 Pesan Suara (" + durStr + ")", isVn: true, vnData: b64, vnDur: durStr, ts: nowTs };
          const box = document.getElementById("dm-box");
          if (box) {
            if (box.innerHTML.includes("Mulai obrolan hangat")) box.innerHTML = "";
            box.insertAdjacentHTML("beforeend", '<div class="dm-msg-row nora-msg-pop-r" data-mid="' + mid + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:flex-end;"><div style="max-width:78%;padding:9px 13px 7px;border-radius:18px 18px 5px 18px;background:linear-gradient(135deg,#7c3aed,#db2777);border:1px solid rgba(255,255,255,.14);color:#fff;font-size:14.5px;">' + NORA_CHAT_MEDIA.renderIsiPesan(payload, true, pairId, peer.nama) + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:rgba(255,255,255,.72);margin-top:3px;"><span>' + jamNow + '</span></div></div></div>');
            box.scrollTop = box.scrollHeight; box.dataset.sig = (box.dataset.sig ? box.dataset.sig + "," : "") + mid + "_0_0_0_0_"; const lastRow = box.lastElementChild; if (lastRow && window.NORA_CHAT_ACT) NORA_CHAT_ACT._bindHold(lastRow, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, payload, peer.nama, lastRow));
          }
          window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = payload; await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }); delete window._noraPendingMsgs[mid];
          const pv = voVn ? "① VN Sekali Dengar" : "🎤 Pesan Suara (" + durStr + ")"; if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, peer.id, pv, nowTs, "sent");
          await Promise.all([fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }), window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs)]);
        };
        rd.readAsDataURL(blob);
      };
      rec.start(250);
      iv = setInterval(() => { sec++; const tm = document.getElementById("vn-tm"); if (tm) tm.textContent = "0:" + String(sec).padStart(2, "0"); if (sec >= 30) stopAll(false); }, 1000);
    } catch (e) { holding = false; hapusBar(); NORA_APP.noraAlert("Izin Mikrofon", "Aktifkan izin mikrofon di browser HP.", "🎤"); }
  };
  btn.onpointerdown = (e) => { if (btn.dataset.mode !== "mic") return; e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (err) {} mulai(e.clientX, e.clientY); };
  btn.onpointermove = (e) => { if (!holding || locked) return; const dx = e.clientX - sx, dy = e.clientY - sy, cz = document.getElementById("vn-cancel-zone"), lp = document.getElementById("dm-vn-lock-pill"); btn.style.transform = "translate(" + Math.max(-68, Math.min(0, dx * 0.6)) + "px," + Math.max(-52, Math.min(0, dy * 0.6)) + "px) scale(1.24)"; if (cz) { const activeC = dx < -35; cz.style.background = activeC ? "#e11d48" : "rgba(251,113,133,.14)"; cz.style.color = activeC ? "#fff" : "#fda4af"; cz.style.transform = activeC ? "scale(1.1)" : ""; } if (lp) { const activeL = dy < -30; lp.style.background = activeL ? "rgba(245,158,11,.35)" : "rgba(28,24,44,.96)"; lp.style.transform = activeL ? "scale(1.15)" : ""; } if (dx < -65) { stopAll(true); NORA_PROFILE_MOD?._toastIkuti?.("Rekaman VN dibatalkan"); } else if (dy < -50) { locked = true; renderBar(); NORA_PROFILE_MOD?._toastIkuti?.("🔒 Rekaman dikunci — ketuk Kirim saat selesai"); } };
  btn.onpointerup = btn.onpointercancel = () => { if (holding && !locked) stopAll(false); };
};
const _prevR1 = window.NORA_CHAT_MEDIA.renderIsiPesan;
window.NORA_CHAT_MEDIA.renderIsiPesan = (m, mine, pairId, peerNama) => {
  const ic = window.NORA_MEDIA_IC || {};
  if (m.isVn) {
    if (m.isVo) {
      if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + (ic.once || "①") + ' Dibuka</div>';
      if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + (ic.once || "①") + ' VN Sekali Dengar (' + (m.vnDur || "0:03") + ')</div>';
      const sn = String(peerNama || "").replace(/'/g, "");
      return `<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaVnSekaliDengar('${pairId}','${m.id}','${sn}')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">${ic.once || "①"} VN Sekali Dengar (${m.vnDur || "0:03"})</div>`;
    }
    return '<div class="vn-player-box" style="display:flex;align-items:center;gap:9px;min-width:185px;"><button class="vn-play-btn" type="button" onclick="event.stopPropagation();NORA_CHAT_MEDIA.playVn(this,\'' + (m.vnData || "") + '\',\'' + pairId + '\',\'' + m.id + '\',false)" style="width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.24);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">' + (ic.play || "▶") + '</button><div onclick="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\')" ontouchmove="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\')" style="flex:1;height:18px;display:flex;align-items:center;cursor:pointer;touch-action:none;"><div style="width:100%;height:5px;background:rgba(255,255,255,.28);border-radius:99px;position:relative;"><div class="vn-fill" style="width:0%;height:100%;background:#fff;border-radius:99px;position:relative;"><span style="position:absolute;right:-5px;top:-4px;width:13px;height:13px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.4);"></span></div></div></div><span class="vn-dur-txt" style="font-size:11.5px;font-weight:800;min-width:30px;text-align:right;">' + (m.vnDur || "0:03") + '</span></div>';
  }
  return _prevR1(m, mine, pairId, peerNama);
};

window.NORA_CHAT_MEDIA.pilihFoto = (pairId, peer, isVoOnce) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const fi = document.createElement("input");
  fi.type = "file"; fi.accept = "image/*";
  fi.onchange = () => {
    const file = fi.files && fi.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = async () => {
        const maxW = 720, sc = im.width > maxW ? maxW / im.width : 1;
        const cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        const b64 = cv.toDataURL("image/jpeg", 0.78);
        const mid = "img_" + Date.now(), nowTs = Date.now();
        const payload = isVoOnce
          ? { id: mid, from: u.id, text: "① Foto Sekali Lihat", isImg: true, isVo: true, voOpened: false, imgData: b64, ts: nowTs }
          : { id: mid, from: u.id, text: "Foto", isImg: true, imgData: b64, ts: nowTs };
        NORA_PROFILE_MOD?._toastIkuti?.("Mengirim foto...");
        window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = payload; await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }); delete window._noraPendingMsgs[mid];
        const pv = isVoOnce ? "① Foto Sekali Lihat" : "Foto";
        await Promise.all([
          fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }),
          window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs)
        ]);
        const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = "";
        NORA_CHAT_MOD.syncPesan(u, peer, pairId);
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  };
  fi.click();
};

window.NORA_CHAT_MEDIA.lihatFotoPenuh = (src) => {
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div style="width:100%;max-width:400px;text-align:center;"><img src="' + src + '" style="max-width:100%;max-height:78vh;border-radius:16px;border:1px solid rgba(167,139,250,.35);box-shadow:0 16px 40px rgba(0,0,0,.75);"><div style="margin-top:12px;"><button onclick="document.getElementById(\'nora-modal\').remove()" class="btn-soft" style="padding:10px 26px;font-size:14px;">Tutup</button></div></div>';
};

window.NORA_CHAT_MEDIA.bukaFotoSekaliLihat = async (pairId, mid, senderName) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
  const m = await r.json();
  if (!m || m.voOpened || !m.imgData) { NORA_APP.noraAlert("Sudah Dibuka", "Foto sekali lihat ini sudah dibuka dan telah terhapus.", "①"); return; }
  const ov = NORA_APP.buatModalBase();
  ov.style.userSelect = "none";
  ov.innerHTML = '<div id="vo-img-wrap" style="position:relative;width:100%;max-width:390px;text-align:center;transition:filter .15s;">' +
    '<div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.2);border:1px solid rgba(244,114,182,.45);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' FOTO SEKALI LIHAT • ' + senderName + '</div>' +
    '<div style="position:relative;overflow:hidden;border-radius:16px;border:1px solid rgba(244,114,182,.4);"><img src="' + m.imgData + '" style="display:block;width:100%;max-height:72vh;object-fit:contain;pointer-events:none;"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font-size:13px;font-weight:900;color:rgba(255,255,255,.16);transform:rotate(-24deg);">NORA • ' + (u.nama || "") + ' • ' + (u.id || "") + '</div></div>' +
    '<button id="vo-img-cls" class="btn-soft" style="width:100%;margin-top:12px;padding:11px;font-size:14px;">Tutup & Hapus Foto</button></div>';
  await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, imgData: "", text: "Foto sekali lihat telah dibuka" }) }).catch(() => {});
  const onBlur = () => { const w = document.getElementById("vo-img-wrap"); if (w) w.style.filter = "blur(24px)"; };
  window.addEventListener("blur", onBlur);
  document.getElementById("vo-img-cls").onclick = () => { window.removeEventListener("blur", onBlur); ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
};

const _prevRenderVn = window.NORA_CHAT_MEDIA.renderIsiPesan;
window.NORA_CHAT_MEDIA.renderIsiPesan = (m, mine, pairId, peerNama) => {
  const ic = window.NORA_MEDIA_IC || {};
  if (m.isImg) {
    if (m.isVo) {
      if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + (ic.once || "①") + ' Dibuka</div>';
      if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + (ic.once || "①") + ' Foto Sekali Lihat</div>';
      const sn = String(peerNama || "").replace(/'/g, "");
      return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaFotoSekaliLihat(\'' + pairId + '\',\'' + m.id + '\',\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + (ic.once || "①") + ' Foto Sekali Lihat <span style="font-size:11px;opacity:.85;">(Ketuk)</span></div>';
    }
    return '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + (m.imgData || "") + '" style="display:block;max-width:210px;max-height:240px;border-radius:12px;cursor:pointer;margin-bottom:2px;">';
  }
  return _prevRenderVn(m, mine, pairId, peerNama);
};

window.NORA_CHAT_MEDIA.pilihFoto = (pairId, peer) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const fi = document.createElement("input");
  fi.type = "file"; fi.accept = "image/*";
  fi.onchange = () => {
    const file = fi.files && fi.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const maxW = 720, sc = im.width > maxW ? maxW / im.width : 1;
        const cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        const b64 = cv.toDataURL("image/jpeg", 0.78);

        let isVo = false;
        const scr = document.createElement("div");
        scr.style.cssText = "position:fixed;inset:0;z-index:9999;background:#0f0d18;display:flex;flex-direction:column;max-width:440px;margin:0 auto;";
        scr.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:rgba(22,20,34,.96);border-bottom:1px solid rgba(167,139,250,.16);">' +
          '<button id="fp-close" type="button" style="background:rgba(255,255,255,.08);border:none;color:#fff;width:38px;height:38px;border-radius:12px;font-size:20px;cursor:pointer;">✕</button>' +
          '<span style="font-weight:900;font-size:15px;color:#f4f1fa;">Kirim ke ' + (peer.nama || "Teman") + '</span><span style="width:38px;"></span></div>' +
          '<div style="flex:1;display:flex;align-items:center;justify-content:center;padding:14px;overflow:hidden;"><img src="' + b64 + '" style="max-width:100%;max-height:100%;border-radius:16px;object-fit:contain;border:1px solid rgba(167,139,250,.28);"></div>' +
          '<div style="display:flex;align-items:center;gap:8px;padding:10px 12px 14px;background:#161422;border-top:1px solid rgba(167,139,250,.14);">' +
          '<div style="flex:1;display:flex;align-items:center;background:#201d30;border:1px solid rgba(167,139,250,.28);border-radius:99px;padding:6px 8px 6px 14px;">' +
          '<input id="fp-cap" type="text" placeholder="Tambah keterangan..." style="flex:1;min-width:0;background:transparent;border:none;padding:6px 4px;color:#fff;font-size:15px;outline:none;">' +
          '<button id="fp-vo" type="button" title="Foto Sekali Lihat" style="width:36px;height:36px;border-radius:50%;border:none;background:transparent;color:#94a3b8;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">' + (NORA_MEDIA_IC.once || "①") + '</button></div>' +
          '<button id="fp-send" type="button" class="btn-soft" style="width:48px;height:48px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + (NORA_MEDIA_IC.send || "➤") + '</button></div>';
        document.body.appendChild(scr);

        document.getElementById("fp-close").onclick = () => scr.remove();
        document.getElementById("fp-vo").onclick = () => {
          isVo = !isVo;
          const b = document.getElementById("fp-vo");
          b.style.color = isVo ? "#f472b6" : "#94a3b8";
          b.style.background = isVo ? "rgba(244,114,182,.2)" : "transparent";
          NORA_PROFILE_MOD?._toastIkuti?.(isVo ? "① Foto Sekali Lihat aktif" : "Foto biasa");
        };
        document.getElementById("fp-send").onclick = async () => {
          const cap = document.getElementById("fp-cap").value.trim();
          scr.remove();
          const mid = "img_" + Date.now(), nowTs = Date.now();
          const payload = isVo
            ? { id: mid, from: u.id, text: "① Foto Sekali Lihat", isImg: true, isVo: true, voOpened: false, imgData: b64, ts: nowTs }
            : { id: mid, from: u.id, text: cap || "Foto", caption: cap, isImg: true, imgData: b64, ts: nowTs };
          NORA_PROFILE_MOD?._toastIkuti?.("Mengirim foto...");
          window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = payload; await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }); delete window._noraPendingMsgs[mid];
          const pv = isVo ? "① Foto Sekali Lihat" : (cap ? "Foto: " + cap : "Foto"); if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, peer.id, pv, nowTs, "sent");
          await Promise.all([
            fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }),
            window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs)
          ]);
          const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = "";
          NORA_CHAT_MOD.syncPesan(u, peer, pairId);
        };
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  };
  fi.click();
};

const _prevImgCap = window.NORA_CHAT_MEDIA.renderIsiPesan;
window.NORA_CHAT_MEDIA.renderIsiPesan = (m, mine, pairId, peerNama) => {
  if (m.isImg && !m.isVo) {
    const capHtml = m.caption ? '<div style="margin-top:6px;font-size:14px;line-height:1.4;">' + m.caption + '</div>' : '';
    return '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + (m.imgData || "") + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">' + capHtml;
  }
  return _prevImgCap(m, mine, pairId, peerNama);
};

window.NORA_CHAT_MEDIA.pilihFoto = (pairId, peer) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const fi = document.createElement("input"); fi.type = "file"; fi.accept = "image/*";
  fi.onchange = () => {
    const file = fi.files && fi.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const maxW = 640, sc = im.width > maxW ? maxW / im.width : 1, cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        const b64 = cv.toDataURL("image/jpeg", 0.72);
        let isVo = false;
        const scr = document.createElement("div");
        scr.style.cssText = "position:fixed;inset:0;z-index:9999;background:#0f0d18;display:flex;flex-direction:column;max-width:440px;margin:0 auto;";
        scr.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#161422;border-bottom:1px solid rgba(167,139,250,.16);"><button id="fp-close" type="button" style="background:rgba(255,255,255,.08);border:none;color:#fff;width:38px;height:38px;border-radius:12px;font-size:20px;">✕</button><b style="font-size:15px;color:#f4f1fa;">Kirim ke ' + (peer.nama || "Teman") + '</b><span style="width:38px;"></span></div><div style="flex:1;display:flex;align-items:center;justify-content:center;padding:14px;overflow:hidden;"><img src="' + b64 + '" style="max-width:100%;max-height:100%;border-radius:16px;object-fit:contain;"></div><div style="display:flex;align-items:center;gap:8px;padding:10px 12px 14px;background:#161422;"><div style="flex:1;display:flex;align-items:center;background:#201d30;border:1px solid rgba(167,139,250,.28);border-radius:99px;padding:6px 8px 6px 14px;"><input id="fp-cap" type="text" placeholder="Tambah keterangan..." style="flex:1;min-width:0;background:transparent;border:none;padding:6px 4px;color:#fff;font-size:15px;outline:none;"><button id="fp-vo" type="button" style="width:36px;height:36px;border-radius:50%;border:none;background:transparent;color:#94a3b8;display:flex;align-items:center;justify-content:center;">' + (NORA_MEDIA_IC.once || "①") + '</button></div><button id="fp-send" type="button" class="btn-soft" style="width:48px;height:48px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;">' + (NORA_MEDIA_IC.send || "➤") + '</button></div>';
        document.body.appendChild(scr);
        document.getElementById("fp-close").onclick = () => scr.remove();
        document.getElementById("fp-vo").onclick = () => { isVo = !isVo; const b = document.getElementById("fp-vo"); b.style.color = isVo ? "#f472b6" : "#94a3b8"; b.style.background = isVo ? "rgba(244,114,182,.2)" : "transparent"; NORA_PROFILE_MOD?._toastIkuti?.(isVo ? "① Foto Sekali Lihat aktif" : "Foto biasa"); };
        document.getElementById("fp-send").onclick = async () => {
          const cap = document.getElementById("fp-cap").value.trim(); scr.remove();
          const mid = "img_" + Date.now(), nowTs = Date.now(), jamNow = new Date(nowTs).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
          const payload = isVo ? { id: mid, from: u.id, text: "① Foto Sekali Lihat", isImg: true, isVo: true, voOpened: false, imgData: b64, ts: nowTs } : { id: mid, from: u.id, text: cap || "Foto", caption: cap, isImg: true, imgData: b64, ts: nowTs };
          if (!isVo) { NORA_CHAT_MEDIA._localImgs[mid] = b64; NORA_MEDIA_DB.save(mid, b64); } window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = payload;
          const box = document.getElementById("dm-box");
          if (box) {
            if (box.innerHTML.includes("Mulai obrolan hangat")) box.innerHTML = "";
            box.insertAdjacentHTML("beforeend", '<div class="dm-msg-row nora-msg-pop-r" data-mid="' + mid + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:flex-end;"><div style="max-width:78%;padding:9px 13px 7px;border-radius:18px 18px 5px 18px;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;font-size:14.5px;">' + NORA_CHAT_MEDIA.renderIsiPesan(payload, true, pairId, peer.nama) + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:rgba(255,255,255,.8);margin-top:3px;"><span>' + jamNow + '</span><svg id="sp-' + mid + '" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" style="animation:noraSpin .75s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></div></div></div>');
            box.scrollTop = box.scrollHeight; box.dataset.sig = (box.dataset.sig ? box.dataset.sig + "," : "") + mid + "_0_0_0_0_"; const lastRow = box.lastElementChild; if (lastRow && window.NORA_CHAT_ACT) NORA_CHAT_ACT._bindHold(lastRow, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, payload, peer.nama, lastRow));
          }
          window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = payload; await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }); setTimeout(() => { delete window._noraPendingMsgs[mid]; }, 2200); const spEl = document.getElementById("sp-" + mid); if (spEl && window._noraTickSvg) spEl.outerHTML = window._noraTickSvg(window._noraPeerOn?.[peer.id] ? "deliv" : "sent");
          const pv = isVo ? "① Foto Sekali Lihat" : (cap ? "Foto: " + cap : "Foto"); if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, peer.id, pv, nowTs, "sent");
          await Promise.all([fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }), window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs)]);
        };
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  };
  fi.click();
};

window.NORA_CHAT_MEDIA.lihatFotoPenuh = (src) => {
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div style="width:100%;max-width:400px;text-align:center;"><img src="' + src + '" style="max-width:100%;max-height:78vh;border-radius:16px;"><div style="margin-top:12px;"><button onclick="document.getElementById(\'nora-modal\').remove()" class="btn-soft" style="padding:10px 26px;">Tutup</button></div></div>';
};
window.NORA_CHAT_MEDIA.bukaFotoSekaliLihat = async (pairId, mid, senderName) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
  const m = await r.json();
  if (!m || m.voOpened || !m.imgData) { NORA_APP.noraAlert("Sudah Dibuka", "Foto sekali lihat ini sudah dibuka dan telah terhapus.", "①"); return; }
  const ov = NORA_APP.buatModalBase(); ov.style.userSelect = "none";
  ov.innerHTML = '<div id="vo-img-wrap" style="position:relative;width:100%;max-width:390px;text-align:center;"><div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.2);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' FOTO SEKALI LIHAT • ' + senderName + '</div><div style="position:relative;overflow:hidden;border-radius:16px;"><img src="' + m.imgData + '" style="display:block;width:100%;max-height:72vh;object-fit:contain;pointer-events:none;"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font-size:13px;font-weight:900;color:rgba(255,255,255,.16);transform:rotate(-24deg);">NORA • ' + (u.nama || "") + '</div></div><button id="vo-img-cls" class="btn-soft" style="width:100%;margin-top:12px;padding:11px;">Tutup & Hapus Foto</button></div>';
  await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, imgData: "", text: "Foto sekali lihat telah dibuka" }) }).catch(() => {});
  const onBlur = () => { const w = document.getElementById("vo-img-wrap"); if (w) w.style.filter = "blur(24px)"; };
  window.addEventListener("blur", onBlur);
  document.getElementById("vo-img-cls").onclick = () => { window.removeEventListener("blur", onBlur); ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
};
window.NORA_CHAT_MEDIA.renderIsiPesan = (m, mine, pairId, peerNama) => {
  const ic = window.NORA_MEDIA_IC || {}, sn = String(peerNama || "").replace(/'/g, "");
  if (m.pulled) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.72;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg> Pesan ini telah ditarik</div>';
  if (m.isImg) {
    if (m.isVo) {
      if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + (ic.once || "①") + ' Dibuka</div>';
      if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + (ic.once || "①") + ' Foto Sekali Lihat</div>';
      return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaFotoSekaliLihat(\'' + pairId + '\',\'' + m.id + '\',\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + (ic.once || "①") + ' Foto Sekali Lihat (Ketuk)</div>';
    }
    return '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + (m.imgData || "") + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">' + (m.caption ? '<div style="margin-top:6px;font-size:14px;">' + m.caption + '</div>' : '');
  }
  if (m.isVn) {
    if (m.isVo) {
      if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + (ic.once || "①") + ' Dibuka</div>';
      if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + (ic.once || "①") + ' VN Sekali Dengar (' + (m.vnDur || "0:03") + ')</div>';
      return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaVnSekaliDengar(\'' + pairId + '\',\'' + m.id + '\',\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + (ic.once || "①") + ' VN Sekali Dengar (' + (m.vnDur || "0:03") + ')</div>';
    }
    return '<div class="vn-player-box" style="display:flex;align-items:center;gap:9px;min-width:195px;"><button class="vn-play-btn" type="button" onclick="event.stopPropagation();NORA_CHAT_MEDIA.playVn(this,\'' + (m.vnData || "") + '\',\'' + pairId + '\',\'' + m.id + '\',false)" style="width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.24);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">' + (ic.play || "▶") + '</button><div onclick="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\',\'' + (m.vnData || "") + '\')" onmousemove="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\',\'' + (m.vnData || "") + '\')" ontouchmove="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\',\'' + (m.vnData || "") + '\')" style="flex:1;height:22px;display:flex;align-items:center;cursor:pointer;touch-action:none;"><div style="width:100%;height:5px;background:rgba(255,255,255,.28);border-radius:99px;position:relative;"><div class="vn-fill" style="width:0%;height:100%;background:#fff;border-radius:99px;position:relative;"><span style="position:absolute;right:-6px;top:-4.5px;width:14px;height:14px;border-radius:50%;background:#fff;"></span></div></div></div><span class="vn-dur-txt" style="font-size:11.5px;font-weight:800;min-width:30px;text-align:right;">' + (m.vnDur || "0:03") + '</span></div>';
  }
  return '<div style="' + (m.pulled ? 'font-style:italic;opacity:.65;' : '') + '">' + (m.text || "") + '</div>';
};

window.NORA_MEDIA_DB = {
  _db: null,
  open: () => new Promise(res => {
    if (NORA_MEDIA_DB._db) return res(NORA_MEDIA_DB._db);
    const req = indexedDB.open("nora_media_vault", 1);
    req.onupgradeneeded = (e) => e.target.result.createObjectStore("files");
    req.onsuccess = (e) => { NORA_MEDIA_DB._db = e.target.result; res(NORA_MEDIA_DB._db); };
    req.onerror = () => res(null);
  }),
  save: async (mid, b64) => {
    const db = await NORA_MEDIA_DB.open(); if (!db) return;
    const tx = db.transaction("files", "readwrite"); tx.objectStore("files").put(b64, mid);
  },
  get: async (mid) => {
    const db = await NORA_MEDIA_DB.open(); if (!db) return null;
    return new Promise(res => {
      const rq = db.transaction("files", "readonly").objectStore("files").get(mid);
      rq.onsuccess = () => res(rq.result || null); rq.onerror = () => res(null);
    });
  },
  del: async (mid) => {
    const db = await NORA_MEDIA_DB.open(); if (!db) return;
    const tx = db.transaction("files", "readwrite"); tx.objectStore("files").delete(mid);
  }
};

window.NORA_CHAT_MEDIA._localImgs = window.NORA_CHAT_MEDIA._localImgs || {};

window.NORA_CHAT_MEDIA.unduhFotoManual = async (btn, pairId, mid, isVoOnce, senderName) => {
  if (btn.dataset.loading === "1") return;
  btn.dataset.loading = "1";
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" style="animation:noraSpin .75s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';
  try {
    let b64 = NORA_CHAT_MEDIA._localImgs[mid] || await NORA_MEDIA_DB.get(mid);
    if (!b64) {
      const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + "/imgData.json?t=" + Date.now(), { cache: "no-store" });
      b64 = await r.json();
    }
    if (!b64) { btn.dataset.loading = "0"; NORA_APP.noraAlert("Tidak Tersedia", "Foto ini sudah tidak tersedia atau telah dibuka.", "①"); return; }
    if (isVoOnce) {
      btn.dataset.loading = "0";
      NORA_CHAT_MEDIA._tampilVoModal(pairId, mid, b64, senderName);
    } else {
      NORA_CHAT_MEDIA._localImgs[mid] = b64;
      await NORA_MEDIA_DB.save(mid, b64);
      const wrap = btn.closest(".nora-img-slot");
      if (wrap) { wrap.outerHTML = '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + b64 + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">'; const bx = document.getElementById("dm-box"); if (bx && window._noraRoomHtmlCache) { window._noraRoomHtmlCache[pairId] = bx.innerHTML.replace(/nora-msg-pop-[rl]/g, ""); try { localStorage.setItem("nora_dm_room_" + pairId, window._noraRoomHtmlCache[pairId]); } catch (e) {} } }
    }
  } catch (e) { btn.dataset.loading = "0"; }
};

window.NORA_CHAT_MEDIA._tampilVoModal = async (pairId, mid, b64, senderName) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const ov = NORA_APP.buatModalBase(); ov.style.userSelect = "none"; ov.style.touchAction = "none";
  ov.innerHTML = '<div id="vo-img-wrap" style="position:relative;width:100%;max-width:390px;text-align:center;"><div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.2);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' FOTO SEKALI LIHAT • ' + senderName + '</div><div id="vo-peek-box" style="position:relative;overflow:hidden;border-radius:16px;background:#09080f;cursor:pointer;"><img id="vo-sec-img" src="' + b64 + '" style="display:block;width:100%;max-height:70vh;object-fit:contain;pointer-events:none;filter:blur(32px) brightness(0.08);transition:filter .06s;"><div id="vo-hold-hint" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#f4f1fa;font-weight:900;font-size:14px;pointer-events:none;"><span>👆 Tekan & Tahan untuk Mengintip</span><span style="font-size:11px;color:#fda4af;font-weight:700;">Otomatis tertutup saat jari dilepas</span></div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font-size:13px;font-weight:900;color:rgba(255,255,255,.16);transform:rotate(-24deg);">NORA • ' + (u.nama || "") + '</div></div><button id="vo-img-cls" class="btn-soft" style="width:100%;margin-top:12px;padding:11px;">Tutup & Hapus Foto</button></div>';
  await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, imgData: "", text: "Foto sekali lihat telah dibuka" }) }).catch(() => {});
  const pb = document.getElementById("vo-peek-box"), im = document.getElementById("vo-sec-img"), ht = document.getElementById("vo-hold-hint");
  const bukaIntip = () => { if (im) im.style.filter = "none"; if (ht) ht.style.opacity = "0"; };
  const tutupIntip = () => { if (im) im.style.filter = "blur(32px) brightness(0.08)"; if (ht) ht.style.opacity = "1"; };
  pb.onpointerdown = (e) => { e.preventDefault(); bukaIntip(); };
  window.addEventListener("pointerup", tutupIntip); window.addEventListener("pointercancel", tutupIntip);
  window.addEventListener("blur", tutupIntip); document.addEventListener("visibilitychange", tutupIntip);
  document.getElementById("vo-img-cls").onclick = () => { window.removeEventListener("pointerup", tutupIntip); window.removeEventListener("pointercancel", tutupIntip); window.removeEventListener("blur", tutupIntip); document.removeEventListener("visibilitychange", tutupIntip); ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
};

const _prevR2 = window.NORA_CHAT_MEDIA.renderIsiPesan;
window.NORA_CHAT_MEDIA.renderIsiPesan = (m, mine, pairId, peerNama) => {
  const ic = window.NORA_MEDIA_IC || {}, sn = String(peerNama || "").replace(/'/g, "");
  if (m.pulled) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.72;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg> Pesan ini telah ditarik</div>';
  if (m.isImg) {
    if (m.isVo) {
      if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + (ic.once || "①") + ' Dibuka</div>';
      if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + (ic.once || "①") + ' Foto Sekali Lihat</div>';
      return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.unduhFotoManual(this,\'' + pairId + '\',\'' + m.id + '\',true,\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + (ic.once || "①") + ' Foto Sekali Lihat <span style="font-size:11px;opacity:.85;">(Unduh)</span></div>';
    }
    const cached = NORA_CHAT_MEDIA._localImgs[m.id] || (mine ? m.imgData : null);
    if (cached && mine && !NORA_CHAT_MEDIA._localImgs[m.id]) { NORA_CHAT_MEDIA._localImgs[m.id] = cached; NORA_MEDIA_DB.save(m.id, cached); }
    const capHtml = m.caption ? '<div style="margin-top:6px;font-size:14px;">' + m.caption + '</div>' : '';
    if (cached) return '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + cached + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">' + capHtml;
    NORA_MEDIA_DB.get(m.id).then(b => { if (b) { NORA_CHAT_MEDIA._localImgs[m.id] = b; const el = document.getElementById("img-slot-" + m.id); if (el) el.outerHTML = '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + b + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">'; } });
    return '<div id="img-slot-' + m.id + '" class="nora-img-slot" style="width:190px;height:140px;border-radius:12px;background:rgba(15,13,24,.55);border:1px dashed rgba(167,139,250,.4);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;"><button type="button" onclick="event.stopPropagation();NORA_CHAT_MEDIA.unduhFotoManual(this,\'' + pairId + '\',\'' + m.id + '\',false,\'' + sn + '\')" style="width:44px;height:44px;border-radius:50%;background:rgba(139,92,246,.35);border:1px solid rgba(167,139,250,.55);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></button><span style="font-size:11.5px;font-weight:800;color:#e9d5ff;">Ketuk untuk Unduh</span></div>' + capHtml;
  }
  return _prevR2(m, mine, pairId, peerNama);
};
