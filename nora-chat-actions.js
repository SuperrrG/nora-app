window.NORA_CHAT_IC = {
  reply: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="3" fill="rgba(192,132,252,.18)"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2"><circle cx="12" cy="12" r="9" fill="rgba(52,211,153,.18)"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8" r="1" fill="#34d399"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" fill="rgba(251,113,133,.18)"/></svg>',
  undo: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>'
};
window.NORA_CHAT_ACT = {
  _replyData: null,
  _bindHold: (el, fn) => {
    let tm = null;
    el.addEventListener("touchstart", () => { tm = setTimeout(() => { tm = null; fn(); }, 460); }, { passive: true });
    ["touchend", "touchmove", "touchcancel"].forEach(ev => el.addEventListener(ev, () => { if (tm) { clearTimeout(tm); tm = null; } }, { passive: true }));
    el.oncontextmenu = (e) => { e.preventDefault(); fn(); };
  }
};
window.NORA_CHAT_ACT.bukaMenuBubble = (pairId, m, peerName, rowEl) => {
  const u = NORA_APP.getUser(); if (!u || !m) return;
  document.querySelectorAll(".nora-ctx-pill,.nora-ctx-bg").forEach(e => e.remove());
  const ic = NORA_CHAT_IC, mine = m.from === u.id, isPulled = !!m.pulled;
  const bg = document.createElement("div"); bg.className = "nora-ctx-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9990;background:transparent;";
  bg.onclick = () => { bg.remove(); pill.remove(); if (rowEl) rowEl.style.transform = ""; };
  const pill = document.createElement("div"); pill.className = "nora-ctx-pill";
  const r = rowEl ? rowEl.getBoundingClientRect() : { top: 240, bottom: 280 };
  const topPos = r.top > 130 ? Math.max(66, r.top - 56) : Math.min(window.innerHeight - 130, r.bottom + 8);
  pill.style.cssText = "position:fixed;top:" + topPos + "px;" + (mine ? "right:14px;" : "left:48px;") + "background:rgba(28,24,44,.97);backdrop-filter:blur(14px);border:1px solid rgba(167,139,250,.38);border-radius:16px;padding:6px 8px;display:flex;align-items:center;gap:4px;z-index:9991;box-shadow:0 12px 30px rgba(0,0,0,.6);animation:noraMsgPop .16s ease;";
  if (rowEl) { rowEl.style.transition = "transform .15s ease"; rowEl.style.transform = "scale(1.02)"; }
  const item = (id, svg, lbl, clr) => '<button id="' + id + '" style="display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;color:' + (clr || "#f4f1fa") + ';padding:5px 8px;border-radius:10px;font-size:10.5px;font-weight:800;cursor:pointer;">' + svg + '<span>' + lbl + '</span></button>';
  pill.innerHTML = (!isPulled ? item("ca-rep", ic.reply, "Balas") + item("ca-cpy", ic.copy, "Salin") : "") + item("ca-sts", ic.info, "Status") + item("ca-del", ic.trash, "Hapus", "#fda4af") + (mine && !isPulled ? item("ca-pul", ic.undo, "Tarik", "#fde68a") : "");
  document.body.appendChild(bg); document.body.appendChild(pill);
  const tutup = () => { bg.remove(); pill.remove(); if (rowEl) rowEl.style.transform = ""; };

  if (document.getElementById("ca-rep")) document.getElementById("ca-rep").onclick = () => {
    tutup(); NORA_CHAT_ACT._replyData = { nama: mine ? u.nama : peerName, text: m.text };
    let bar = document.getElementById("dm-reply-bar"); const inp = document.getElementById("dm-inp");
    if (!bar && inp) { bar = document.createElement("div"); bar.id = "dm-reply-bar"; bar.style.cssText = "display:flex;align-items:center;justify-content:space-between;background:#1e1a2e;border-top:1px solid rgba(56,189,248,.35);padding:7px 14px;font-size:12px;color:#cbd5e1;"; inp.parentElement.parentElement.insertBefore(bar, inp.parentElement); }
    if (bar) bar.innerHTML = '<div style="min-width:0;flex:1;border-left:3px solid #38bdf8;padding-left:8px;"><div style="font-weight:900;color:#38bdf8;">Membalas ' + NORA_CHAT_ACT._replyData.nama + '</div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + m.text + '</div></div><button onclick="NORA_CHAT_ACT._replyData=null;this.parentElement.remove();" style="background:none;border:none;color:#a59ec2;font-size:16px;padding:4px;">✕</button>';
    if (inp) inp.focus();
  };
  if (document.getElementById("ca-cpy")) document.getElementById("ca-cpy").onclick = () => { try { navigator.clipboard.writeText(m.text || ""); } catch (e) {} tutup(); if (window.NORA_PROFILE_MOD?._toastIkuti) NORA_PROFILE_MOD._toastIkuti("✓ Teks disalin"); };
  document.getElementById("ca-sts").onclick = () => { tutup(); const wkt = m.ts ? new Date(m.ts).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "-"; NORA_APP.noraAlert("Status Pesan", !mine ? "Diterima pada " + wkt : (m.read ? "Dibaca oleh " + peerName + " • " + wkt : "Terkirim • " + wkt), "ℹ️"); };
  document.getElementById("ca-del").onclick = async () => { tutup(); if (rowEl) rowEl.remove(); await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + m.id + "/hidden/" + u.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" }); };
  if (document.getElementById("ca-pul")) document.getElementById("ca-pul").onclick = async () => { tutup(); await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + m.id + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ pulled: true, text: "Pesan ini telah ditarik" }) }); const bx = document.getElementById("dm-box"); if (bx) bx.dataset.sig = ""; };
};
window.NORA_CHAT_ACT.hapusLobi2Step = (peerId, peerNama) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:330px;text-align:center;border-color:rgba(251,113,133,.45);">' +
    '<div style="display:flex;justify-content:center;margin-bottom:8px;">' + NORA_CHAT_IC.trash + '</div>' +
    '<div id="h2-ttl" style="font-weight:900;font-size:16.5px;color:#fff;">Hapus Obrolan? (Langkah 1/2)</div>' +
    '<div id="h2-dsc" style="font-size:13px;color:#cbd5e1;margin:8px 0 14px;">Apakah kamu yakin ingin menghapus percakapan dengan <b>' + peerNama + '</b>?</div>' +
    '<div style="display:flex;gap:8px;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;">Batal</button><button id="h2-go" style="flex:1.2;background:linear-gradient(135deg,#e11d48,#be123c);border:none;color:#fff;border-radius:12px;padding:10px;font-weight:900;cursor:pointer;">Lanjut Verifikasi ›</button></div></div>';
  let step = 1;
  document.getElementById("h2-go").onclick = async () => {
    if (step === 1) {
      step = 2;
      document.getElementById("h2-ttl").textContent = "Konfirmasi Akhir (Langkah 2/2)";
      document.getElementById("h2-dsc").innerHTML = "Seluruh riwayat pesan dengan <b>" + peerNama + "</b> akan dihapus secara permanen. Tekuk tombol di bawah untuk mengonfirmasi.";
      document.getElementById("h2-go").textContent = "Konfirmasi Hapus";
      return;
    }
    const pairId = [u.id, peerId].sort().join("_");
    await Promise.all([fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peerId + ".json", { method: "DELETE" }), fetch(FB_CHAT + "/dm_chats/" + pairId + ".json", { method: "DELETE" })]).catch(() => {});
    ov.remove();
    localStorage.removeItem("nora_chat_cache_" + u.id);
    if (window.NORA_CHAT_MOD) NORA_CHAT_MOD.muatList(u);
    if (window.NORA_PROFILE_MOD?._toastIkuti) NORA_PROFILE_MOD._toastIkuti("✓ Obrolan dengan " + peerNama + " dihapus");
  };
};
