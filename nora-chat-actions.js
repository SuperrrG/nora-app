window.NORA_CHAT_IC = {
  reply: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="3" fill="rgba(192,132,252,.18)"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2"><circle cx="12" cy="12" r="9" fill="rgba(52,211,153,.18)"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8" r="1" fill="#34d399"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" fill="rgba(251,113,133,.18)"/></svg>',
  undo: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
  pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f472b6" stroke-width="2.2" stroke-linecap="round"><path d="M12 17v5"/><path d="M9 3h6l-1 7 3 3v2H7v-2l3-3-1-7z" fill="rgba(244,114,182,.2)"/></svg>',
  mute: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"><path d="M11 5L6 9H2v6h4l5 4V5z" fill="rgba(56,189,248,.2)"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
  arch: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="4" width="18" height="4" rx="1.5" fill="rgba(167,139,250,.22)"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><line x1="10" y1="13" x2="14" y2="13"/></svg>',
  user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2.2"><circle cx="12" cy="8" r="4" fill="rgba(253,230,138,.2)"/><path d="M5 20c0-3.8 3.1-7 7-7s7 3.2 7 7"/></svg>'
};
window.NORA_CHAT_ACT = {
  _replyData: null,
  _bindHold: (el, fn) => {
    if (!el || el._noraHoldBound) return;
    el._noraHoldBound = true;
    el.style.userSelect = "none";
    el.style.webkitUserSelect = "none";
    el.style.webkitTouchCallout = "none";
    let tm = null, fired = false, sx = 0, sy = 0;
    const start = (e) => {
      if (e.button && e.button !== 0) return;
      fired = false;
      const t = e.touches ? e.touches[0] : e;
      sx = t.clientX || 0; sy = t.clientY || 0;
      if (tm) clearTimeout(tm);
      tm = setTimeout(() => { tm = null; fired = true; try { navigator.vibrate?.(18); } catch (err) {} fn(); }, 380);
    };
    const move = (e) => {
      if (!tm) return;
      const t = e.touches ? e.touches[0] : e;
      if (Math.abs((t.clientX || 0) - sx) > 14 || Math.abs((t.clientY || 0) - sy) > 14) { clearTimeout(tm); tm = null; }
    };
    const cancel = () => { if (tm) { clearTimeout(tm); tm = null; } };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("touchend", cancel, { passive: true });
    el.addEventListener("mousedown", start);
    el.addEventListener("mousemove", move);
    ["mouseup", "mouseleave"].forEach(ev => el.addEventListener(ev, cancel));
    el.addEventListener("click", (e) => { if (fired) { e.preventDefault(); e.stopImmediatePropagation(); fired = false; } }, true);
    el.oncontextmenu = (e) => { e.preventDefault(); e.stopPropagation(); if (!fired) { fired = true; fn(); } };
  }
};
window.NORA_CHAT_ACT.beriReaksi = async (pairId, mid, emo) => {
  const u = NORA_APP.getUser(); if (!u || !mid || !emo) return;
  const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + "/reactions.json?t=" + Date.now(), { cache: "no-store" });
  const cur = (await r.json()) || {};
  if (cur[u.id] === emo) {
    await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + "/reactions/" + u.id + ".json", { method: "DELETE" });
  } else {
    await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + "/reactions/" + u.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(emo) });
  }
  const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = "";
};
window.NORA_CHAT_ACT.pilihEmotBebas = (pairId, mid) => {
  const list = ["❤️","😂","😮","😢","🙏","🔥","😍","🥳","🥰","😎","😭","😡","👍","👎","✨","💎","👑","🌹","🤝","💯","🎉","🤗","🥺","😴"];
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:320px;text-align:center;border-color:rgba(167,139,250,.4);"><div style="font-weight:900;font-size:15.5px;margin-bottom:10px;color:#f4f1fa;">Pilih Reaksi Emotikon</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:10px;">' + list.map(e => '<button onclick="document.getElementById(\'nora-modal\').remove();NORA_CHAT_ACT.beriReaksi(\'' + pairId + '\',\'' + mid + '\',\'' + e + '\')" style="font-size:22px;background:#181526;border:1px solid rgba(167,139,250,.18);border-radius:10px;padding:6px;cursor:pointer;">' + e + '</button>').join("") + '</div><div style="display:flex;gap:6px;"><input id="c-emo-inp" maxlength="4" placeholder="Ketik emot bebas..." style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:10px;padding:8px 10px;color:#fff;font-size:15px;text-align:center;outline:none;"><button onclick="const v=document.getElementById(\'c-emo-inp\').value.trim();document.getElementById(\'nora-modal\').remove();if(v)NORA_CHAT_ACT.beriReaksi(\'' + pairId + '\',\'' + mid + '\',v)" class="btn-soft" style="padding:0 14px;font-size:13px;">Kirim</button></div></div>';
};
window.NORA_CHAT_ACT.bukaMenuBubble = (pairId, m, peerName, rowEl) => {
  const u = NORA_APP.getUser(); if (!u || !m) return;
  document.querySelectorAll(".nora-ctx-pill,.nora-ctx-bg").forEach(e => e.remove());
  const ic = NORA_CHAT_IC, mine = m.from === u.id, isPulled = !!m.pulled || !!(rowEl && rowEl.textContent.includes("Pesan ini telah ditarik"));
  const bg = document.createElement("div"); bg.className = "nora-ctx-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.18);";
  const pill = document.createElement("div"); pill.className = "nora-ctx-pill";
  const r = rowEl ? rowEl.getBoundingClientRect() : { top: 240, bottom: 280 };
  const topPos = r.top > 165 ? Math.max(66, r.top - 104) : Math.min(window.innerHeight - 145, r.bottom + 8);
  pill.style.cssText = "position:fixed;top:" + topPos + "px;" + (mine ? "right:14px;" : "left:48px;") + "background:rgba(28,24,44,.98);backdrop-filter:blur(14px);border:1px solid rgba(167,139,250,.42);border-radius:16px;padding:6px 8px;display:flex;align-items:center;gap:4px;z-index:9999;box-shadow:0 12px 30px rgba(0,0,0,.65);animation:noraMsgPop .16s ease;";
  if (rowEl) { rowEl.style.transition = "transform .15s ease"; rowEl.style.transform = "scale(1.02)"; }
  const tutup = () => { bg.remove(); pill.remove(); if (rowEl) rowEl.style.transform = ""; };
  bg.onclick = tutup;
  const item = (id, svg, lbl, clr) => '<button id="' + id + '" style="display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;color:' + (clr || "#f4f1fa") + ';padding:5px 8px;border-radius:10px;font-size:10.5px;font-weight:800;cursor:pointer;">' + svg + '<span>' + lbl + '</span></button>';
  const emos = ["❤️","😂","😮","😢","🙏","🔥"];
  const emoBar = !isPulled ? '<div style="display:flex;align-items:center;justify-content:space-between;gap:3px;padding:3px 4px 6px;margin-bottom:5px;border-bottom:1px solid rgba(255,255,255,.08);">' + emos.map(e => '<button class="ca-emo" data-e="' + e + '" style="font-size:19px;background:rgba(255,255,255,.05);border:none;border-radius:99px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;">' + e + '</button>').join("") + '<button id="ca-emo-more" style="font-size:15px;font-weight:900;color:#e9d5ff;background:rgba(167,139,250,.22);border:1px solid rgba(167,139,250,.4);border-radius:99px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;cursor:pointer;">+</button></div>' : "";
  pill.style.flexDirection = "column"; pill.style.alignItems = "stretch";
  pill.innerHTML = emoBar + '<div style="display:flex;align-items:center;justify-content:center;gap:4px;">' + (!isPulled ? item("ca-rep", ic.reply, "Balas") + item("ca-cpy", ic.copy, "Salin") : "") + item("ca-sts", ic.info, "Status") + item("ca-del", ic.trash, "Hapus", "#fda4af") + (mine && !isPulled ? item("ca-pul", ic.undo, "Tarik", "#fde68a") : "") + '</div>';
  document.body.appendChild(bg); document.body.appendChild(pill); pill.querySelectorAll(".ca-emo").forEach(b => { b.onclick = () => { tutup(); NORA_CHAT_ACT.beriReaksi(pairId, m.id, b.dataset.e); }; }); if (document.getElementById("ca-emo-more")) document.getElementById("ca-emo-more").onclick = () => { tutup(); NORA_CHAT_ACT.pilihEmotBebas(pairId, m.id); };
  if (document.getElementById("ca-rep")) document.getElementById("ca-rep").onclick = () => {
    tutup(); const lblNama = mine ? "Anda" : peerName; NORA_CHAT_ACT._replyData = { nama: lblNama, text: m.text };
    const pillBox = document.getElementById("dm-pill-box"), inp = document.getElementById("dm-inp");
    if (pillBox) {
      pillBox.style.borderRadius = "18px"; pillBox.style.paddingTop = "6px";
      let bar = document.getElementById("dm-reply-bar");
      if (!bar) { bar = document.createElement("div"); bar.id = "dm-reply-bar"; pillBox.insertBefore(bar, pillBox.firstChild); }
      const acc = mine ? "#a78bfa" : "#38bdf8";
      bar.style.cssText = "display:flex;align-items:flex-start;justify-content:space-between;gap:8px;background:rgba(15,13,24,.75);border-left:3.5px solid " + acc + ";border-radius:10px;padding:6px 9px;margin-bottom:4px;margin-left:-6px;margin-right:-2px;";
      bar.innerHTML = '<div style="min-width:0;flex:1;"><div style="font-weight:900;font-size:12.5px;color:' + acc + ';margin-bottom:1px;">' + lblNama + '</div><div style="font-size:12.5px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (m.text || "") + '</div></div><button type="button" onclick="NORA_CHAT_ACT._replyData=null;const p=document.getElementById(\'dm-pill-box\');if(p){p.style.borderRadius=\'24px\';p.style.paddingTop=\'4px\';}this.parentElement.remove();" style="background:none;border:none;color:#94a3b8;font-size:15px;line-height:1;padding:0 2px;cursor:pointer;">✕</button>';
    }
    if (inp) inp.focus();
  };
  if (document.getElementById("ca-cpy")) document.getElementById("ca-cpy").onclick = () => { try { navigator.clipboard.writeText(m.text || ""); } catch (e) {} tutup(); if (window.NORA_PROFILE_MOD?._toastIkuti) NORA_PROFILE_MOD._toastIkuti("✓ Teks disalin"); };
  document.getElementById("ca-sts").onclick = () => { tutup(); const wkt = m.ts ? new Date(m.ts).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "-"; NORA_APP.noraAlert("Status Pesan", !mine ? "Diterima pada " + wkt : (m.read ? "Dibaca oleh " + peerName + " • " + wkt : "Terkirim • " + wkt), "ℹ️"); };
  document.getElementById("ca-del").onclick = async () => { tutup(); const pid = pairId.startsWith(u.id + "_") ? pairId.slice(u.id.length + 1) : (pairId.endsWith("_" + u.id) ? pairId.slice(0, -(u.id.length + 1)) : ""); if (rowEl) { rowEl.style.transition = "all .2s ease"; rowEl.style.opacity = "0"; setTimeout(() => rowEl.remove(), 200); } await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + m.id + "/hidden/" + u.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" }).catch(() => {}); if (pid) { localStorage.removeItem("nora_chat_cache_" + u.id); const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + ".json?t=" + Date.now(), { cache: "no-store" }); const rem = Object.values((await r.json()) || {}).filter(x => x && !(x.hidden && x.hidden[u.id])).sort((a, b) => (a.ts || 0) - (b.ts || 0)); if (rem.length) { const lm = rem[rem.length - 1]; const lastTxt = lm.pulled ? "Pesan ini telah ditarik" : (lm.text || "Pesan"); await fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + pid + "/lastText.json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(lastTxt) }).catch(() => {}); } else { await fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + pid + ".json", { method: "DELETE" }).catch(() => {}); } delete window._noraPendingDelPeers[peerId]; if (window.NORA_CHAT_MOD && document.getElementById("ch-list")) NORA_CHAT_MOD.muatList(u); } };
  if (document.getElementById("ca-pul")) document.getElementById("ca-pul").onclick = async () => { tutup(); m.pulled = true; const pid = pairId.startsWith(u.id + "_") ? pairId.slice(u.id.length + 1) : (pairId.endsWith("_" + u.id) ? pairId.slice(0, -(u.id.length + 1)) : ""); const bx = document.getElementById("dm-box"); const isLastMsg = !!(bx && bx.lastElementChild && bx.lastElementChild.dataset.mid === m.id); if (rowEl) { const b = rowEl.querySelector("div"); if (b) { b.style.background = "rgba(255,255,255,.04)"; b.style.border = "1px dashed rgba(167,139,250,.35)"; const d = b.querySelector("div"); if (d) { d.style.fontStyle = "italic"; d.style.opacity = ".68"; d.innerHTML = NORA_CHAT_IC.undo + " Pesan ini telah ditarik"; } } } if (bx && window._noraRoomHtmlCache) { window._noraRoomHtmlCache[pairId] = bx.innerHTML.replace(/nora-msg-pop-[rl]/g, ""); try { localStorage.setItem("nora_dm_room_" + pairId, window._noraRoomHtmlCache[pairId]); } catch (e) {} } if (pid && isLastMsg && window._noraSyncLobbyRow) { window._noraSyncLobbyRow(u, pid, "Pesan ini telah ditarik", m.ts || Date.now(), "sent"); const sub = document.querySelector(`.chat-row-item[data-pid="${pid}"] .ch-last-txt`); if (sub) { sub.style.fontStyle = "italic"; sub.style.color = "#94a3b8"; } } NORA_PROFILE_MOD?._toastIkuti?.("✓ Pesan berhasil ditarik"); await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + m.id + ".json", { method: "PATCH", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ pulled: true, isImg: false, isVn: false, imgData: "", vnData: "", text: "Pesan ini telah ditarik" }) }); if (pid && isLastMsg) { localStorage.removeItem("nora_chat_cache_" + u.id); await Promise.all([fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + pid + "/lastText.json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify("Pesan ini telah ditarik") }), fetch(FB_CHAT + "/dm_inbox/" + pid + "/" + u.id + "/lastText.json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify("Pesan ini telah ditarik") })]).catch(() => {}); } if (bx) bx.dataset.sig = ""; };
};
window.NORA_CHAT_ACT.bukaOpsiLobi = (peerId, peerNama, rowEl) => {
  const u = NORA_APP.getUser(); if (!u) return;
  document.querySelectorAll(".nora-ctx-pill,.nora-ctx-bg").forEach(e => e.remove());
  const ic = NORA_CHAT_IC;
  const pins = JSON.parse(localStorage.getItem("nora_pin_" + u.id) || "[]");
  const mutes = JSON.parse(localStorage.getItem("nora_mute_" + u.id) || "[]");
  const archs = JSON.parse(localStorage.getItem("nora_arch_" + u.id) || "[]");
  const isPin = pins.includes(peerId), isMute = mutes.includes(peerId), isArch = archs.includes(peerId);

  const bg = document.createElement("div"); bg.className = "nora-ctx-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.18);";
  const menu = document.createElement("div"); menu.className = "nora-ctx-pill";
  const r = rowEl ? rowEl.getBoundingClientRect() : { top: 180, bottom: 240 };
  const openUp = r.bottom > window.innerHeight - 260;
  const topPos = openUp ? Math.max(60, r.top - 225) : Math.min(window.innerHeight - 245, r.bottom + 6);
  menu.style.cssText = "position:fixed;top:" + topPos + "px;right:16px;width:215px;background:rgba(28,24,44,.98);backdrop-filter:blur(16px);border:1px solid rgba(167,139,250,.4);border-radius:16px;padding:6px;display:flex;flex-direction:column;gap:2px;z-index:9999;box-shadow:0 14px 34px rgba(0,0,0,.68);animation:noraMsgPop .16s ease;";
  if (rowEl) { rowEl.style.transition = "transform .15s ease"; rowEl.style.transform = "scale(0.985)"; }
  const tutup = () => { bg.remove(); menu.remove(); if (rowEl) rowEl.style.transform = ""; };
  bg.onclick = tutup;

  const vRow = (id, svg, lbl, clr) => '<button id="' + id + '" style="display:flex;align-items:center;gap:11px;width:100%;background:none;border:none;color:' + (clr || "#f4f1fa") + ';padding:10px 12px;border-radius:11px;font-size:13.5px;font-weight:800;text-align:left;cursor:pointer;">' + svg + '<span>' + lbl + '</span></button>';
  menu.innerHTML =
    vRow("lb-pin", ic.pin, isPin ? "Lepas Sematan" : "Sematkan") +
    vRow("lb-mute", ic.mute, isMute ? "Bunyikan" : "Bisukan") +
    vRow("lb-arch", ic.arch, isArch ? "Buka Arsip" : "Arsipkan") +
    vRow("lb-prof", ic.user, "Lihat Profil") +
    '<div style="height:1px;background:rgba(255,255,255,.07);margin:2px 8px;"></div>' +
    vRow("lb-del", ic.trash, "Hapus Obrolan", "#fda4af");

  document.body.appendChild(bg); document.body.appendChild(menu);
  const toggleArr = (key, arr, msg) => { const nx = arr.includes(peerId) ? arr.filter(x => x !== peerId) : [...arr, peerId]; localStorage.setItem(key, JSON.stringify(nx)); tutup(); if (window.NORA_CHAT_MOD) NORA_CHAT_MOD.muatList(u); if (window.NORA_PROFILE_MOD?._toastIkuti) NORA_PROFILE_MOD._toastIkuti(msg); };
  document.getElementById("lb-pin").onclick = () => toggleArr("nora_pin_" + u.id, pins, isPin ? "Sematan dilepas" : "✓ Obrolan disematkan");
  document.getElementById("lb-mute").onclick = () => toggleArr("nora_mute_" + u.id, mutes, isMute ? "Notifikasi dibunyikan" : "✓ Notifikasi dibisukan");
  document.getElementById("lb-arch").onclick = () => toggleArr("nora_arch_" + u.id, archs, isArch ? "Dikeluarkan dari arsip" : "✓ Obrolan diarsipkan");
  document.getElementById("lb-prof").onclick = () => { tutup(); if (window.NORA_PROFILE_MOD) NORA_PROFILE_MOD.bukaProfilWarga(peerId); };
  document.getElementById("lb-del").onclick = () => { tutup(); NORA_CHAT_ACT.hapusLobi2Step(peerId, peerNama); };
};
window.NORA_CHAT_ACT.hapusLobi2Step = (peerId, peerNama) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:335px;text-align:center;border-color:rgba(251,113,133,.45);padding:18px 16px;">' +
    '<div style="display:inline-flex;align-items:center;gap:6px;margin-bottom:10px;"><span id="h2-p1" style="font-size:11px;font-weight:900;padding:3px 10px;border-radius:99px;background:#e11d48;color:#fff;">1. Konfirmasi</span><span style="color:#64748b;">›</span><span id="h2-p2" style="font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.08);color:#94a3b8;">2. Hapus Permanen</span></div>' +
    '<div id="h2-ttl" style="font-weight:900;font-size:16.5px;color:#fff;">Hapus Obrolan Ini?</div>' +
    '<div id="h2-dsc" style="font-size:13px;color:#cbd5e1;margin:8px 0 16px;line-height:1.45;">Percakapan dengan <b>' + peerNama + '</b> akan dihapus dari daftar obrolanmu.</div>' +
    '<div style="display:flex;gap:8px;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:11px;font-weight:800;cursor:pointer;">Batal</button><button id="h2-go" style="flex:1.25;background:linear-gradient(135deg,#e11d48,#be123c);border:none;color:#fff;border-radius:12px;padding:11px;font-weight:900;cursor:pointer;">Lanjut ›</button></div></div>';
  let step = 1;
  document.getElementById("h2-go").onclick = async () => {
    if (step === 1) {
      step = 2;
      document.getElementById("h2-p1").style.background = "rgba(255,255,255,.08)"; document.getElementById("h2-p1").style.color = "#94a3b8";
      document.getElementById("h2-p2").style.background = "#e11d48"; document.getElementById("h2-p2").style.color = "#fff";
      document.getElementById("h2-ttl").textContent = "Verifikasi Akhir";
      document.getElementById("h2-dsc").innerHTML = "Riwayat pesan bersama <b>" + peerNama + "</b> akan hilang permanen dan tidak bisa dikembalikan. Yakin hapus sekarang?";
      document.getElementById("h2-go").textContent = "Ya, Hapus Permanen";
      return;
    }
    const pairId = [u.id, peerId].sort().join("_");
    ov.remove();
    window._noraPendingDelPeers = window._noraPendingDelPeers || {}; window._noraPendingDelPeers[peerId] = true;
    if (window._noraRecentSent) delete window._noraRecentSent[peerId];
    const dmKey = "nora_del_map_" + u.id, dMap0 = JSON.parse(localStorage.getItem(dmKey) || "{}");
    dMap0[peerId] = Date.now(); localStorage.setItem(dmKey, JSON.stringify(dMap0));
    localStorage.removeItem("nora_chat_cache_" + u.id);
    const lobiRow = document.querySelector('.chat-row-item[data-pid="' + peerId + '"]');
    if (lobiRow) lobiRow.style.display = "none";
    NORA_CHAT_ACT.tampilUndo("Obrolan dengan " + peerNama + " dihapus", () => {
      delete window._noraPendingDelPeers[peerId];
      const dMapU = JSON.parse(localStorage.getItem(dmKey) || "{}"); delete dMapU[peerId]; localStorage.setItem(dmKey, JSON.stringify(dMapU));
      if (lobiRow) lobiRow.style.display = "flex";
    }, async () => {
      const delKey = "nora_del_chat_" + u.id, dels = JSON.parse(localStorage.getItem(delKey) || "[]");
      if (!dels.includes(peerId)) { dels.push(peerId); localStorage.setItem(delKey, JSON.stringify(dels)); }
      localStorage.removeItem("nora_chat_cache_" + u.id); localStorage.removeItem("nora_dm_room_" + pairId); localStorage.removeItem("nora_dm_sig_" + pairId);
      if (window._noraRoomHtmlCache) delete window._noraRoomHtmlCache[pairId];
      await fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peerId + ".json", { method: "DELETE" }).catch(() => {});
      try { const r0 = await fetch(FB_CHAT + "/dm_chats/" + pairId + ".json?t=" + Date.now(), { cache: "no-store" }); const d0 = (await r0.json()) || {}; const pt = {}; Object.keys(d0).forEach(k => { pt[k + "/hidden/" + u.id] = true; }); if (Object.keys(pt).length) await fetch(FB_CHAT + "/dm_chats/" + pairId + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify(pt) }); } catch (e) {}
      delete window._noraPendingDelPeers[peerId]; if (window.NORA_CHAT_MOD && document.getElementById("ch-list")) NORA_CHAT_MOD.muatList(u);
    });
  };
};

