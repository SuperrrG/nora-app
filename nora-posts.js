window.NORA_POSTS_MOD._renderCard = (pt, u) => {
  const mine = pt.uid === u.id, isW = pt.gender === "Wanita";
  const likesObj = pt.likes || {}, lCnt = Object.keys(likesObj).length, liked = !!likesObj[u.id];
  const jam = new Date(pt.ts || Date.now()).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  const gBadge = pt.gender ? '<span style="font-size:11px;font-weight:800;padding:1px 6px;border-radius:99px;background:' + (isW ? "rgba(244,114,182,.18)" : "rgba(56,189,248,.16)") + ';color:' + (isW ? "#f472b6" : "#38bdf8") + ';">' + (isW ? "♀" : "♂") + ' ' + (pt.umur || "") + '</span>' : "";
  return '<div class="card" style="padding:13px;margin-bottom:10px;">' +
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">' +
      '<div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + pt.uid + '\')" style="cursor:pointer;width:42px;height:42px;border-radius:50%;background:' + (pt.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff;flex-shrink:0;">' + (pt.nama || "W")[0] + '</div>' +
      '<div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:6px;"><span style="font-weight:900;font-size:15px;color:#f4f1fa;">' + pt.nama + '</span>' + gBadge + '</div><div style="font-size:11.5px;color:#8e87ad;">' + jam + '</div></div>' +
      (mine ? '<button onclick="NORA_POSTS_MOD.menuPost(\'' + pt.id + '\')" style="background:rgba(255,255,255,.07);border:none;color:#cbd5e1;width:30px;height:30px;border-radius:10px;font-weight:900;cursor:pointer;">⋯</button>' : '') +
    '</div>' +
    (pt.text ? '<div style="font-size:14.5px;color:#f4f1fa;line-height:1.45;margin-bottom:' + (pt.img ? "9px" : "4px") + ';white-space:pre-line;">' + pt.text + '</div>' : '') +
    (pt.img ? '<img src="' + pt.img + '" style="width:100%;max-height:290px;object-fit:cover;border-radius:14px;margin-bottom:6px;">' : '') +
    '<div style="display:flex;align-items:center;gap:14px;padding-top:8px;margin-top:6px;border-top:1px solid rgba(167,139,250,.12);">' +
      '<button onclick="NORA_POSTS_MOD.toggleLike(\'' + pt.id + '\',' + (liked ? "true" : "false") + ')" style="background:none;border:none;color:' + (liked ? "#f472b6" : "#a59ec2") + ';font-size:13px;font-weight:800;cursor:pointer;">' + (liked ? "❤️" : "🤍") + ' ' + lCnt + ' Suka</button>' +
      (!mine ? '<button onclick="NORA_APP.bukaRuangChat(NORA_APP.getUser(),{id:\'' + pt.uid + '\',nama:\'' + (pt.nama || "").replace(/'/g, "") + '\',grad:\'' + (pt.grad || "#8b5cf6") + '\'})" style="background:none;border:none;color:#7dd3fc;font-size:13px;font-weight:800;cursor:pointer;">💬 Sapa</button>' : '') +
    '</div></div>';
};
window.NORA_POSTS_MOD.toggleLike = async (pid, isLiked) => {
  const u = NORA_APP.getUser(); if (!u) return;
  await fetch(FB_POST + "/posts/" + pid + "/likes/" + u.id + ".json", isLiked ? { method: "DELETE" } : { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" });
  if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u);
  if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u);
};
window.NORA_POSTS_MOD.menuPost = async (pid) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const r = await fetch(FB_POST + "/posts/" + pid + ".json?t=" + Date.now(), { cache: "no-store" });
  const pt = await r.json(); if (!pt) return;
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:310px;display:flex;flex-direction:column;gap:8px;">' +
    '<div style="font-weight:900;font-size:15.5px;text-align:center;margin-bottom:4px;">Kelola Postingan</div>' +
    '<button id="mp-edit" style="background:rgba(139,92,246,.22);border:1px solid #a78bfa;color:#e9d5ff;border-radius:12px;padding:11px;font-weight:900;cursor:pointer;">✏️ Edit Postingan</button>' +
    '<button id="mp-draft" style="background:rgba(56,189,248,.16);border:1px solid #38bdf8;color:#7dd3fc;border-radius:12px;padding:11px;font-weight:900;cursor:pointer;">📁 Pindahkan ke Draft</button>' +
    '<button id="mp-del" style="background:rgba(239,68,68,.18);border:1px solid #ef4444;color:#fca5a5;border-radius:12px;padding:11px;font-weight:900;cursor:pointer;">🗑️ Hapus Permanen</button>' +
    '<button onclick="document.getElementById(\'nora-modal\').remove()" style="background:rgba(255,255,255,.07);border:none;color:#a59ec2;border-radius:12px;padding:9px;font-weight:800;">Batal</button></div>';
  document.getElementById("mp-edit").onclick = () => { ov.remove(); NORA_POSTS_MOD.bukaComposer(pt); };
  document.getElementById("mp-draft").onclick = async () => {
    const dr = NORA_POSTS_MOD._getDrafts(u.id); dr.unshift({ text: pt.text || "", img: pt.img || "", ts: Date.now() });
    NORA_POSTS_MOD._saveDrafts(u.id, dr);
    await fetch(FB_POST + "/posts/" + pid + ".json", { method: "DELETE" });
    ov.remove(); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u);
  };
  document.getElementById("mp-del").onclick = async () => {
    await fetch(FB_POST + "/posts/" + pid + ".json", { method: "DELETE" });
    ov.remove(); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u);
  };
};
window.NORA_POSTS_MOD.renderProfilSlot = async (u) => {
  const slot = document.getElementById("prof-my-posts"); if (!slot) return;
  const drafts = NORA_POSTS_MOD._getDrafts(u.id);
  slot.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:15.5px;color:#f4f1fa;">📝 Postingan Saya</span><button onclick="NORA_POSTS_MOD.bukaComposer()" class="btn-soft" style="padding:7px 14px!important;font-size:12.5px!important;">+ Buat Postingan</button></div>' +
    (drafts.length ? '<div onclick="NORA_POSTS_MOD.bukaFolderDraft()" class="card" style="padding:11px 14px;margin-bottom:10px;background:linear-gradient(90deg,rgba(139,92,246,.18),rgba(236,72,153,.14));border-color:rgba(244,114,182,.4);display:flex;justify-content:space-between;align-items:center;cursor:pointer;"><div><div style="font-weight:900;font-size:13.5px;color:#f9a8d4;">📁 Folder Draft (' + drafts.length + ')</div><div style="font-size:11.5px;color:#cbd5e1;">Ketuk untuk melanjutkan atau memposting draft</div></div><span style="font-weight:900;color:#f472b6;">Buka ›</span></div>' : '') +
    '<div id="prof-posts-list"><div style="text-align:center;padding:14px;color:#a59ec2;font-size:13px;">Memuat postingan...</div></div>';
  try {
    const r = await fetch(FB_POST + "/posts.json?t=" + Date.now(), { cache: "no-store" });
    const mine = Object.values((await r.json()) || {}).filter(x => x && x.uid === u.id).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    const listEl = document.getElementById("prof-posts-list");
    if (listEl) listEl.innerHTML = mine.length ? mine.map(pt => NORA_POSTS_MOD._renderCard(pt, u)).join("") : '<div style="text-align:center;padding:22px;color:#8e87ad;font-size:13px;background:rgba(255,255,255,.03);border-radius:14px;border:1px dashed rgba(167,139,250,.2);">Belum ada postingan. Yuk bagikan momen pertamamu!</div>';
  } catch (e) {}
};
window.NORA_POSTS_MOD.bukaFolderDraft = () => {
  const u = NORA_APP.getUser(); if (!u) return;
  const dr = NORA_POSTS_MOD._getDrafts(u.id);
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:355px;max-height:75vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:16px;">📁 Draft Postingan (' + dr.length + ')</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div><div style="overflow-y:auto;display:flex;flex-direction:column;gap:8px;">' +
    (dr.length ? dr.map((d, i) => '<div style="background:#181526;border:1px solid #322b4d;border-radius:12px;padding:10px;display:flex;align-items:center;gap:10px;"><div style="flex:1;min-width:0;"><div style="font-size:13.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (d.text || "[Foto Tanpa Teks]") + '</div><div style="font-size:11px;color:#8e87ad;">' + new Date(d.ts).toLocaleDateString("id-ID") + '</div></div><button onclick="document.getElementById(\'nora-modal\').remove();NORA_POSTS_MOD.bukaComposer(NORA_POSTS_MOD._getDrafts(NORA_APP.getUser().id)[' + i + '],' + i + ')" class="btn-soft" style="padding:6px 12px!important;font-size:12px!important;">Edit</button></div>').join("") : '<div style="text-align:center;padding:18px;color:#a59ec2;">Folder draft kosong.</div>') +
  '</div></div>';
};
window.NORA_POSTS_MOD.renderFeed = async (u) => {
  const mainEl = document.getElementById("nora-main"); if (!mainEl) return;
  mainEl.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding:2px 4px;"><div style="font-weight:900;font-size:19px;color:#f4f1fa;">Postingan</div><button onclick="NORA_POSTS_MOD.bukaComposer()" class="btn-soft" style="padding:7px 14px!important;font-size:12.5px!important;">+ Posting</button></div><div id="np-feed-list"><div style="text-align:center;padding:24px;color:#a59ec2;">Memuat cerita warga...</div></div>';
  try {
    const r = await fetch(FB_POST + "/posts.json?t=" + Date.now(), { cache: "no-store" });
    const all = Object.values((await r.json()) || {}).filter(x => x && x.id);
    const myGen = (u.gender || "").toLowerCase();
    const filtered = all.filter(pt => pt.uid === u.id || !myGen || !(pt.gender || "").toLowerCase() || (pt.gender || "").toLowerCase() !== myGen).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    const listEl = document.getElementById("np-feed-list");
    if (listEl) listEl.innerHTML = filtered.length ? filtered.map(pt => NORA_POSTS_MOD._renderCard(pt, u)).join("") : '<div class="card" style="text-align:center;padding:28px 16px;color:#a59ec2;">Belum ada postingan terbaru. Jadilah yang pertama memposting! ✨</div>';
  } catch (e) {}
};
