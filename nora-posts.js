const FB_POST = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
window.NORA_POSTS_MOD = {
  _getDrafts: (uid) => { try { return JSON.parse(localStorage.getItem("nora_drafts_" + uid) || "[]"); } catch (e) { return []; } },
  _saveDrafts: (uid, arr) => { try { localStorage.setItem("nora_drafts_" + uid, JSON.stringify(arr)); } catch (e) {} },
  _kompresFoto: (file) => new Promise((res) => {
    const rd = new FileReader();
    rd.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const max = 720, sc = Math.min(1, max / Math.max(img.width, img.height));
        const cv = document.createElement("canvas");
        cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        res(cv.toDataURL("image/jpeg", 0.72));
      };
      img.src = ev.target.result;
    };
    rd.readAsDataURL(file);
  }),
  bukaComposer: (editObj, draftIdx) => {
    const u = NORA_APP.getUser(); if (!u) return;
    let imgData = (editObj && editObj.img) || "", priv = (editObj && editObj.privacy) || "publik";
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div class="card" style="width:100%;max-width:365px;border-color:rgba(244,114,182,.45);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:900;font-size:16.5px;">' + (editObj && editObj.id ? "✏️ Edit Postingan" : "${NORA_SVG_IC.spark} Buat Postingan") + '</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div>' +
      '<textarea id="np-text" rows="3" maxlength="280" placeholder="Tulis sesuatu untuk dibagikan..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:14.5px;outline:none;resize:none;">' + ((editObj && editObj.text) || "") + '</textarea>' +
      '<div id="np-prev-wrap" style="margin-top:8px;' + (imgData ? "" : "display:none;") + 'position:relative;"><img id="np-prev-img" src="' + imgData + '" style="width:100%;max-height:185px;object-fit:cover;border-radius:12px;"><button id="np-del-img" style="position:absolute;top:6px;right:6px;background:rgba(0,0,0,.65);border:none;color:#fff;border-radius:99px;padding:3px 9px;font-size:11px;font-weight:800;">✕ Hapus</button></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px;">' +
        '<label style="display:inline-flex;align-items:center;gap:5px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.38);color:#7dd3fc;border-radius:99px;padding:6px 12px;font-size:12px;font-weight:800;cursor:pointer;">' + NORA_SVG_IC.photo + ' Foto<input id="np-file" type="file" accept="image/*" style="display:none;"></label>' +
        '<input type="hidden" id="np-priv" value="' + priv + '">' +
        '<div id="np-priv-pills" style="display:flex;gap:5px;">' +
          '<button type="button" data-v="publik" style="display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:5px 9px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid rgba(52,211,153,.45);background:' + (priv === "publik" ? "rgba(52,211,153,.22)" : "rgba(255,255,255,.05)") + ';color:#fff;">' + NORA_SVG_IC.globe + ' Publik</button>' +
          '<button type="button" data-v="teman" style="display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:5px 9px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid rgba(56,189,248,.45);background:' + (priv === "teman" ? "rgba(56,189,248,.22)" : "rgba(255,255,255,.05)") + ';color:#fff;">' + NORA_SVG_IC.friends + ' Teman</button>' +
          '<button type="button" data-v="pribadi" style="display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:5px 9px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid rgba(251,191,36,.45);background:' + (priv === "pribadi" ? "rgba(251,191,36,.22)" : "rgba(255,255,255,.05)") + ';color:#fff;">' + NORA_SVG_IC.lock + ' Pribadi</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-top:13px;">' +
        '<button id="np-draft-btn" style="flex:1;background:rgba(255,255,255,.09);border:1px solid rgba(167,139,250,.35);color:#e9d5ff;border-radius:12px;padding:10px;font-weight:900;font-size:13px;cursor:pointer;">' + NORA_SVG_IC.draft + ' Draft</button>' +
        '<button id="np-pub-btn" class="btn-soft" style="flex:1.4;border-radius:12px;padding:10px;font-size:13.5px;">' + NORA_SVG_IC.send + ' Posting</button>' +
      '</div></div>';
    document.querySelectorAll("#np-priv-pills button").forEach(b => {
      b.onclick = () => {
        document.getElementById("np-priv").value = b.dataset.v;
        document.querySelectorAll("#np-priv-pills button").forEach(x => { x.style.background = x === b ? "rgba(139,92,246,.32)" : "rgba(255,255,255,.05)"; x.style.borderColor = x === b ? "#f472b6" : "rgba(255,255,255,.15)"; });
      };
    });
    document.getElementById("np-file").onchange = async (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; imgData = await NORA_POSTS_MOD._kompresFoto(f); document.getElementById("np-prev-img").src = imgData; document.getElementById("np-prev-wrap").style.display = "block"; };
    document.getElementById("np-del-img").onclick = () => { imgData = ""; document.getElementById("np-prev-wrap").style.display = "none"; };
    document.getElementById("np-draft-btn").onclick = () => { const txt = document.getElementById("np-text").value.trim(), pr = document.getElementById("np-priv").value; if (!txt && !imgData) return; const dr = NORA_POSTS_MOD._getDrafts(u.id); const itm = { text: txt, img: imgData, privacy: pr, ts: Date.now() }; if (typeof draftIdx === "number") dr[draftIdx] = itm; else dr.unshift(itm); NORA_POSTS_MOD._saveDrafts(u.id, dr.slice(0, 15)); ov.remove(); NORA_APP.noraAlert("Tersimpan di Draft", "Postingan masuk ke Folder Draft di bawah Profil.", "📁"); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); };
    document.getElementById("np-pub-btn").onclick = async () => { const txt = document.getElementById("np-text").value.trim(), pr = document.getElementById("np-priv").value; if (!txt && !imgData) return NORA_APP.noraAlert("Kosong", "Tulis teks atau pilih foto terlebih dahulu.", "⚠️"); const pid = (editObj && editObj.id) || ("p_" + Date.now()); const payload = { id: pid, uid: u.id, nama: u.nama, grad: u.grad, gender: u.gender || "", umur: u.umur || "", text: txt, img: imgData, privacy: pr, likes: (editObj && editObj.likes) || {}, comments: (editObj && editObj.comments) || {}, ts: (editObj && editObj.ts) || Date.now() }; await fetch(FB_POST + "/posts/" + pid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }); if (typeof draftIdx === "number") { const dr = NORA_POSTS_MOD._getDrafts(u.id); dr.splice(draftIdx, 1); NORA_POSTS_MOD._saveDrafts(u.id, dr); } ov.remove(); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u); };
  }
};
window.NORA_POSTS_MOD._renderCard = (pt, u) => {
  const mine = pt.uid === u.id, isW = pt.gender === "Wanita";
  const likesObj = pt.likes || {}, lCnt = Object.keys(likesObj).length, liked = !!likesObj[u.id];
  const cmtsObj = pt.comments || {}, cCnt = Object.keys(cmtsObj).length;
  const pMap = { publik: NORA_SVG_IC.globe + " Publik", teman: NORA_SVG_IC.friends + " Teman", pribadi: NORA_SVG_IC.lock + " Pribadi" };
  const pTag = '<span style="font-size:10.5px;color:#a59ec2;background:rgba(255,255,255,.06);padding:2px 7px;border-radius:99px;">' + (pMap[pt.privacy || "publik"] || "🌍 Publik") + '</span>';
  const jam = new Date(pt.ts || Date.now()).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  const gBadge = pt.gender ? '<span style="font-size:11px;font-weight:800;padding:1px 6px;border-radius:99px;background:' + (isW ? "rgba(244,114,182,.18)" : "rgba(56,189,248,.16)") + ';color:' + (isW ? "#f472b6" : "#38bdf8") + ';">' + (isW ? "♀" : "♂") + ' ' + (pt.umur || "") + '</span>' : "";
  return '<div class="card" style="padding:13px;margin-bottom:10px;">' +
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">' +
      '<div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + pt.uid + '\')" style="cursor:pointer;width:42px;height:42px;border-radius:50%;background:' + (pt.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff;flex-shrink:0;">' + (pt.nama || "W")[0] + '</div>' +
      '<div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span style="font-weight:900;font-size:15px;color:#f4f1fa;">' + pt.nama + '</span>' + gBadge + pTag + '</div><div style="font-size:11.5px;color:#8e87ad;">' + jam + '</div></div>' +
      (mine ? '<button onclick="NORA_POSTS_MOD.menuPost(\'' + pt.id + '\')" style="background:rgba(255,255,255,.07);border:none;color:#cbd5e1;width:30px;height:30px;border-radius:10px;font-weight:900;cursor:pointer;">⋯</button>' : '') +
    '</div>' +
    (pt.text ? '<div style="font-size:14.5px;color:#f4f1fa;line-height:1.45;margin-bottom:' + (pt.img ? "9px" : "4px") + ';white-space:pre-line;">' + pt.text + '</div>' : '') +
    (pt.img ? '<img src="' + pt.img + '" style="width:100%;max-height:290px;object-fit:cover;border-radius:14px;margin-bottom:6px;">' : '') +
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding-top:8px;margin-top:6px;border-top:1px solid rgba(167,139,250,.12);text-align:center;">' +
      '<button id="np-like-' + pt.id + '" data-liked="' + (liked ? "1" : "0") + '" data-cnt="' + lCnt + '" onclick="NORA_POSTS_MOD.toggleLike(\'' + pt.id + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:' + (liked ? "#f472b6" : "#a59ec2") + ';font-size:12.5px;font-weight:800;cursor:pointer;transition:transform .14s ease;">' + (liked ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff) + ' <span class="np-lcnt">' + lCnt + '</span></button>' +
      '<button onclick="NORA_POSTS_MOD.bukaKomentar(\'' + pt.id + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#cbd5e1;font-size:12.5px;font-weight:800;cursor:pointer;">' + NORA_SVG_IC.cmt + ' ' + cCnt + '</button>' +
      '<button onclick="NORA_POSTS_MOD.kirimGiftPost(\'' + pt.uid + '\',\'' + (pt.nama || "").replace(/'/g, "") + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#fde68a;font-size:12.5px;font-weight:800;cursor:pointer;">' + NORA_SVG_IC.gift + ' Gift</button>' +
      '<button onclick="NORA_POSTS_MOD.bagikanPost(\'' + (pt.nama || "").replace(/'/g, "") + '\',\'' + (pt.text || "Foto di Nora").replace(/'/g, "").slice(0, 60) + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#7dd3fc;font-size:12.5px;font-weight:800;cursor:pointer;">' + NORA_SVG_IC.share + ' Bagikan</button>' +
    '</div></div>';
};
window._noraPostLikeBusy = window._noraPostLikeBusy || {};
window.NORA_POSTS_MOD.toggleLike = async (pid) => {
  const u = NORA_APP.getUser(); if (!u || !pid) return;
  if (window._noraPostLikeBusy[pid]) return;
  window._noraPostLikeBusy[pid] = true;
  const btns = document.querySelectorAll('#np-like-' + pid);
  const first = btns[0];
  const wasLiked = first ? first.dataset.liked === "1" : false;
  const nextLiked = !wasLiked;
  const nextCnt = Math.max(0, (first ? Number(first.dataset.cnt || 0) : 0) + (nextLiked ? 1 : -1));
  btns.forEach(b => {
    b.dataset.liked = nextLiked ? "1" : "0";
    b.dataset.cnt = String(nextCnt);
    b.style.color = nextLiked ? "#f472b6" : "#a59ec2";
    b.style.transform = "scale(1.22)";
    setTimeout(() => { b.style.transform = ""; }, 150);
    b.innerHTML = (nextLiked ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff) + ' <span class="np-lcnt">' + nextCnt + '</span>';
  });
  try {
    await fetch(FB_POST + "/posts/" + pid + "/likes/" + u.id + ".json", wasLiked ? { method: "DELETE" } : { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" });
  } catch (e) {}
  setTimeout(() => { window._noraPostLikeBusy[pid] = false; }, 350);
};
window.NORA_POSTS_MOD.bagikanPost = (nama, teks) => {
  const str = "✨ Postingan " + nama + " di Nora: \"" + teks + "\" — " + location.origin + location.pathname;
  try { navigator.clipboard.writeText(str); } catch (e) {}
  NORA_APP.noraAlert("Tautan Postingan Disalin", "Cuplikan postingan berhasil disalin untuk dibagikan!", "↗️");
};
window.NORA_POSTS_MOD.bukaKomentar = async (pid) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:360px;max-height:76vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:900;font-size:16px;">💬 Komentar</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div><div id="cmt-box" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">Memuat...</div><div style="display:flex;gap:6px;"><input id="cmt-inp" placeholder="Tulis komentar..." style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:99px;padding:9px 14px;color:#fff;font-size:13.5px;outline:none;"><button id="cmt-snd" class="btn-soft" style="padding:0 15px;font-size:13px;">Kirim</button></div></div>';
  const muat = async () => {
    const r = await fetch(FB_POST + "/posts/" + pid + "/comments.json?t=" + Date.now(), { cache: "no-store" });
    const arr = Object.values((await r.json()) || {}).sort((a, b) => (a.ts || 0) - (b.ts || 0));
    document.getElementById("cmt-box").innerHTML = arr.length ? arr.map(c => '<div style="background:#181526;padding:8px 11px;border-radius:12px;"><div style="font-weight:900;font-size:12.5px;color:#f9a8d4;">' + c.nama + '</div><div style="font-size:13.5px;color:#f4f1fa;margin-top:2px;">' + c.text + '</div></div>').join("") : '<div style="text-align:center;padding:18px;color:#8e87ad;font-size:13px;">Belum ada komentar. Jadilah yang pertama!</div>';
  };
  await muat();
  document.getElementById("cmt-snd").onclick = async () => {
    const txt = document.getElementById("cmt-inp").value.trim(); if (!txt) return;
    document.getElementById("cmt-inp").value = "";
    const cid = "c_" + Date.now();
    await fetch(FB_POST + "/posts/" + pid + "/comments/" + cid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: cid, uid: u.id, nama: u.nama, text: txt, ts: Date.now() }) });
    await muat();
    if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u);
    if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u);
  };
};
window.NORA_POSTS_MOD.kirimGiftPost = (tid, tnama) => {
  const u = NORA_APP.getUser(); if (!u) return;
  if (tid === u.id) return NORA_APP.noraAlert("Postingan Sendiri", "Warga lain dapat mengirim gift pada postinganmu!", "🎁");
  const gifts = (window.NORA_CATALOG?.GIFTS || []).slice(0, 6);
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:355px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:900;font-size:16px;">🎁 Kirim Gift ke ' + tnama + '</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">' +
    gifts.map(g => '<div onclick="NORA_POSTS_MOD._eksekusiGift(\'' + tid + '\',\'' + tnama + '\',\'' + g.id + '\')" style="background:#181526;border:1px solid rgba(167,139,250,.28);border-radius:14px;padding:10px 6px;text-align:center;cursor:pointer;"><div style="font-size:26px;">' + g.ikon + '</div><div style="font-size:12px;font-weight:900;margin-top:3px;">' + g.nama + '</div><div style="font-size:11px;color:#7dd3fc;font-weight:800;">💎 ' + Number(g.dm).toLocaleString("id-ID") + '</div></div>').join("") + '</div></div>';
};
window.NORA_POSTS_MOD._eksekusiGift = async (tid, tnama, gid) => {
  const u = NORA_APP.getUser(), g = (window.NORA_CATALOG?.GIFTS || []).find(x => x.id === gid);
  if (!u || !g) return;
  if (Number(u.dm || 0) < Number(g.dm)) return NORA_APP.noraAlert("Diamond Kurang", "Saldo diamond tidak cukup untuk " + g.nama + ".", "💎");
  u.dm = Number(u.dm || 0) - Number(g.dm);
  await NORA_APP.simpanUser(u);
  try {
    const r = await fetch(FB_POST + "/users/" + tid + ".json?t=" + Date.now(), { cache: "no-store" });
    const tu = await r.json();
    if (tu && tu.id) { tu.dm = Number(tu.dm || 0) + Number(g.dm); await fetch(FB_POST + "/users/" + tid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(tu) }); }
  } catch (e) {}
  document.getElementById("nora-modal")?.remove();
  NORA_APP.noraAlert("Gift Terkirim!", "Kamu mengirim " + g.ikon + " <b>" + g.nama + "</b> ke <b>" + tnama + "</b>!", "🎉");
};
window.NORA_POSTS_MOD.menuPost = async (pid) => {
  const u = NORA_APP.getUser(); if (!u) return;
  const r = await fetch(FB_POST + "/posts/" + pid + ".json?t=" + Date.now(), { cache: "no-store" });
  const pt = await r.json(); if (!pt) return;
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:320px;display:flex;flex-direction:column;gap:8px;"><div style="font-weight:900;font-size:15.5px;text-align:center;">Kelola Postingan</div><button id="mp-edit" style="background:rgba(139,92,246,.22);border:1px solid #a78bfa;color:#e9d5ff;border-radius:12px;padding:10px;font-weight:900;">✏️ Edit & Atur Privasi</button><button id="mp-draft" style="background:rgba(56,189,248,.16);border:1px solid #38bdf8;color:#7dd3fc;border-radius:12px;padding:10px;font-weight:900;">📁 Pindahkan ke Draft</button><button id="mp-del" style="background:rgba(239,68,68,.18);border:1px solid #ef4444;color:#fca5a5;border-radius:12px;padding:10px;font-weight:900;">🗑️ Hapus Permanen</button><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:rgba(255,255,255,.07);border:none;color:#a59ec2;border-radius:12px;padding:9px;font-weight:800;">Batal</button></div>';
  document.getElementById("mp-edit").onclick = () => { ov.remove(); NORA_POSTS_MOD.bukaComposer(pt); };
  document.getElementById("mp-draft").onclick = async () => { const dr = NORA_POSTS_MOD._getDrafts(u.id); dr.unshift({ text: pt.text || "", img: pt.img || "", privacy: pt.privacy || "publik", ts: Date.now() }); NORA_POSTS_MOD._saveDrafts(u.id, dr); await fetch(FB_POST + "/posts/" + pid + ".json", { method: "DELETE" }); ov.remove(); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u); };
  document.getElementById("mp-del").onclick = async () => { await fetch(FB_POST + "/posts/" + pid + ".json", { method: "DELETE" }); ov.remove(); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u); };
};
window.NORA_POSTS_MOD.renderProfilSlot = async (u) => {
  const slot = document.getElementById("prof-my-posts"); if (!slot) return;
  const dr = NORA_POSTS_MOD._getDrafts(u.id);
  slot.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:15.5px;color:#f4f1fa;">' + NORA_SVG_IC.spark + ' Postingan Saya</span><div style="display:flex;gap:6px;">' + (dr.length ? '<button onclick="NORA_POSTS_MOD.bukaFolderDraft()" style="background:rgba(244,114,182,.18);border:1px solid #f472b6;color:#f9a8d4;border-radius:99px;padding:7px 11px;font-size:12px;font-weight:900;">' + NORA_SVG_IC.draft + ' Draft (' + dr.length + ')</button>' : '') + '<button onclick="NORA_POSTS_MOD.bukaComposer()" class="btn-soft" style="padding:7px 13px!important;font-size:12px!important;">+ Buat Postingan</button></div></div><div id="prof-posts-list">' + (localStorage.getItem("nora_my_posts_cache_" + u.id) || '<div style="text-align:center;padding:14px;color:#a59ec2;font-size:13px;">Memuat postingan...</div>') + '</div>';
  try {
    const r = await fetch(FB_POST + "/posts.json?t=" + Date.now(), { cache: "no-store" });
    const mine = Object.values((await r.json()) || {}).filter(x => x && x.uid === u.id).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    const el = document.getElementById("prof-posts-list");
    const htm = mine.length ? mine.map(pt => NORA_POSTS_MOD._renderCard(pt, u)).join("") : '<div style="text-align:center;padding:22px;color:#8e87ad;font-size:13px;background:rgba(255,255,255,.03);border-radius:14px;border:1px dashed rgba(167,139,250,.2);">Belum ada postingan. Tekan <b>+ Buat Postingan</b> untuk memulai!</div>'; if (el) el.innerHTML = htm; try { localStorage.setItem("nora_my_posts_cache_" + u.id, htm); } catch (e) {}
  } catch (e) {}
};
window.NORA_POSTS_MOD.bukaFolderDraft = () => {
  const u = NORA_APP.getUser(); if (!u) return;
  const dr = NORA_POSTS_MOD._getDrafts(u.id);
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:355px;max-height:75vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:16px;">' + NORA_SVG_IC.draft + ' Draft (' + dr.length + ')</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div><div style="overflow-y:auto;display:flex;flex-direction:column;gap:8px;">' + (dr.length ? dr.map((d, i) => '<div style="background:#181526;border:1px solid #322b4d;border-radius:12px;padding:10px;display:flex;align-items:center;gap:10px;"><div style="flex:1;min-width:0;"><div style="font-size:13.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (d.text || "[Foto]") + '</div><div style="font-size:11px;color:#8e87ad;">' + new Date(d.ts).toLocaleDateString("id-ID") + '</div></div><button onclick="document.getElementById(\'nora-modal\').remove();NORA_POSTS_MOD.bukaComposer(NORA_POSTS_MOD._getDrafts(NORA_APP.getUser().id)[' + i + '],' + i + ')" class="btn-soft" style="padding:6px 12px!important;font-size:12px!important;">Lanjut</button></div>').join("") : '<div style="text-align:center;padding:18px;color:#a59ec2;">Draft kosong.</div>') + '</div></div>';
};
window.NORA_POSTS_MOD.renderFeed = async (u) => {
  const mainEl = document.getElementById("nora-main"); if (!mainEl) return;
  mainEl.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding:2px 4px;"><div style="font-weight:900;font-size:19px;color:#f4f1fa;">Postingan</div><button onclick="NORA_POSTS_MOD.bukaComposer()" class="btn-soft" style="padding:7px 14px!important;font-size:12.5px!important;">+ Posting</button></div><div id="np-feed-list"><div style="text-align:center;padding:24px;color:#a59ec2;">Memuat postingan...</div></div>';
  try {
    const [rp, rs] = await Promise.all([fetch(FB_POST + "/posts.json?t=" + Date.now(), { cache: "no-store" }), fetch(FB_POST + "/social/" + u.id + ".json?t=" + Date.now(), { cache: "no-store" })]);
    const all = Object.values((await rp.json()) || {}).filter(x => x && x.id);
    const soc = (await rs.json()) || {}, flw = soc.following || {}, ers = soc.followers || {};
    const myGen = (u.gender || "").toLowerCase();
    const list = all.filter(pt => {
      if (window._noraIsVipHidden && window._noraIsVipHidden(pt.uid)) return false; if (pt.uid === u.id) return true;
      const pr = pt.privacy || "publik";
      if (pr === "pribadi") return false;
      if (pr === "teman") return !!(flw[pt.uid] && ers[pt.uid]);
      return !myGen || !(pt.gender || "").toLowerCase() || (pt.gender || "").toLowerCase() !== myGen;
    }).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    const el = document.getElementById("np-feed-list");
    if (el) el.innerHTML = list.length ? list.map(pt => NORA_POSTS_MOD._renderCard(pt, u)).join("") : '<div class="card" style="text-align:center;padding:28px 16px;color:#a59ec2;">Belum ada postingan terbaru. Yuk buat postingan pertamamu! ✨</div>';
  } catch (e) {}
};