window.NORA_CHAT_ACT.bukaMenuHeaderChat = (pairId, peer) => {
  const u = NORA_APP.getUser(); if (!u || !peer) return;
  document.querySelectorAll(".nora-ctx-pill,.nora-ctx-bg").forEach(e => e.remove());
  const ic = NORA_CHAT_IC;
  const blkSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.2"><circle cx="12" cy="12" r="9" fill="rgba(251,113,133,.16)"/><line x1="6.3" y1="6.3" x2="17.7" y2="17.7"/></svg>';
  const repSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" fill="rgba(251,191,36,.16)"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r="1" fill="#fbbf24"/></svg>';

  const bg = document.createElement("div"); bg.className = "nora-ctx-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.18);";
  const menu = document.createElement("div"); menu.className = "nora-ctx-pill";
  menu.style.cssText = "position:fixed;top:60px;right:14px;width:236px;background:rgba(28,24,44,.98);backdrop-filter:blur(16px);border:1px solid rgba(167,139,250,.4);border-radius:16px;padding:6px;display:flex;flex-direction:column;gap:2px;z-index:9999;box-shadow:0 14px 34px rgba(0,0,0,.68);animation:noraMsgPop .16s ease;";
  const tutup = () => { bg.remove(); menu.remove(); };
  bg.onclick = tutup;

  const badgeDev = '<span style="margin-left:auto;font-size:9px;font-weight:800;padding:1px 6px;border-radius:99px;background:rgba(251,191,36,.16);border:1px solid rgba(251,191,36,.38);color:#fde68a;">Segera</span>';
  const item = (id, svg, lbl, extra, clr) => '<button id="' + id + '" style="display:flex;align-items:center;gap:10px;width:100%;background:none;border:none;color:' + (clr || "#f4f1fa") + ';padding:10px 11px;border-radius:11px;font-size:13.5px;font-weight:800;text-align:left;cursor:pointer;">' + svg + '<span>' + lbl + '</span>' + (extra || "") + '</button>';

  menu.innerHTML =
    item("hc-prof", ic.user, "Lihat Profil Warga") +
    item("hc-blk", blkSvg, "Blokir Pengguna", badgeDev) +
    item("hc-rep", repSvg, "Laporkan Pengguna", badgeDev) +
    '<div style="height:1px;background:rgba(255,255,255,.07);margin:2px 8px;"></div>' +
    item("hc-clr", ic.trash, "Bersihkan Chat (Saya)", "", "#fda4af");

  document.body.appendChild(bg); document.body.appendChild(menu);
  document.getElementById("hc-prof").onclick = () => { tutup(); if (window.NORA_PROFILE_MOD) NORA_PROFILE_MOD.bukaProfilWarga(peer.id); };
  document.getElementById("hc-blk").onclick = () => { tutup(); NORA_APP.noraAlert("Blokir Pengguna", "Fitur pemblokiran warga terhadap <b>" + peer.nama + "</b> saat ini sedang <b>Dalam Pengembangan</b>.", "🚫"); };
  document.getElementById("hc-rep").onclick = () => { tutup(); NORA_APP.noraAlert("Laporkan Pengguna", "Fitur pelaporan akun <b>" + peer.nama + "</b> ke tim moderasi Nora saat ini sedang <b>Dalam Pengembangan</b>.", "⚠️"); };
  document.getElementById("hc-clr").onclick = () => {
    tutup();
    const bx = document.getElementById("dm-box"), snapHtml = bx ? bx.innerHTML : "", snapSig = bx ? bx.dataset.sig : "";
    if (bx) { bx.innerHTML = '<div style="text-align:center;color:#a59ec2;font-size:14px;margin-top:40px;">Riwayat chat telah dibersihkan untukmu 🧹</div>'; bx.dataset.sig = ""; }
    NORA_CHAT_ACT.tampilUndo("Seluruh riwayat chat dibersihkan", () => {
      if (bx) { bx.innerHTML = snapHtml; bx.dataset.sig = snapSig; }
    }, async () => {
      const r = await fetch(FB_CHAT + "/dm_chats/" + pairId + ".json?t=" + Date.now(), { cache: "no-store" });
      const data = (await r.json()) || {}, patch = {};
      Object.keys(data).forEach(mid => { patch[mid + "/hidden/" + u.id] = true; });
      if (Object.keys(patch).length) await fetch(FB_CHAT + "/dm_chats/" + pairId + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify(patch) }).catch(() => {});
      localStorage.removeItem("nora_dm_room_" + pairId); localStorage.removeItem("nora_dm_sig_" + pairId); localStorage.removeItem("nora_chat_cache_" + u.id);
      if (window._noraRoomHtmlCache) delete window._noraRoomHtmlCache[pairId];
      await fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + ".json", { method: "DELETE" }).catch(() => {});
    });
  };
};
