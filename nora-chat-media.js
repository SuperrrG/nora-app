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

window.NORA_MEDIA_DB = {
  _db: null,
  open: () => new Promise(res => {
    if (NORA_MEDIA_DB._db) return res(NORA_MEDIA_DB._db);
    const req = indexedDB.open("nora_media_vault", 1);
    req.onupgradeneeded = (e) => e.target.result.createObjectStore("files");
    req.onsuccess = (e) => { NORA_MEDIA_DB._db = e.target.result; res(NORA_MEDIA_DB._db); };
    req.onerror = () => res(null);
  }),
  save: async (mid, b64) => { const db = await NORA_MEDIA_DB.open(); if (!db) return; db.transaction("files", "readwrite").objectStore("files").put(b64, mid); },
  get: async (mid) => { const db = await NORA_MEDIA_DB.open(); if (!db) return null; return new Promise(res => { const rq = db.transaction("files", "readonly").objectStore("files").get(mid); rq.onsuccess = () => res(rq.result || null); rq.onerror = () => res(null); }); },
  del: async (mid) => { const db = await NORA_MEDIA_DB.open(); if (!db) return; db.transaction("files", "readwrite").objectStore("files").delete(mid); }
};

window.NORA_CHAT_MEDIA = {
  _viewOnce: false,
  _vnState: null,
  _localImgs: {},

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
    document.getElementById("pl-img").onclick = () => { tutup(); NORA_CHAT_MEDIA.pilihFoto(pairId, peer); };
    document.getElementById("pl-gift").onclick = () => { tutup(); NORA_APP.noraAlert("Kirim Gift di Chat Pribadi", "Fitur mengirim <b>Gift & Diamond</b> langsung di chat 1-on-1 saat ini sedang <b>Dalam Pengembangan</b>.", "🎁"); };
  },

  lihatFotoPenuh: (src) => {
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div style="width:100%;max-width:400px;text-align:center;"><img src="' + src + '" style="max-width:100%;max-height:78vh;border-radius:16px;border:1px solid rgba(167,139,250,.35);"><div style="margin-top:12px;"><button onclick="document.getElementById(\'nora-modal\').remove()" class="btn-soft" style="padding:10px 26px;">Tutup</button></div></div>';
  },

  unduhFotoManual: async (btn, pairId, mid, isVoOnce, senderName) => {
    if (btn.dataset.loading === "1") return;
    btn.dataset.loading = "1";
    if (!document.getElementById("nora-spin-css")) { const st = document.createElement("style"); st.id = "nora-spin-css"; st.textContent = "@keyframes noraSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}"; document.head.appendChild(st); }
    btn.innerHTML = '<span style="display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;animation:noraSpin .7s linear infinite;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></span>';
    try {
      let b64 = NORA_CHAT_MEDIA._localImgs[mid] || await NORA_MEDIA_DB.get(mid);
      if (!b64) {
        const [r] = await Promise.all([fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + "/imgData.json?t=" + Date.now(), { cache: "no-store" }), new Promise(z => setTimeout(z, 380))]);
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
        if (wrap) {
          wrap.outerHTML = '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + b64 + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">';
          const bx = document.getElementById("dm-box");
          if (bx) { const cl = bx.innerHTML.replace(/nora-msg-pop-[rl]/g, ""); if (window._noraRoomHtmlCache) window._noraRoomHtmlCache[pairId] = cl; try { localStorage.setItem("nora_dm_room_" + pairId, cl); } catch (e) {} }
        }
      }
    } catch (e) { btn.dataset.loading = "0"; }
  },

  _tampilVoModal: async (pairId, mid, b64, senderName) => {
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
  },

  pilihFoto: (pairId, peer) => {
    const u = NORA_APP.getUser(); if (!u) return;
    const fi = document.createElement("input"); fi.type = "file"; fi.accept = "image/*";
    fi.onchange = () => {
      const file = fi.files && fi.files[0]; if (!file) return;
      const objUrl = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        URL.revokeObjectURL(objUrl);
        const maxW = 560, sc = im.width > maxW ? maxW / im.width : 1, cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        const b64 = cv.toDataURL("image/jpeg", 0.66);
        let isVo = false;
        const scr = document.createElement("div");
        scr.style.cssText = "position:fixed;inset:0;z-index:9999;background:#0f0d18;display:flex;flex-direction:column;max-width:440px;margin:0 auto;transform:translateX(100%);transition:transform .24s cubic-bezier(.22,1,.36,1);";
        scr.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#161422;border-bottom:1px solid rgba(167,139,250,.16);"><button id="fp-close" type="button" style="background:rgba(255,255,255,.08);border:none;color:#fff;width:38px;height:38px;border-radius:12px;font-size:20px;">✕</button><b style="font-size:15px;color:#f4f1fa;">Kirim ke ' + (peer.nama || "Teman") + '</b><span style="width:38px;"></span></div><div style="flex:1;display:flex;align-items:center;justify-content:center;padding:14px;overflow:hidden;"><img src="' + b64 + '" style="max-width:100%;max-height:100%;border-radius:16px;object-fit:contain;"></div><div style="display:flex;align-items:center;gap:8px;padding:10px 12px 14px;background:#161422;"><div style="flex:1;display:flex;align-items:center;background:#201d30;border:1px solid rgba(167,139,250,.28);border-radius:99px;padding:6px 8px 6px 14px;"><input id="fp-cap" type="text" placeholder="Tambah keterangan..." style="flex:1;min-width:0;background:transparent;border:none;padding:6px 4px;color:#fff;font-size:15px;outline:none;"><button id="fp-vo" type="button" style="width:36px;height:36px;border-radius:50%;border:none;background:transparent;color:#94a3b8;display:flex;align-items:center;justify-content:center;">' + NORA_MEDIA_IC.once + '</button></div><button id="fp-send" type="button" class="btn-soft" style="width:48px;height:48px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;">' + NORA_MEDIA_IC.send + '</button></div>';
        document.body.appendChild(scr); void scr.offsetWidth; requestAnimationFrame(() => { scr.style.transform = "translateX(0)"; });
        document.getElementById("fp-close").onclick = () => { scr.style.transform = "translateX(100%)"; setTimeout(() => scr.remove(), 230); };
        document.getElementById("fp-vo").onclick = () => { isVo = !isVo; const b = document.getElementById("fp-vo"); b.style.color = isVo ? "#f472b6" : "#94a3b8"; b.style.background = isVo ? "rgba(244,114,182,.2)" : "transparent"; NORA_PROFILE_MOD?._toastIkuti?.(isVo ? "① Foto Sekali Lihat aktif" : "Foto biasa"); };

        document.getElementById("fp-send").onclick = async () => {
          const cap = document.getElementById("fp-cap").value.trim(); scr.remove();
          const mid = "img_" + Date.now(), nowTs = Date.now(), jamNow = new Date(nowTs).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
          const payload = isVo ? { id: mid, from: u.id, text: "① Foto Sekali Lihat", isImg: true, isVo: true, voOpened: false, imgData: b64, ts: nowTs } : { id: mid, from: u.id, text: cap || "Foto", caption: cap, isImg: true, imgData: b64, ts: nowTs };
          const pv = isVo ? "① Foto Sekali Lihat" : (cap ? "Foto: " + cap : "Foto");
          if (!isVo) { NORA_CHAT_MEDIA._localImgs[mid] = b64; NORA_MEDIA_DB.save(mid, b64); }
          window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = Object.assign({ _pairId: pairId }, payload);
          if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, peer.id, pv, nowTs, "sent");
          const box = document.getElementById("dm-box");
          if (box) {
            if (box.innerHTML.includes("Mulai obrolan hangat")) box.innerHTML = "";
            box.insertAdjacentHTML("beforeend", '<div class="dm-msg-row nora-msg-pop-r" data-mid="' + mid + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:flex-end;"><div style="max-width:78%;padding:9px 13px 7px;border-radius:18px 18px 5px 18px;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;font-size:14.5px;">' + NORA_CHAT_MEDIA.renderIsiPesan(payload, true, pairId, peer.nama) + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:rgba(255,255,255,.8);margin-top:3px;"><span>' + jamNow + '</span><svg id="sp-' + mid + '" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" style="animation:noraSpin .75s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></div></div></div>');
            box.scrollTop = box.scrollHeight; box.dataset.sig = (box.dataset.sig ? box.dataset.sig + "," : "") + mid + "_0_0_0_0_";
            const clH = box.innerHTML.replace(/nora-msg-pop-[rl]/g, "");
            if (window._noraRoomHtmlCache) { window._noraRoomHtmlCache[pairId] = clH; window._noraRoomSigCache[pairId] = box.dataset.sig; }
            const lastRow = box.lastElementChild; if (lastRow && window.NORA_CHAT_ACT) NORA_CHAT_ACT._bindHold(lastRow, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, payload, peer.nama, lastRow));
          }
          await Promise.all([
            fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }),
            fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }),
            window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs)
          ]);
          setTimeout(() => { delete window._noraPendingMsgs[mid]; }, 2200);
          const spEl = document.getElementById("sp-" + mid); if (spEl && window._noraTickSvg) spEl.outerHTML = window._noraTickSvg(window._noraPeerOn?.[peer.id] ? "deliv" : "sent");
        };
      };
      im.src = objUrl;
    };
    fi.click();
  },

  seekVn: (e, barEl, mid) => {
    const st = NORA_CHAT_MEDIA._vnState;
    if (!st || st.mid !== mid || !st.totDur) return;
    const rect = barEl.getBoundingClientRect(), x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    st.au.currentTime = pct * st.totDur;
    const fill = barEl.querySelector(".vn-fill"); if (fill) fill.style.width = (pct * 100) + "%";
  },

  playVn: async (btn, src, pairId, mid, isVoOnce) => {
    const st = NORA_CHAT_MEDIA._vnState;
    if (st && st.mid === mid) {
      if (st.au.paused) { st.au.play(); btn.innerHTML = NORA_MEDIA_IC.pause; st.tick(); }
      else { st.au.pause(); btn.innerHTML = NORA_MEDIA_IC.play; }
      return;
    }
    if (st) { st.au.pause(); cancelAnimationFrame(st.raf); if (st.btn) st.btn.innerHTML = NORA_MEDIA_IC.play; if (st.fill) st.fill.style.width = "0%"; if (st.durEl && st.origDur) st.durEl.textContent = st.origDur; }
    const box = btn.closest(".vn-player-box"), fill = box ? box.querySelector(".vn-fill") : null, durEl = box ? box.querySelector(".vn-dur-txt") : null;
    const origDur = durEl ? durEl.textContent.trim() : "0:03";
    const pts = origDur.split(":"); const fallbackDur = pts.length === 2 ? (Number(pts[0]) * 60 + Number(pts[1])) : 3;
    let exactDur = fallbackDur || 3;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && src && src.startsWith("data:")) {
        const b64 = src.split(",")[1], bin = atob(b64), u8 = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        const cx = new AC();
        const buf = await cx.decodeAudioData(u8.buffer);
        if (buf && buf.duration > 0) exactDur = buf.duration;
        cx.close().catch(() => {});
      }
    } catch (e) {}
    const audioSrc = NORA_CHAT_MEDIA._b64ToAudioUrl(src); const au = new Audio(audioSrc);
    const stateObj = { mid, au, btn, fill, durEl, origDur, totDur: exactDur, raf: 0, tick: () => {} };
    NORA_CHAT_MEDIA._vnState = stateObj;
    btn.innerHTML = NORA_MEDIA_IC.pause;
    stateObj.tick = () => {
      if (au.paused || au.ended) return;
      const pct = Math.min(100, (au.currentTime / stateObj.totDur) * 100);
      if (fill) fill.style.width = pct + "%";
      if (durEl) { const s = Math.min(Math.round(stateObj.totDur), Math.floor(au.currentTime)); durEl.textContent = "0:" + String(s).padStart(2, "0"); }
      stateObj.raf = requestAnimationFrame(stateObj.tick);
    };
    au.onended = async () => {
      cancelAnimationFrame(stateObj.raf);
      btn.innerHTML = NORA_MEDIA_IC.play;
      if (fill) fill.style.width = "100%";
      setTimeout(() => { if (fill) fill.style.width = "0%"; if (durEl) durEl.textContent = origDur; }, 220);
      NORA_CHAT_MEDIA._vnState = null;
      if (isVoOnce && pairId && mid) {
        await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, vnData: "", text: "VN sekali dengar telah diputar" }) }).catch(() => {});
        const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = "";
      }
    };
    au.play().then(() => { stateObj.tick(); }).catch(() => { btn.innerHTML = NORA_MEDIA_IC.play; });
  },
  _b64ToAudioUrl: (src) => {
    try {
      if (!src || !src.startsWith("data:")) return src;
      const [hdr, b64] = src.split(",");
      const mime = (hdr.match(/data:([^;]+)/) || [])[1] || "audio/webm";
      const bin = atob(b64), u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([u8], { type: mime }));
    } catch (e) { return src; }
  },

  bukaVnSekaliDengar: async (pairId, mid, senderName) => {
    const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
    const m = await r.json();
    if (!m || m.voOpened || !m.vnData) { NORA_APP.noraAlert("Sudah Diputar", "VN sekali dengar ini sudah diputar dan telah terhapus.", "①"); return; }
    const blobUrl = NORA_CHAT_MEDIA._b64ToAudioUrl(m.vnData);
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div class="card" style="width:100%;max-width:340px;text-align:center;border-color:rgba(244,114,182,.5);padding:20px 16px;">' +
      '<div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.16);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' VN SEKALI DENGAR</div>' +
      '<div style="font-size:12.5px;color:#cbd5e1;margin-bottom:12px;">Dari <b>' + senderName + '</b> (' + (m.vnDur || "0:03") + ') • Terhapus setelah diputar</div>' +
      '<div style="display:flex;align-items:center;gap:10px;background:#12101c;border:1px solid rgba(167,139,250,.28);border-radius:99px;padding:8px 14px;margin-bottom:14px;">' +
        '<button id="vo-vn-play" type="button" style="width:38px;height:38px;border-radius:50%;border:none;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">' + NORA_MEDIA_IC.play + '</button>' +
        '<div style="flex:1;height:5px;background:rgba(255,255,255,.18);border-radius:99px;overflow:hidden;"><div id="vo-vn-fill" style="width:0%;height:100%;background:#f472b6;border-radius:99px;"></div></div>' +
        '<span id="vo-vn-tm" style="font-size:12px;font-weight:900;color:#fde68a;min-width:34px;font-variant-numeric:tabular-nums;">' + (m.vnDur || "0:03") + '</span>' +
      '</div>' +
      '<button id="vo-vn-cls" class="btn-soft" style="width:100%;padding:11px;">Tutup & Hapus VN</button></div>';
    const au = new Audio(blobUrl), pBtn = document.getElementById("vo-vn-play"), fill = document.getElementById("vo-vn-fill"), tm = document.getElementById("vo-vn-tm");
    const pts = (m.vnDur || "0:03").split(":"); const tot = pts.length === 2 ? (Number(pts[0]) * 60 + Number(pts[1]) || 3) : 3;
    let raf = 0, marked = false;
    const markOpened = () => {
      if (marked) return; marked = true;
      fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, vnData: "", text: "VN sekali dengar telah diputar" }) }).catch(() => {});
    };
    const tick = () => {
      if (au.paused || au.ended) return;
      const d = (isFinite(au.duration) && au.duration > 0) ? au.duration : tot;
      if (fill) fill.style.width = Math.min(100, (au.currentTime / d) * 100) + "%";
      if (tm) tm.textContent = "0:" + String(Math.min(Math.round(d), Math.floor(au.currentTime))).padStart(2, "0");
      raf = requestAnimationFrame(tick);
    };
    const bersih = () => { cancelAnimationFrame(raf); au.pause(); if (blobUrl && blobUrl.startsWith("blob:")) URL.revokeObjectURL(blobUrl); markOpened(); ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
    pBtn.onclick = () => {
      if (au.paused) { au.play().then(() => { markOpened(); pBtn.innerHTML = NORA_MEDIA_IC.pause; tick(); }).catch(() => {}); }
      else { au.pause(); cancelAnimationFrame(raf); pBtn.innerHTML = NORA_MEDIA_IC.play; }
    };
    au.onended = () => { if (fill) fill.style.width = "100%"; setTimeout(bersih, 280); };
    document.getElementById("vo-vn-cls").onclick = bersih;
    au.play().then(() => { markOpened(); pBtn.innerHTML = NORA_MEDIA_IC.pause; tick(); }).catch(() => { pBtn.innerHTML = NORA_MEDIA_IC.play; });
  },

  bindMicButton: (btn, u, peer, pairId) => {
    if (!btn) return;
    if (!document.getElementById("nora-vn-anim-css")) {
      const st = document.createElement("style"); st.id = "nora-vn-anim-css";
      st.textContent = "@keyframes noraSlideHint{0%,100%{transform:translateX(0);opacity:.95}50%{transform:translateX(-7px);opacity:.6}}@keyframes noraBounceUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes noraMicPulse{0%,100%{box-shadow:0 0 0 0 rgba(236,72,153,.55)}50%{box-shadow:0 0 0 10px rgba(236,72,153,0)}}";
      document.head.appendChild(st);
    }
    let rec = null, stream = null, chunks = [], iv = null, sec = 0, holding = false, locked = false, paused = false, cancelled = false, voVn = false, sx = 0, sy = 0, actx = null, analyser = null, waveRaf = 0;
    const hapusBar = () => {
      cancelAnimationFrame(waveRaf);
      if (actx) { try { actx.close(); } catch (e) {} actx = null; analyser = null; }
      document.getElementById("dm-vn-bar")?.remove(); document.getElementById("dm-vn-lock-pill")?.remove();
      const ib = document.getElementById("dm-inbar");
      if (ib) { ib.style.visibility = "visible"; ib.style.zIndex = "20"; ib.style.background = "#161422"; ib.style.borderTopColor = "rgba(167,139,250,.12)"; }
      const plb = document.getElementById("dm-plus-btn"), pbx = document.getElementById("dm-pill-box");
      ib.style.pointerEvents = "auto";
      if (plb) { plb.style.display = "flex"; plb.style.visibility = "visible"; }
      if (pbx) { pbx.style.display = "flex"; pbx.style.visibility = "visible"; }
      btn.style.transform = ""; btn.style.background = ""; btn.style.zIndex = ""; btn.style.animation = ""; btn.style.visibility = "visible"; btn.style.display = "flex";
    };
    const stopStream = () => { if (iv) { clearInterval(iv); iv = null; } if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } };
    const stopAll = (batal) => { cancelled = !!batal; holding = false; locked = false; paused = false; if (rec && rec.state !== "inactive") { try { rec.stop(); } catch (e) {} } else { stopStream(); hapusBar(); } };
    const startWave = () => {
      cancelAnimationFrame(waveRaf);
      const bars = document.querySelectorAll("#vn-wave-bars span");
      if (!bars.length) return;
      const arr = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
      const loop = () => {
        if (!locked) return;
        if (analyser && arr && !paused) {
          analyser.getByteFrequencyData(arr);
          bars.forEach((b, idx) => {
            const v = arr[(idx * 3) % arr.length] || 0;
            const h = paused ? 4 : Math.max(4, Math.min(24, Math.round((v / 255) * 24)));
            b.style.height = h + "px";
          });
        } else {
          bars.forEach(b => { b.style.height = "4px"; });
        }
        waveRaf = requestAnimationFrame(loop);
      };
      loop();
    };
    const renderBar = () => {
      const ib = document.getElementById("dm-inbar"); if (!ib) return;
      document.getElementById("dm-vn-bar")?.remove(); document.getElementById("dm-vn-lock-pill")?.remove();
      const bar = document.createElement("div"); bar.id = "dm-vn-bar";
      if (!locked) {
        ib.style.visibility = "visible"; ib.style.zIndex = "35"; ib.style.background = "transparent"; ib.style.borderTopColor = "transparent"; ib.style.pointerEvents = "none";
        const plb = document.getElementById("dm-plus-btn"), pbx = document.getElementById("dm-pill-box");
        if (plb) { plb.style.display = "flex"; plb.style.visibility = "hidden"; }
        if (pbx) { pbx.style.display = "flex"; pbx.style.visibility = "hidden"; }
        btn.style.display = "flex"; btn.style.visibility = "visible"; btn.style.pointerEvents = "auto"; btn.style.position = "relative"; btn.style.zIndex = "40";
        btn.style.transition = "transform .14s cubic-bezier(.22,1,.36,1), background .15s";
        btn.style.background = "linear-gradient(135deg,#e11d48,#ec4899)";
        btn.style.animation = "noraMicPulse 1.1s infinite";
        bar.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:62px;box-sizing:border-box;z-index:25;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 88px 0 16px;background:#161422;border-top:1px solid rgba(251,113,133,.35);";
        bar.innerHTML = '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;"><span style="width:10px;height:10px;border-radius:50%;background:#ef4444;display:inline-block;"></span><b id="vn-tm" style="color:#fff;font-size:15.5px;font-variant-numeric:tabular-nums;">0:' + String(sec).padStart(2, "0") + '</b></div><div id="vn-cancel-zone" style="padding:6px 13px;border-radius:99px;background:rgba(251,113,133,.14);color:#fda4af;font-size:12.5px;font-weight:900;white-space:nowrap;animation:noraSlideHint 1.4s ease-in-out infinite;">‹ Geser untuk membatalkan</div>';
        ib.parentElement.appendChild(bar);
        const lp = document.createElement("div"); lp.id = "dm-vn-lock-pill";
        lp.style.cssText = "position:absolute;right:15px;bottom:82px;z-index:26;background:rgba(28,24,44,.96);border:1px solid rgba(253,230,138,.45);border-radius:99px;padding:9px 11px;display:flex;flex-direction:column;align-items:center;gap:3px;box-shadow:0 8px 20px rgba(0,0,0,.55);animation:noraBounceUp 1.1s ease-in-out infinite;";
        lp.innerHTML = NORA_MEDIA_IC.lock + '<span style="font-size:10px;font-weight:900;color:#fde68a;">^</span>';
        ib.parentElement.appendChild(lp);
      } else {
        ib.style.zIndex = "10"; ib.style.pointerEvents = "auto";
        btn.style.transform = ""; btn.style.animation = ""; btn.style.visibility = "hidden";
        const waveHtml = Array.from({ length: 22 }, () => '<span style="width:2.5px;height:4px;border-radius:99px;background:#e9d5ff;display:inline-block;transition:height .08s ease;"></span>').join("");
        bar.style.cssText = "position:absolute;left:0;right:0;bottom:0;z-index:45;display:flex;flex-direction:column;gap:10px;padding:12px 14px 14px;background:#161422;border-top:1px solid rgba(167,139,250,.28);box-shadow:0 -8px 24px rgba(0,0,0,.45);";
        bar.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;"><b id="vn-tm" style="color:#fff;font-size:16px;font-variant-numeric:tabular-nums;min-width:42px;">0:' + String(sec).padStart(2, "0") + '</b><div id="vn-wave-bars" style="flex:1;height:26px;display:flex;align-items:center;justify-content:center;gap:3px;overflow:hidden;">' + waveHtml + '</div><button id="vn-vo" type="button" style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(244,114,182,.45);background:' + (voVn ? "rgba(244,114,182,.25)" : "transparent") + ';color:' + (voVn ? "#f472b6" : "#94a3b8") + ';display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">' + NORA_MEDIA_IC.once + '</button></div><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;"><button id="vn-del" type="button" style="width:42px;height:42px;border-radius:50%;background:rgba(251,113,133,.14);border:1px solid rgba(251,113,133,.35);color:#fda4af;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button><button id="vn-pause" type="button" style="flex:1;height:42px;border-radius:99px;background:rgba(255,255,255,.07);border:1px solid rgba(167,139,250,.28);color:#f4f1fa;font-size:13.5px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;">' + (paused ? (NORA_MEDIA_IC.play + ' Lanjut') : (NORA_MEDIA_IC.pause + ' Jeda')) + '</button><button id="vn-ok" type="button" class="btn-soft" style="width:46px;height:46px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + NORA_MEDIA_IC.send + '</button></div>';
        ib.parentElement.appendChild(bar);
        startWave();
        document.getElementById("vn-del").onclick = () => stopAll(true);
        document.getElementById("vn-ok").onclick = () => stopAll(false);
        document.getElementById("vn-pause").onclick = () => {
          if (!rec) return;
          if (!paused && rec.state === "recording") { try { rec.pause(); paused = true; } catch (e) {} }
          else if (paused && rec.state === "paused") { try { rec.resume(); paused = false; } catch (e) {} }
          const pb = document.getElementById("vn-pause");
          if (pb) pb.innerHTML = paused ? (NORA_MEDIA_IC.play + ' Lanjut') : (NORA_MEDIA_IC.pause + ' Jeda');
        };
        document.getElementById("vn-vo").onclick = () => { voVn = !voVn; const b = document.getElementById("vn-vo"); b.style.color = voVn ? "#f472b6" : "#94a3b8"; b.style.background = voVn ? "rgba(244,114,182,.25)" : "transparent"; NORA_PROFILE_MOD?._toastIkuti?.(voVn ? "① VN Sekali Dengar aktif" : "VN biasa"); };
      }
    };
