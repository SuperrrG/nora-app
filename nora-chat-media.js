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
    menu.innerHTML = row("pl-img", ic.img, "Kirim Foto") + row("pl-img1", ic.once, "Foto Sekali Lihat") + row("pl-gift", ic.gift, "Kirim Gift Diamond", bDev);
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