const mulai = async (x, y) => {
if (holding || locked) return;
holding = true; locked = false; paused = false; cancelled = false; voVn = false; sec = 0; chunks = []; sx = x; sy = y;
btn.style.transform = "scale(1.28)"; renderBar();
try {
stream = await navigator.mediaDevices.getUserMedia({ audio: true });
if (!holding && !locked) { stopStream(); hapusBar(); return; }
try {
const AC = window.AudioContext || window.webkitAudioContext;
if (AC) { actx = new AC(); const srcNode = actx.createMediaStreamSource(stream); analyser = actx.createAnalyser(); analyser.fftSize = 64; srcNode.connect(analyser); }
} catch (e) {}
const opts = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? { mimeType: "audio/webm;codecs=opus", audioBitsPerSecond: 24000 } : { audioBitsPerSecond: 24000 };rec = new MediaRecorder(stream, opts);
rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
rec.onstop = () => {
stopStream(); hapusBar();
if (cancelled || !chunks.length || sec < 1) return;
const durStr = "0:" + String(sec).padStart(2, "0"), blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" }), rd = new FileReader();
rd.onloadend = async () => {
const b64 = rd.result, mid = "vn" + Date.now(), nowTs = Date.now(), jamNow = new Date(nowTs).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
const payload = voVn ? { id: mid, from: u.id, text: "① VN Sekali Dengar", isVn: true, isVo: true, voOpened: false, vnData: b64, vnDur: durStr, ts: nowTs } : { id: mid, from: u.id, text: "🎤 Pesan Suara (" + durStr + ")", isVn: true, vnData: b64, vnDur: durStr, ts: nowTs };
const pv = voVn ? "① VN Sekali Dengar" : "🎤 Pesan Suara (" + durStr + ")";
window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = Object.assign({ _pairId: pairId }, payload);
if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, peer.id, pv, nowTs, "sent");
const box = document.getElementById("dm-box");
if (box) {
if (box.innerHTML.includes("Mulai obrolan hangat")) box.innerHTML = "";
            box.insertAdjacentHTML("beforeend", '<div class="dm-msg-row nora-msg-pop-r" data-mid="' + mid + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:flex-end;"><div style="max-width:78%;padding:9px 13px 7px;border-radius:18px 18px 5px 18px;background:linear-gradient(135deg,#7c3aed,#db2777);border:1px solid rgba(255,255,255,.14);color:#fff;font-size:14.5px;">' + NORA_CHAT_MEDIA.renderIsiPesan(payload, true, pairId, peer.nama) + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:rgba(255,255,255,.72);margin-top:3px;"><span>' + jamNow + '</span><svg id="sp-' + mid + '" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" style="animation:noraSpin .75s linear infinite;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg></div></div></div>');
box.scrollTop = box.scrollHeight; box.dataset.sig = (box.dataset.sig ? box.dataset.sig + "," : "") + mid + "0_0_0_0";
const clH = box.innerHTML.replace(/nora-msg-pop-[rl]/g, "");
if (window._noraRoomHtmlCache) { window._noraRoomHtmlCache[pairId] = clH; window._noraRoomSigCache[pairId] = box.dataset.sig; }
const lastRow = box.lastElementChild; if (lastRow && window.NORA_CHAT_ACT) NORA_CHAT_ACT._bindHold(lastRow, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, payload, peer.nama, lastRow));
}
await Promise.all([
fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }),
fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }),
window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs)]);
setTimeout(() => { delete window._noraPendingMsgs[mid]; }, 2200);
const spEl = document.getElementById("sp-" + mid); if (spEl && window._noraTickSvg) spEl.outerHTML = window._noraTickSvg(window._noraPeerOn?.[peer.id] ? "deliv" : "sent");
};
rd.readAsDataURL(blob);
};
rec.start(250);
iv = setInterval(() => { if (paused) return; sec++; const tm = document.getElementById("vn-tm"); if (tm) tm.textContent = "0:" + String(sec).padStart(2, "0"); if (sec >= 30) stopAll(false); }, 1000);
} catch (e) { holding = false; hapusBar(); NORA_APP.noraAlert("Izin Mikrofon", "Aktifkan izin mikrofon di browser HP.", "🎤"); }
};
const onMove = (cx, cy) => {
if (!holding || locked) return;
const dx = cx - sx, dy = cy - sy, cz = document.getElementById("vn-cancel-zone"), lp = document.getElementById("dm-vn-lock-pill");
btn.style.transition = "none";
btn.style.transform = "translate(" + Math.max(-72, Math.min(0, dx * 0.65)) + "px," + Math.max(-56, Math.min(0, dy * 0.65)) + "px) scale(1.28)";
if (cz) { const ac = dx < -35; cz.style.background = ac ? "#e11d48" : "rgba(251,113,133,.14)"; cz.style.color = ac ? "#fff" : "#fda4af"; }
if (lp) { const al = dy < -30; lp.style.background = al ? "rgba(245,158,11,.35)" : "rgba(28,24,44,.96)"; lp.style.transform = al ? "scale(1.15)" : ""; }
if (dx < -68) { stopAll(true); NORA_PROFILE_MOD?._toastIkuti?.("Rekaman VN dibatalkan"); }else if (dy < -48) { locked = true; renderBar(); NORA_PROFILE_MOD?._toastIkuti?.("🔒 Rekaman dikunci"); }
};
btn.onpointerdown = (e) => { if (btn.dataset.mode !== "mic") return; e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (err) {} mulai(e.clientX, e.clientY); };
btn.onpointermove = (e) => onMove(e.clientX, e.clientY);
btn.onpointerup = btn.onpointercancel = () => { if (holding && !locked) stopAll(false); };
},

  renderIsiPesan: (m, mine, pairId, peerNama) => {
    const ic = NORA_MEDIA_IC, sn = String(peerNama || "").replace(/'/g, "");
    if (m.pulled) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.72;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg> Pesan ini telah ditarik</div>';
    if (m.isImg) {
      if (m.isVo) {
        if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + ic.once + ' Dibuka</div>';
        if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + ic.once + ' Foto Sekali Lihat</div>';
        return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.unduhFotoManual(this,\'' + pairId + '\',\'' + m.id + '\',true,\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + ic.once + ' Foto Sekali Lihat <span style="font-size:11px;opacity:.85;">(Unduh)</span></div>';
      }
      const cached = NORA_CHAT_MEDIA._localImgs[m.id] || (mine ? m.imgData : null);
      if (cached && mine && !NORA_CHAT_MEDIA._localImgs[m.id]) { NORA_CHAT_MEDIA._localImgs[m.id] = cached; NORA_MEDIA_DB.save(m.id, cached); }
      const capHtml = m.caption ? '<div style="margin-top:6px;font-size:14px;">' + m.caption + '</div>' : '';
      if (cached) return '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + cached + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">' + capHtml;
      NORA_MEDIA_DB.get(m.id).then(b => { if (b) { NORA_CHAT_MEDIA._localImgs[m.id] = b; const el = document.getElementById("img-slot-" + m.id); if (el) { el.outerHTML = '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + b + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">'; const bx = document.getElementById("dm-box"); if (bx) { const cl = bx.innerHTML.replace(/nora-msg-pop-[rl]/g, ""); if (window._noraRoomHtmlCache) window._noraRoomHtmlCache[pairId] = cl; try { localStorage.setItem("nora_dm_room_" + pairId, cl); } catch (e) {} } } } });
      return '<div id="img-slot-' + m.id + '" class="nora-img-slot" style="width:190px;height:140px;border-radius:12px;background:rgba(15,13,24,.55);border:1px dashed rgba(167,139,250,.4);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;"><button type="button" onclick="event.stopPropagation();NORA_CHAT_MEDIA.unduhFotoManual(this,\'' + pairId + '\',\'' + m.id + '\',false,\'' + sn + '\')" style="width:44px;height:44px;border-radius:50%;background:rgba(139,92,246,.35);border:1px solid rgba(167,139,250,.55);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></button><span style="font-size:11.5px;font-weight:800;color:#e9d5ff;">Ketuk untuk Unduh</span></div>' + capHtml;
    }
    if (m.isVn) {
      if (m.isVo) {
        if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + ic.once + ' Diputar</div>';
        if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + ic.once + ' VN Sekali Dengar (' + (m.vnDur || "0:03") + ')</div>';
        return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaVnSekaliDengar(\'' + pairId + '\',\'' + m.id + '\',\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + ic.once + ' VN Sekali Dengar (' + (m.vnDur || "0:03") + ') <span style="font-size:11px;opacity:.85;">(Putar)</span></div>';
      }
      return '<div class="vn-player-box" style="display:flex;align-items:center;gap:10px;width:215px;max-width:100%;padding:2px 0;"><button class="vn-play-btn" type="button" onclick="event.stopPropagation();NORA_CHAT_MEDIA.playVn(this,\'' + (m.vnData || "") + '\',\'' + pairId + '\',\'' + m.id + '\',false)" style="width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">' + ic.play + '</button><div onclick="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\')" ontouchmove="NORA_CHAT_MEDIA.seekVn(event,this,\'' + m.id + '\')" style="flex:1;height:20px;display:flex;align-items:center;cursor:pointer;touch-action:none;padding:0 4px;"><div style="width:100%;height:4px;background:rgba(255,255,255,.28);border-radius:99px;position:relative;"><div class="vn-fill" style="width:0%;height:100%;background:#fff;border-radius:99px;position:relative;"><span style="position:absolute;right:-5px;top:-3.5px;width:11px;height:11px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.45);"></span></div></div></div><span class="vn-dur-txt" style="font-size:11.5px;font-weight:800;min-width:32px;text-align:right;font-variant-numeric:tabular-nums;">' + (m.vnDur || "0:03") + '</span></div>';
    }
    if (m.isVo) {
      if (m.voOpened) return '<div style="display:inline-flex;align-items:center;gap:6px;font-style:italic;opacity:.68;">' + ic.once + ' Dibuka</div>';
      if (mine) return '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;">' + ic.once + ' Pesan Sekali Lihat</div>';
      return '<div onclick="event.stopPropagation();NORA_CHAT_MEDIA.bukaPesanSekaliLihat(\'' + pairId + '\',\'' + m.id + '\',\'' + sn + '\')" style="display:inline-flex;align-items:center;gap:7px;font-weight:900;color:#fde68a;cursor:pointer;">' + ic.once + ' Pesan Sekali Lihat <span style="font-size:11px;opacity:.85;">(Buka)</span></div>';
    }
    if (m.sharePost) {
      const sp = m.sharePost, pidSafe = String(sp.pid || "").replace(/[^a-zA-Z0-9_]/g, "");
      return '<div onclick="event.stopPropagation();if(window.NORA_POSTS_MOD&&NORA_POSTS_MOD.bukaDetailPost)NORA_POSTS_MOD.bukaDetailPost(\'' + pidSafe + '\')" style="width:215px;max-width:100%;background:rgba(15,13,26,.55);border:1px solid rgba(255,255,255,.18);border-radius:12px;overflow:hidden;cursor:pointer;">' +
        '<div style="padding:7px 9px;background:rgba(255,255,255,.07);font-size:11.5px;font-weight:900;color:#fde68a;display:flex;align-items:center;justify-content:space-between;"><span>📌 ' + (sp.nama || "Postingan") + '</span><span style="font-size:10.5px;color:#e2e8f0;">Buka ›</span></div>' +
        (sp.img ? '<img src="' + sp.img + '" style="display:block;width:100%;max-height:155px;object-fit:cover;">' : '') +
        (sp.text ? '<div style="padding:7px 9px;font-size:12.5px;color:#f4f1fa;line-height:1.38;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">' + sp.text + '</div>' : '') +
      '</div>';
    }
    return '<div>' + (m.text || "") + '</div>';
  },

  bukaPesanSekaliLihat: async (pairId, mid, senderName) => {
    const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
    const m = await r.json();
    if (!m || m.voOpened) { NORA_APP.noraAlert("Sudah Dibuka", "Pesan sekali lihat ini sudah dibuka dan isinya telah terhapus.", "①"); return; }
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div class="card" style="width:100%;max-width:340px;text-align:center;border-color:rgba(244,114,182,.5);padding:20px 16px;"><div style="display:inline-flex;align-items:center;gap:6px;background:rgba(244,114,182,.16);border:1px solid rgba(244,114,182,.4);color:#fbcfe8;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:99px;margin-bottom:10px;">' + NORA_MEDIA_IC.once + ' PESAN SEKALI LIHAT</div><div style="font-size:12px;color:#a59ec2;margin-bottom:10px;">Dari <b>' + senderName + '</b></div><div style="background:#12101c;border:1px solid rgba(167,139,250,.28);border-radius:14px;padding:14px;font-size:15px;color:#fff;line-height:1.5;margin-bottom:14px;word-break:break-word;">' + (m.voText || m.text || "") + '</div><button id="vo-close-btn" class="btn-soft" style="width:100%;padding:11px;font-size:14px;">Tutup & Hapus Pesan</button></div>';
    await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ voOpened: true, voText: "", text: "Pesan sekali lihat telah dibuka" }) }).catch(() => {});
    document.getElementById("vo-close-btn").onclick = () => { ov.remove(); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
  }
};

(async () => {
  try {
    const db = await NORA_MEDIA_DB.open(); if (!db) return;
    const tx = db.transaction("files", "readonly"), st = tx.objectStore("files");
    const ks = await new Promise(r => { const q = st.getAllKeys(); q.onsuccess = () => r(q.result || []); q.onerror = () => r([]); });
    for (const k of ks) { const v = await NORA_MEDIA_DB.get(k); if (v) NORA_CHAT_MEDIA._localImgs[k] = v; }
  } catch (e) {}
})();
