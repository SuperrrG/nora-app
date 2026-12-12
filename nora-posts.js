const FB_POST = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
window.NORA_POSTS_MOD = {
  _fmtNum: (n) => {
    const num = Number(n || 0);
    if (num >= 1000000) return (num / 1000000).toFixed(num % 1000000 === 0 ? 0 : 1).replace(".", ",") + "jt";
    if (num >= 1000) return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1).replace(".", ",") + "rb";
    return String(num);
  },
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
  const cmtsObj = pt.comments || {}; let cCnt = Object.keys(cmtsObj).length; Object.values(cmtsObj).forEach(c => { if (c && c.replies) cCnt += Object.keys(c.replies).length; });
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
    (pt.repostOf ? '<div style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;color:#6ee7b7;margin-bottom:6px;">' + NORA_IC.repost + ' Memposting ulang</div>' : '') +
    (pt.text ? '<div style="font-size:14.5px;color:#f4f1fa;line-height:1.45;margin-bottom:' + ((pt.img || pt.repostOf) ? "9px" : "4px") + ';white-space:pre-line;">' + pt.text + '</div>' : '') +
    (pt.repostOf ? '<div style="background:#13111f;border:1px solid rgba(167,139,250,.28);border-radius:14px;padding:10px;margin-bottom:6px;"><div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + (pt.repostOf.uid || "") + '\')" style="cursor:pointer;display:flex;align-items:center;gap:7px;margin-bottom:5px;"><div style="width:24px;height:24px;border-radius:50%;background:' + (pt.repostOf.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:11px;color:#fff;">' + (pt.repostOf.nama || "W")[0] + '</div><span style="font-weight:900;font-size:12.5px;color:#f4f1fa;">' + (pt.repostOf.nama || "Warga") + '</span></div>' + (pt.repostOf.text ? '<div style="font-size:13.5px;color:#cbd5e1;line-height:1.4;margin-bottom:' + (pt.repostOf.img ? "7px" : "0") + ';white-space:pre-line;">' + pt.repostOf.text + '</div>' : '') + (pt.repostOf.img ? '<img src="' + pt.repostOf.img + '" style="width:100%;max-height:220px;object-fit:cover;border-radius:10px;">' : '') + '</div>' : '') +
    (pt.img ? '<img src="' + pt.img + '" style="width:100%;max-height:290px;object-fit:cover;border-radius:14px;margin-bottom:6px;">' : '') +
    '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding-top:8px;margin-top:6px;border-top:1px solid rgba(167,139,250,.12);text-align:center;">' +
      '<div style="display:inline-flex;align-items:center;justify-content:center;gap:2px;"><button id="np-like-' + pt.id + '" data-liked="' + (liked ? "1" : "0") + '" data-cnt="' + lCnt + '" onclick="NORA_POSTS_MOD.toggleLike(\'' + pt.id + '\')" style="display:inline-flex;align-items:center;justify-content:center;background:none;border:none;color:' + (liked ? "#f472b6" : "#a59ec2") + ';padding:4px 3px;cursor:pointer;transition:transform .14s ease;">' + (liked ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff) + '</button><span id="np-lcnt-' + pt.id + '" onclick="event.stopPropagation();NORA_POSTS_MOD.bukaDaftarLike(\'' + pt.id + '\')" style="font-size:12.5px;font-weight:800;color:' + (liked ? "#f472b6" : "#a59ec2") + ';padding:4px 4px;cursor:pointer;">' + NORA_POSTS_MOD._fmtNum(lCnt) + '</span></div>' +
      '<button id="np-cmt-' + pt.id + '" onclick="NORA_POSTS_MOD.bukaKomentar(\'' + pt.id + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#cbd5e1;font-size:12.5px;font-weight:800;cursor:pointer;">' + NORA_SVG_IC.cmt + ' <span class="np-ccnt">' + NORA_POSTS_MOD._fmtNum(cCnt) + '</span></button>' +
      '<button onclick="NORA_POSTS_MOD.kirimGiftPost(\'' + pt.uid + '\',\'' + (pt.nama || "").replace(/'/g, "") + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none;border:none;color:#fde68a;font-size:12.5px;font-weight:800;cursor:pointer;">' + NORA_SVG_IC.gift + ' Gift</button>' +
      '<button id="np-bm-' + pt.id + '" data-cnt="' + Object.keys(pt.saves || {}).length + '" onclick="NORA_POSTS_MOD.toggleTandaiPost(\'' + pt.id + '\',' + (NORA_POSTS_MOD._getSaved(u.id).includes(pt.id) ? "true" : "false") + ')" style="display:inline-flex;align-items:center;justify-content:center;gap:4px;background:none;border:none;color:' + (NORA_POSTS_MOD._getSaved(u.id).includes(pt.id) ? "#fbbf24" : "#a59ec2") + ';font-size:12px;font-weight:800;cursor:pointer;">' + (NORA_POSTS_MOD._getSaved(u.id).includes(pt.id) ? NORA_IC.bookmarkOn : NORA_IC.bookmarkOff) + (Object.keys(pt.saves || {}).length > 0 ? ' <span>' + NORA_POSTS_MOD._fmtNum(Object.keys(pt.saves || {}).length) + '</span>' : '') + '</button>' +
    '<button onclick="NORA_POSTS_MOD.bagikanPost(\'' + (pt.nama || "").replace(/'/g, "") + '\',\'' + (pt.text || pt.repostOf?.text || "Foto di Nora").replace(/'/g, "").slice(0, 60) + '\',\'' + pt.id + '\')" style="display:inline-flex;align-items:center;justify-content:center;gap:4px;background:none;border:none;color:#7dd3fc;font-size:12px;font-weight:800;cursor:pointer;">' + NORA_IC.share + ' Bagikan</button>' +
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
    b.innerHTML = nextLiked ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff;
  });
  document.querySelectorAll("#np-lcnt-" + pid).forEach(el => { el.textContent = NORA_POSTS_MOD._fmtNum(nextCnt); el.style.color = nextLiked ? "#f472b6" : "#a59ec2"; });
  try {
    await fetch(FB_POST + "/posts/" + pid + "/likes/" + u.id + ".json", wasLiked ? { method: "DELETE" } : { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" });
  } catch (e) {}
  setTimeout(() => { window._noraPostLikeBusy[pid] = false; }, 350);
};
window.NORA_POSTS_MOD.bukaDaftarLike = async (pid) => {
  const u = NORA_APP.getUser(); if (!u || !pid) return;
  document.getElementById("nora-like-sheet-bg")?.remove();
  const bg = document.createElement("div"); bg.id = "nora-like-sheet-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9995;background:rgba(8,7,14,.62);display:flex;flex-direction:column;justify-content:flex-end;max-width:440px;margin:0 auto;opacity:0;transition:opacity .2s ease;";
  bg.innerHTML = '<div id="nora-like-sheet" style="width:100%;height:64vh;max-height:480px;background:#161422;border-top:1px solid rgba(244,114,182,.32);border-radius:22px 22px 0 0;display:flex;flex-direction:column;transform:translateY(100%);transition:transform .24s cubic-bezier(.22,1,.36,1);box-shadow:0 -12px 36px rgba(0,0,0,.6);">' +
    '<div style="padding:10px 16px 8px;border-bottom:1px solid rgba(167,139,250,.12);flex-shrink:0;"><div style="width:38px;height:4px;border-radius:99px;background:rgba(255,255,255,.22);margin:0 auto 8px;"></div><div style="display:flex;align-items:center;justify-content:space-between;"><span style="width:28px;"></span><span id="like-sheet-ttl" style="font-weight:900;font-size:14.5px;color:#f9a8d4;">❤️ Disukai Oleh</span><button id="like-sheet-cls" type="button" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;font-size:14px;cursor:pointer;">✕</button></div></div>' +
    '<div id="like-list-box" style="flex:1;min-height:0;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;"><div style="text-align:center;padding:24px;color:#8e87ad;font-size:13px;">Memuat daftar penyuka...</div></div></div>';
  document.body.appendChild(bg);
  const sh = document.getElementById("nora-like-sheet"); void bg.offsetWidth; bg.style.opacity = "1"; if (sh) sh.style.transform = "translateY(0)";
  const tutup = () => { bg.style.opacity = "0"; if (sh) sh.style.transform = "translateY(100%)"; setTimeout(() => bg.remove(), 220); };
  bg.onclick = (e) => { if (e.target === bg) tutup(); }; document.getElementById("like-sheet-cls").onclick = tutup;
  try {
    const [rl, ru] = await Promise.all([fetch(FB_POST + "/posts/" + pid + "/likes.json?t=" + Date.now(), { cache: "no-store" }), fetch(FB_POST + "/users.json?t=" + Date.now(), { cache: "no-store" })]);
    const lkMap = (await rl.json()) || {}, users = (await ru.json()) || {}, uids = Object.keys(lkMap).filter(k => lkMap[k]);
    const ttl = document.getElementById("like-sheet-ttl"); if (ttl) ttl.textContent = "❤️ Disukai (" + NORA_POSTS_MOD._fmtNum(uids.length) + ")";
    const box = document.getElementById("like-list-box"); if (!box) return;
    box.innerHTML = uids.length ? uids.map(uid => {
      const isSim = uid.startsWith("sim_"), w = users[uid] || { id: uid, nama: isSim ? "Warga Nora #" + uid.slice(4) : uid, grad: "linear-gradient(135deg,#8b5cf6,#ec4899)" };
      return '<div onclick="' + (!isSim ? 'document.getElementById(\'nora-like-sheet-bg\')?.remove();if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + uid + '\')' : '') + '" style="display:flex;align-items:center;gap:10px;padding:8px 10px;background:#1e1b2e;border:1px solid rgba(167,139,250,.12);border-radius:14px;cursor:' + (!isSim ? 'pointer' : 'default') + ';"><div style="width:36px;height:36px;border-radius:50%;background:' + (w.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;color:#fff;flex-shrink:0;">' + (w.nama || "W")[0] + '</div><div style="flex:1;min-width:0;"><div style="font-weight:900;font-size:13.5px;color:#f4f1fa;">' + (w.nama || "Warga Nora") + '</div><div style="font-size:11px;color:#f472b6;">❤️ Menyukai postingan ini</div></div></div>';
    }).join("") : '<div style="text-align:center;padding:30px;color:#8e87ad;font-size:13px;">Belum ada yang menyukai postingan ini.</div>';
  } catch (e) {}
};
window.NORA_POSTS_MOD._getSaved = (uid) => { try { return JSON.parse(localStorage.getItem("nora_saved_posts_" + uid) || "[]"); } catch (e) { return []; } };
window.NORA_POSTS_MOD.toggleTandaiPost = async (pid, hasServerSave) => {
  const u = NORA_APP.getUser(); if (!u || !pid) return;
  let arr = NORA_POSTS_MOD._getSaved(u.id);
  const was = arr.includes(pid) || !!hasServerSave;
  arr = was ? arr.filter(x => x !== pid) : [pid, ...arr];
  try { localStorage.setItem("nora_saved_posts_" + u.id, JSON.stringify(arr)); } catch (e) {}
  const nxt = !was;
  document.querySelectorAll("#np-bm-" + pid).forEach(b => {
    const cnt = Math.max(0, Number(b.dataset.cnt || 0) + (nxt ? 1 : -1));
    b.dataset.cnt = String(cnt);
    b.style.color = nxt ? "#fbbf24" : "#a59ec2";
    b.innerHTML = (nxt ? NORA_IC.bookmarkOn : NORA_IC.bookmarkOff) + (cnt > 0 ? " <span>" + NORA_POSTS_MOD._fmtNum(cnt) + "</span>" : "");
  });
  const icEl = document.getElementById("sh-bm-ic"), txEl = document.getElementById("sh-bm-tx");
  if (icEl) icEl.innerHTML = nxt ? NORA_IC.bookmarkOn : NORA_IC.bookmarkOff;
  if (txEl) txEl.textContent = nxt ? "Ditandai" : "Tandai";
  NORA_PROFILE_MOD?._toastIkuti?.(nxt ? "🔖 Postingan ditandai" : "Dihapus dari daftar ditandai");
  await fetch(FB_POST + "/posts/" + pid + "/saves/" + u.id + ".json", nxt ? { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" } : { method: "DELETE" }).catch(() => {});
  if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u);
};
window.NORA_POSTS_MOD.bukaDetailPost = async (pid) => {
  const u = NORA_APP.getUser(); if (!u || !pid) return;
  try {
    const r = await fetch(FB_POST + "/posts/" + pid + ".json?t=" + Date.now(), { cache: "no-store" });
    const pt = await r.json();
    if (!pt) return NORA_APP.noraAlert("Tidak Ditemukan", "Postingan ini sudah dihapus oleh pemiliknya.", "📌");
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div style="width:100%;max-width:385px;max-height:84vh;overflow-y:auto;"><div style="display:flex;justify-content:flex-end;margin-bottom:6px;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:rgba(22,20,34,.95);border:1px solid rgba(167,139,250,.35);color:#fff;border-radius:99px;padding:5px 12px;font-size:12.5px;font-weight:900;cursor:pointer;">✕ Tutup</button></div>' + NORA_POSTS_MOD._renderCard(pt, u) + '</div>';
  } catch (e) {}
};
window.NORA_POSTS_MOD.kirimShareKeChat = async (peerId, peerNama, pid, authorNama, teks, elAvatar) => {
  const u = NORA_APP.getUser(); if (!u || !peerId) return;
  if (elAvatar) {
    if (elAvatar.dataset.sent === "1") return;
    elAvatar.dataset.sent = "1";
    const ring = elAvatar.querySelector("div");
    if (ring) { ring.style.borderColor = "#34d399"; ring.innerHTML = "✓"; ring.style.background = "linear-gradient(135deg,#059669,#10b981)"; }
    const lbl = elAvatar.querySelector("span");
    if (lbl) { lbl.textContent = "Terkirim"; lbl.style.color = "#6ee7b7"; }
  }
  let postSnap = { pid: pid || "", nama: authorNama || "Warga", text: teks || "", img: "" };
  if (pid) {
    try {
      const rp = await fetch(FB_POST + "/posts/" + pid + ".json?t=" + Date.now(), { cache: "no-store" });
      const orig = await rp.json();
      if (orig) {
        const b = orig.repostOf || orig;
        postSnap = { pid: orig.id || pid, nama: orig.nama || authorNama, text: orig.text || b.text || "", img: orig.img || b.img || "" };
      }
    } catch (e) {}
  }
  const pairId = [u.id, peerId].sort().join("_"), mid = "sh_" + Date.now(), nowTs = Date.now();
  const pv = "📌 Postingan dari " + postSnap.nama + (postSnap.text ? ": " + postSnap.text.slice(0, 45) : "");
  const payload = { id: mid, from: u.id, text: pv, sharePost: postSnap, ts: nowTs };
  await Promise.all([
    fetch(FB_POST + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }),
    fetch(FB_POST + "/dm_inbox/" + u.id + "/" + peerId + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peerNama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }),
    window._noraBumpInbox ? window._noraBumpInbox(peerId, u.id, u.nama, pv, nowTs) : Promise.resolve()
  ]).catch(() => {});
  NORA_PROFILE_MOD?._toastIkuti?.("✈️ Postingan terkirim ke " + peerNama);
};
window.NORA_POSTS_MOD.repostPost = async (pid) => {
  const u = NORA_APP.getUser(); if (!u || !pid) return;
  document.getElementById("nora-share-sheet-bg")?.remove();
  try {
    const r = await fetch(FB_POST + "/posts/" + pid + ".json?t=" + Date.now(), { cache: "no-store" });
    const orig = await r.json(); if (!orig) return;
    const baseOrig = orig.repostOf || { id: orig.id, uid: orig.uid, nama: orig.nama, grad: orig.grad, text: orig.text || "", img: orig.img || "" };
    let priv = "publik";
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div class="card" style="width:100%;max-width:365px;border-color:rgba(52,211,153,.45);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="display:inline-flex;align-items:center;gap:6px;font-weight:900;font-size:16px;color:#6ee7b7;">' + NORA_IC.repost + ' Posting Ulang</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:none;border:none;color:#a59ec2;font-size:18px;cursor:pointer;">✕</button></div>' +
      '<textarea id="rp-cap" rows="2" maxlength="240" placeholder="Tambahkan pemikiran atau captionmu (opsional)..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:9px 11px;color:#fff;font-size:14px;outline:none;resize:none;margin-bottom:8px;"></textarea>' +
      '<div style="background:#141220;border:1px solid rgba(167,139,250,.28);border-radius:14px;padding:10px;margin-bottom:10px;">' +
        '<div style="display:flex;align-items:center;gap:7px;margin-bottom:5px;"><div style="width:24px;height:24px;border-radius:50%;background:' + (baseOrig.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:11px;color:#fff;">' + (baseOrig.nama || "W")[0] + '</div><span style="font-weight:900;font-size:12.5px;color:#f4f1fa;">' + (baseOrig.nama || "Warga") + '</span></div>' +
        (baseOrig.text ? '<div style="font-size:13px;color:#cbd5e1;line-height:1.4;margin-bottom:' + (baseOrig.img ? "6px" : "0") + ';">' + baseOrig.text + '</div>' : '') +
        (baseOrig.img ? '<img src="' + baseOrig.img + '" style="width:100%;max-height:140px;object-fit:cover;border-radius:10px;">' : '') +
      '</div>' +
      '<div id="rp-priv-pills" style="display:flex;gap:6px;margin-bottom:12px;">' +
        '<button type="button" data-v="publik" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:4px;border-radius:99px;padding:6px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid #34d399;background:rgba(52,211,153,.22);color:#fff;">' + NORA_IC.globe + ' Publik</button>' +
        '<button type="button" data-v="teman" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:4px;border-radius:99px;padding:6px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:#fff;">' + NORA_IC.friends + ' Teman</button>' +
        '<button type="button" data-v="pribadi" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:4px;border-radius:99px;padding:6px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:#fff;">' + NORA_IC.lock + ' Pribadi</button>' +
      '</div>' +
      '<button id="rp-go" type="button" class="btn-soft" style="width:100%;padding:11px;border-radius:12px;font-size:14px;">🔁 Terbitkan Posting Ulang</button></div>';
    document.querySelectorAll("#rp-priv-pills button").forEach(b => {
      b.onclick = () => { priv = b.dataset.v; document.querySelectorAll("#rp-priv-pills button").forEach(x => { x.style.background = x === b ? "rgba(52,211,153,.22)" : "rgba(255,255,255,.05)"; x.style.borderColor = x === b ? "#34d399" : "rgba(255,255,255,.15)"; }); };
    });
    document.getElementById("rp-go").onclick = async () => {
      const cap = document.getElementById("rp-cap").value.trim(), newId = "p_" + Date.now();
      const payload = { id: newId, uid: u.id, nama: u.nama, grad: u.grad, gender: u.gender || "", umur: u.umur || "", text: cap, img: "", repostOf: baseOrig, privacy: priv, likes: {}, comments: {}, saves: {}, ts: Date.now() };
      await fetch(FB_POST + "/posts/" + newId + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) });
      ov.remove();
      NORA_PROFILE_MOD?._toastIkuti?.("🔁 Berhasil diposting ulang!");
      if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u);
      if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u);
    };
  } catch (e) {}
};
window.NORA_POSTS_MOD.bukaDaftarDitandai = async () => {
  const u = NORA_APP.getUser(); if (!u) return;
  const savedIds = NORA_POSTS_MOD._getSaved(u.id);
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:375px;max-height:78vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="display:inline-flex;align-items:center;gap:6px;font-weight:900;font-size:16px;color:#fde68a;">' + NORA_IC.bookmarkOn + ' Postingan Ditandai (' + savedIds.length + ')</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:none;border:none;color:#a59ec2;font-size:18px;cursor:pointer;">✕</button></div><div id="saved-posts-box" style="flex:1;overflow-y:auto;">Memuat...</div></div>';
  try {
    const r = await fetch(FB_POST + "/posts.json?t=" + Date.now(), { cache: "no-store" });
    const all = (await r.json()) || {};
    const list = savedIds.map(id => all[id]).filter(Boolean);
    const box = document.getElementById("saved-posts-box");
    if (box) box.innerHTML = list.length ? list.map(pt => NORA_POSTS_MOD._renderCard(pt, u)).join("") : '<div style="text-align:center;padding:24px;color:#8e87ad;font-size:13px;">Belum ada postingan yang ditandai.<br>Ketuk <b>Bagikan › Tandai</b> pada postingan mana saja untuk menyimpannya di sini!</div>';
  } catch (e) {}
};
window.NORA_POSTS_MOD.bagikanPost = async (nama, teks, pid) => {
  const u = NORA_APP.getUser(); if (!u) return;
  document.getElementById("nora-share-sheet-bg")?.remove();
  const isSaved = pid ? NORA_POSTS_MOD._getSaved(u.id).includes(pid) : false;
  const bg = document.createElement("div"); bg.id = "nora-share-sheet-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9995;background:rgba(8,7,14,.62);display:flex;flex-direction:column;justify-content:flex-end;max-width:440px;margin:0 auto;opacity:0;transition:opacity .2s ease;";
  bg.innerHTML = '<div id="nora-share-sheet" style="width:100%;background:#161422;border-top:1px solid rgba(167,139,250,.3);border-radius:22px 22px 0 0;padding:10px 16px calc(16px + env(safe-area-inset-bottom, 0px));transform:translateY(100%);transition:transform .24s cubic-bezier(.22,1,.36,1);box-shadow:0 -12px 36px rgba(0,0,0,.6);">' +
    '<div style="width:38px;height:4px;border-radius:99px;background:rgba(255,255,255,.22);margin:0 auto 10px;"></div>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;"><span style="font-weight:900;font-size:15px;color:#f4f1fa;">Bagikan ke Teman</span><button id="sh-cls" type="button" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;font-size:14px;cursor:pointer;">✕</button></div>' +
    '<div id="sh-peers" style="display:flex;gap:12px;overflow-x:auto;padding-bottom:12px;border-bottom:1px solid rgba(167,139,250,.12);margin-bottom:12px;"><div style="font-size:12.5px;color:#8e87ad;">Memuat teman interaksi...</div></div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">' +
      '<button id="sh-repost" type="button" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:#1e1b2e;border:1px solid rgba(52,211,153,.28);border-radius:14px;padding:11px 6px;color:#f4f1fa;font-size:12px;font-weight:800;cursor:pointer;">' + NORA_IC.repost + '<span>Repost</span></button>' +
      '<button id="sh-bm" type="button" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:#1e1b2e;border:1px solid rgba(251,191,36,.28);border-radius:14px;padding:11px 6px;color:#f4f1fa;font-size:12px;font-weight:800;cursor:pointer;"><span id="sh-bm-ic">' + (isSaved ? NORA_IC.bookmarkOn : NORA_IC.bookmarkOff) + '</span><span id="sh-bm-tx">' + (isSaved ? "Ditandai" : "Tandai") + '</span></button>' +
      '<button id="sh-copy" type="button" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:#1e1b2e;border:1px solid rgba(56,189,248,.28);border-radius:14px;padding:11px 6px;color:#f4f1fa;font-size:12px;font-weight:800;cursor:pointer;">' + NORA_IC.link + '<span>Salin / Share</span></button>' +
    '</div></div>';
  document.body.appendChild(bg);
  const sh = document.getElementById("nora-share-sheet"); void bg.offsetWidth; bg.style.opacity = "1"; if (sh) sh.style.transform = "translateY(0)";
  const tutup = () => { bg.style.opacity = "0"; if (sh) sh.style.transform = "translateY(100%)"; setTimeout(() => bg.remove(), 220); };
  bg.onclick = (e) => { if (e.target === bg) tutup(); }; document.getElementById("sh-cls").onclick = tutup;
  document.getElementById("sh-repost").onclick = () => { if (pid) NORA_POSTS_MOD.repostPost(pid); };
  document.getElementById("sh-bm").onclick = () => { if (pid) NORA_POSTS_MOD.toggleTandaiPost(pid); };
  document.getElementById("sh-copy").onclick = () => {
    const str = "✨ Postingan " + nama + " di Nora: \"" + teks + "\" — " + location.origin + location.pathname;
    if (navigator.share) { navigator.share({ title: "Postingan Nora", text: str }).catch(() => {}); }
    else { try { navigator.clipboard.writeText(str); } catch (e) {} NORA_PROFILE_MOD?._toastIkuti?.("🔗 Tautan postingan disalin!"); }
    tutup();
  };
  try {
    const [ri, ru] = await Promise.all([fetch(FB_POST + "/dm_inbox/" + u.id + ".json?t=" + Date.now(), { cache: "no-store" }), fetch(FB_POST + "/users.json?t=" + Date.now(), { cache: "no-store" })]);
    const inb = (await ri.json()) || {}, users = (await ru.json()) || {};
    const sorted = Object.entries(inb).filter(([k, v]) => k !== "nora_herald" && k !== u.id && v && !(window._noraIsVipHidden && window._noraIsVipHidden(k))).sort((a, b) => Number(b[1].ts || 0) - Number(a[1].ts || 0)).slice(0, 10);
    const pEl = document.getElementById("sh-peers");
    if (pEl) pEl.innerHTML = sorted.length ? sorted.map(([k, v]) => {
      const w = users[k] || { nama: v.nama || k, grad: "#8b5cf6" }, nm = (w.nama || v.nama || k).replace(/'/g, "");
      return '<div onclick="NORA_POSTS_MOD.kirimShareKeChat(\'' + k + '\',\'' + nm + '\',\'' + (pid || "") + '\',\'' + nama.replace(/'/g, "") + '\',\'' + teks.replace(/'/g, "") + '\',this)" style="display:flex;flex-direction:column;align-items:center;gap:5px;min-width:62px;cursor:pointer;"><div style="width:48px;height:48px;border-radius:50%;background:' + (w.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#fff;border:2px solid rgba(167,139,250,.35);">' + (nm[0] || "W") + '</div><span style="font-size:11.5px;font-weight:800;color:#e2e8f0;max-width:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + nm + '</span></div>';
    }).join("") : '<div style="font-size:12.5px;color:#8e87ad;">Belum ada riwayat chat teman.</div>';
  } catch (e) {}
};
window._noraCmtCache = window._noraCmtCache || {};
window._noraCmtLikeBusy = window._noraCmtLikeBusy || {};
window._noraCmtOpenReps = window._noraCmtOpenReps || {};
window.NORA_POSTS_MOD.toggleLikeKomentar = async (pid, cid, rid) => {
  const u = NORA_APP.getUser(); if (!u || !pid || !cid) return;
  const tid = rid || cid, lkKey = pid + "_" + tid;
  if (window._noraCmtLikeBusy[lkKey]) return;
  window._noraCmtLikeBusy[lkKey] = true;
  const btn = document.getElementById("clike-" + tid), was = btn ? btn.dataset.liked === "1" : false, nxt = !was;
  const cnt = Math.max(0, (btn ? Number(btn.dataset.cnt || 0) : 0) + (nxt ? 1 : -1));
  if (btn) { btn.dataset.liked = nxt ? "1" : "0"; btn.dataset.cnt = String(cnt); btn.style.color = nxt ? "#f472b6" : "#8e87ad"; btn.innerHTML = (nxt ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff) + (cnt > 0 ? " <span>" + NORA_POSTS_MOD._fmtNum(cnt) + "</span>" : ""); }
  const path = rid ? "/posts/" + pid + "/comments/" + cid + "/replies/" + rid + "/likes/" + u.id + ".json" : "/posts/" + pid + "/comments/" + cid + "/likes/" + u.id + ".json";
  try { await fetch(FB_POST + path, was ? { method: "DELETE" } : { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" }); } catch (e) {}
  setTimeout(() => { window._noraCmtLikeBusy[lkKey] = false; }, 320);
};
window.NORA_POSTS_MOD.toggleBalasan = (cid) => {
  window._noraCmtOpenReps[cid] = !window._noraCmtOpenReps[cid];
  const box = document.getElementById("crep-list-" + cid), lbl = document.getElementById("crep-btn-" + cid);
  if (box) box.style.display = window._noraCmtOpenReps[cid] ? "flex" : "none";
  if (lbl) { const c = lbl.dataset.cnt || "1"; lbl.innerHTML = window._noraCmtOpenReps[cid] ? "Sembunyikan balasan ▴" : "── Lihat " + c + " balasan ▾"; }
};
window.NORA_POSTS_MOD.setBalasKomentar = (cid, nama) => {
  window._noraReplyTarget = { cid, nama };
  const bar = document.getElementById("cmt-rep-bar"), inp = document.getElementById("cmt-inp");
  if (bar) { bar.style.display = "flex"; bar.innerHTML = '<span>Membalas <b>' + nama + '</b></span><button type="button" onclick="window._noraReplyTarget=null;this.parentElement.style.display=\'none\';" style="background:none;border:none;color:#94a3b8;font-size:14px;cursor:pointer;">✕</button>'; }
  if (inp) { inp.dataset.ph = "Balas " + nama + "..."; inp.focus(); }
};
window.NORA_POSTS_MOD.bukaKomentar = async (pid) => {
  const u = NORA_APP.getUser(); if (!u) return;
  window._noraReplyTarget = null;
  document.getElementById("nora-cmt-sheet-bg")?.remove();
  if (!document.getElementById("nora-cmt-ph-css")) { const st = document.createElement("style"); st.id = "nora-cmt-ph-css"; st.textContent = "#cmt-inp:empty::before{content:attr(data-ph);color:#8b84a8;pointer-events:none;}"; document.head.appendChild(st); }
  let esCmt = null;
  const bg = document.createElement("div"); bg.id = "nora-cmt-sheet-bg";
  bg.style.cssText = "position:fixed;inset:0;z-index:9995;background:rgba(8,7,14,.62);display:flex;flex-direction:column;justify-content:flex-end;max-width:440px;margin:0 auto;opacity:0;transition:opacity .2s ease;";
  bg.innerHTML = '<div id="nora-cmt-sheet" style="width:100%;height:74vh;max-height:580px;background:#161422;border-top:1px solid rgba(167,139,250,.28);border-radius:22px 22px 0 0;display:flex;flex-direction:column;transform:translateY(100%);transition:transform .24s cubic-bezier(.22,1,.36,1);box-shadow:0 -12px 36px rgba(0,0,0,.6);">' +
    '<div style="padding:10px 16px 8px;border-bottom:1px solid rgba(167,139,250,.12);flex-shrink:0;"><div style="width:38px;height:4px;border-radius:99px;background:rgba(255,255,255,.22);margin:0 auto 8px;"></div><div style="display:flex;align-items:center;justify-content:space-between;"><span style="width:28px;"></span><span id="cmt-sheet-ttl" style="font-weight:900;font-size:14.5px;color:#f4f1fa;">Komentar</span><button id="cmt-sheet-cls" type="button" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;font-size:14px;cursor:pointer;">✕</button></div></div>' +
    '<div id="cmt-box" style="flex:1;min-height:0;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:12px;"></div>' +
    '<div style="background:#12101c;border-top:1px solid rgba(167,139,250,.14);flex-shrink:0;"><div id="cmt-rep-bar" style="display:none;align-items:center;justify-content:space-between;padding:6px 14px;background:rgba(167,139,250,.12);font-size:12px;color:#e9d5ff;"></div><div style="display:flex;align-items:center;gap:8px;padding:9px 12px calc(10px + env(safe-area-inset-bottom, 0px));"><div style="width:34px;height:34px;border-radius:50%;background:' + (u.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;color:#fff;flex-shrink:0;">' + (u.nama || "W")[0] + '</div><div id="cmt-inp" contenteditable="true" role="textbox" enterkeyhint="send" data-ph="Tambah komentar..." style="flex:1;min-width:0;max-height:84px;overflow-y:auto;background:#201d30;border:1px solid rgba(167,139,250,.28);border-radius:20px;padding:8px 14px;color:#fff;font-size:14px;line-height:1.35;outline:none;word-break:break-word;white-space:pre-wrap;"></div><button id="cmt-snd" type="button" class="btn-soft" style="padding:0 15px;height:38px;border-radius:99px;font-size:13px;font-weight:900;flex-shrink:0;">Kirim</button></div></div></div>';
  document.body.appendChild(bg);
  const inpEl = document.getElementById("cmt-inp");
  if (inpEl) Object.defineProperty(inpEl, "value", { get() { return (this.innerText || "").replace(/\u00a0/g, " "); }, set(v) { this.textContent = v || ""; } });
  const sheet = document.getElementById("nora-cmt-sheet"); void bg.offsetWidth; bg.style.opacity = "1"; if (sheet) sheet.style.transform = "translateY(0)";
  const tutup = () => { window._noraReplyTarget = null; if (esCmt) { try { esCmt.close(); } catch (e) {} esCmt = null; } bg.style.opacity = "0"; if (sheet) sheet.style.transform = "translateY(100%)"; setTimeout(() => bg.remove(), 220); };
  bg.onclick = (e) => { if (e.target === bg) tutup(); }; document.getElementById("cmt-sheet-cls").onclick = tutup;
  const renderList = (arr) => {
    const box = document.getElementById("cmt-box"), ttl = document.getElementById("cmt-sheet-ttl"); if (!box) return;
    let totalAll = arr.length; arr.forEach(c => { totalAll += Object.keys(c.replies || {}).length; });
    if (ttl) ttl.textContent = NORA_POSTS_MOD._fmtNum(totalAll) + " Komentar";
    document.querySelectorAll("#np-cmt-" + pid + " .np-ccnt").forEach(el => { el.textContent = NORA_POSTS_MOD._fmtNum(totalAll); });
    box.innerHTML = arr.length ? arr.map(c => {
      const jam = c.ts ? new Date(c.ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "", uidSafe = String(c.uid || "").replace(/[^a-zA-Z0-9_]/g, ""), cidSafe = String(c.id || "").replace(/[^a-zA-Z0-9_]/g, ""), namaSafe = String(c.nama || "Warga").replace(/'/g, "");
      const lkObj = c.likes || {}, lkCnt = Object.keys(lkObj).length, lkMe = !!lkObj[u.id], reps = Object.values(c.replies || {}).sort((a, b) => (a.ts || 0) - (b.ts || 0)), isOpen = !!window._noraCmtOpenReps[cidSafe], repFmt = NORA_POSTS_MOD._fmtNum(reps.length);
      const repsHtml = reps.length ? '<div style="margin-top:6px;padding-left:6px;"><button id="crep-btn-' + cidSafe + '" data-cnt="' + repFmt + '" type="button" onclick="NORA_POSTS_MOD.toggleBalasan(\'' + cidSafe + '\')" style="background:none;border:none;color:#a78bfa;font-size:12px;font-weight:900;padding:2px 0;cursor:pointer;">' + (isOpen ? 'Sembunyikan balasan ▴' : '── Lihat ' + repFmt + ' balasan ▾') + '</button><div id="crep-list-' + cidSafe + '" style="display:' + (isOpen ? 'flex' : 'none') + ';flex-direction:column;gap:8px;margin-top:8px;padding-left:10px;border-left:2px solid rgba(167,139,250,.22);">' + reps.map(rp => {
        const rJam = rp.ts ? new Date(rp.ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "", rUid = String(rp.uid || "").replace(/[^a-zA-Z0-9_]/g, ""), ridSafe = String(rp.id || "").replace(/[^a-zA-Z0-9_]/g, ""), rLkObj = rp.likes || {}, rLkCnt = Object.keys(rLkObj).length, rLkMe = !!rLkObj[u.id];
        return '<div style="display:flex;align-items:flex-start;gap:8px;"><div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + rUid + '\')" style="cursor:pointer;width:26px;height:26px;border-radius:50%;background:#26213d;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:11px;color:#e9d5ff;flex-shrink:0;">' + (rp.nama || "W")[0] + '</div><div style="flex:1;min-width:0;background:#191626;padding:7px 10px;border-radius:12px;"><div style="display:flex;align-items:center;justify-content:space-between;gap:6px;"><span style="font-weight:900;font-size:12px;color:#7dd3fc;">' + (rp.nama || "Warga") + '</span><span style="font-size:10px;color:#8e87ad;">' + rJam + '</span></div><div style="display:flex;align-items:flex-end;justify-content:space-between;gap:6px;margin-top:2px;"><div style="flex:1;min-width:0;font-size:13px;color:#f4f1fa;line-height:1.38;word-break:break-word;">' + (rp.text || "") + '</div><button id="clike-' + ridSafe + '" data-liked="' + (rLkMe ? "1" : "0") + '" data-cnt="' + rLkCnt + '" type="button" onclick="NORA_POSTS_MOD.toggleLikeKomentar(\'' + pid + '\',\'' + cidSafe + '\',\'' + ridSafe + '\')" style="display:inline-flex;align-items:center;gap:3px;background:none;border:none;color:' + (rLkMe ? "#f472b6" : "#8e87ad") + ';font-size:11px;font-weight:800;padding:1px 3px;cursor:pointer;flex-shrink:0;">' + (rLkMe ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff) + (rLkCnt > 0 ? ' <span>' + NORA_POSTS_MOD._fmtNum(rLkCnt) + '</span>' : '') + '</button></div></div></div>';
      }).join("") + '</div></div>' : '';
      return '<div style="display:flex;align-items:flex-start;gap:9px;"><div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + uidSafe + '\')" style="cursor:pointer;width:32px;height:32px;border-radius:50%;background:#2d2747;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#e9d5ff;flex-shrink:0;">' + (c.nama || "W")[0] + '</div><div style="flex:1;min-width:0;"><div style="background:#1e1b2e;border:1px solid rgba(167,139,250,.12);padding:8px 11px;border-radius:14px;"><div style="display:flex;align-items:center;justify-content:space-between;gap:6px;"><span style="font-weight:900;font-size:12.5px;color:#f9a8d4;">' + (c.nama || "Warga") + '</span><span style="font-size:10.5px;color:#8e87ad;">' + jam + '</span></div><div style="display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-top:2px;"><div style="flex:1;min-width:0;font-size:13.5px;color:#f4f1fa;line-height:1.4;word-break:break-word;">' + (c.text || "") + '</div><button id="clike-' + cidSafe + '" data-liked="' + (lkMe ? "1" : "0") + '" data-cnt="' + lkCnt + '" type="button" onclick="NORA_POSTS_MOD.toggleLikeKomentar(\'' + pid + '\',\'' + cidSafe + '\')" style="display:inline-flex;align-items:center;gap:3px;background:none;border:none;color:' + (lkMe ? "#f472b6" : "#8e87ad") + ';font-size:11.5px;font-weight:800;padding:2px 4px;cursor:pointer;flex-shrink:0;">' + (lkMe ? NORA_SVG_IC.heartOn : NORA_SVG_IC.heartOff) + (lkCnt > 0 ? ' <span>' + NORA_POSTS_MOD._fmtNum(lkCnt) + '</span>' : '') + '</button></div></div><div style="display:flex;align-items:center;gap:12px;padding:3px 6px 0;"><button type="button" onclick="NORA_POSTS_MOD.setBalasKomentar(\'' + cidSafe + '\',\'' + namaSafe + '\')" style="background:none;border:none;color:#94a3b8;font-size:11.5px;font-weight:800;padding:0;cursor:pointer;">Balas</button></div>' + repsHtml + '</div></div>';
    }).join("") : '<div style="text-align:center;padding:34px 16px;color:#8e87ad;font-size:13px;">Belum ada komentar.<br>Jadilah yang pertama berkomentar!</div>';
  };
  let curArr = window._noraCmtCache[pid] || []; if (curArr.length) renderList(curArr); else { const b0 = document.getElementById("cmt-box"); if (b0) b0.innerHTML = '<div style="text-align:center;padding:24px;color:#8e87ad;font-size:13px;">Memuat komentar...</div>'; }
  const muat = async () => { try { const r = await fetch(FB_POST + "/posts/" + pid + "/comments.json?t=" + Date.now(), { cache: "no-store" }); curArr = Object.values((await r.json()) || {}).sort((a, b) => (a.ts || 0) - (b.ts || 0)); window._noraCmtCache[pid] = curArr; renderList(curArr); } catch (e) {} };
  await muat();
  try { esCmt = new EventSource(FB_POST + "/posts/" + pid + "/comments.json"); esCmt.addEventListener("put", () => muat()); esCmt.addEventListener("patch", () => muat()); } catch (e) {}
  const kirimKomentar = async () => {
    const inp = document.getElementById("cmt-inp"), txt = inp ? inp.value.trim() : ""; if (!txt) return; inp.value = "";
    const repT = window._noraReplyTarget; window._noraReplyTarget = null; const bar = document.getElementById("cmt-rep-bar"); if (bar) bar.style.display = "none"; if (inp) inp.dataset.ph = "Tambah komentar...";
    if (repT && repT.cid) { const rid = "r_" + Date.now(), rItem = { id: rid, uid: u.id, nama: u.nama, text: txt, likes: {}, ts: Date.now() }; window._noraCmtOpenReps[repT.cid] = true; curArr = curArr.map(c => c.id === repT.cid ? Object.assign({}, c, { replies: Object.assign({}, c.replies || {}, { [rid]: rItem }) }) : c); window._noraCmtCache[pid] = curArr; renderList(curArr); await fetch(FB_POST + "/posts/" + pid + "/comments/" + repT.cid + "/replies/" + rid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(rItem) }).catch(() => {}); }
    else { const cid = "c_" + Date.now(), item = { id: cid, uid: u.id, nama: u.nama, text: txt, likes: {}, replies: {}, ts: Date.now() }; curArr = [...curArr, item]; window._noraCmtCache[pid] = curArr; renderList(curArr); const box = document.getElementById("cmt-box"); if (box) box.scrollTop = box.scrollHeight; await fetch(FB_POST + "/posts/" + pid + "/comments/" + cid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(item) }).catch(() => {}); }
  };
  document.getElementById("cmt-snd").onclick = kirimKomentar; document.getElementById("cmt-inp").onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); kirimKomentar(); } };
};
window.NORA_POSTS_MOD.kirimGiftPost = () => {
  NORA_APP.noraAlert("Gift Postingan", "Fitur kirim Gift pada postingan saat ini sedang <b>Dalam Pengembangan</b>.", "🎁");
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
  const dr = NORA_POSTS_MOD._getDrafts(u.id), sv = NORA_POSTS_MOD._getSaved(u.id);
  slot.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px;"><span style="font-weight:900;font-size:15.5px;color:#f4f1fa;">' + NORA_IC.spark + ' Postingan Saya</span><div style="display:flex;gap:5px;flex-wrap:wrap;">' + (sv.length ? '<button onclick="NORA_POSTS_MOD.bukaDaftarDitandai()" style="display:inline-flex;align-items:center;gap:4px;background:rgba(251,191,36,.16);border:1px solid rgba(251,191,36,.45);color:#fde68a;border-radius:99px;padding:6px 10px;font-size:11.5px;font-weight:900;">' + NORA_IC.bookmarkOn + ' Ditandai (' + sv.length + ')</button>' : '') + (dr.length ? '<button onclick="NORA_POSTS_MOD.bukaFolderDraft()" style="display:inline-flex;align-items:center;gap:4px;background:rgba(244,114,182,.18);border:1px solid #f472b6;color:#f9a8d4;border-radius:99px;padding:6px 10px;font-size:11.5px;font-weight:900;">' + NORA_IC.draft + ' Draft (' + dr.length + ')</button>' : '') + '<button onclick="NORA_POSTS_MOD.bukaComposer()" class="btn-soft" style="padding:6px 12px!important;font-size:11.5px!important;">+ Posting</button></div></div><div id="prof-posts-list">' + (localStorage.getItem("nora_my_posts_cache_" + u.id) || '<div style="text-align:center;padding:14px;color:#a59ec2;font-size:13px;">Memuat postingan...</div>') + '</div>';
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

window._noraSyncCardCounts = async () => {
  const btns = [...document.querySelectorAll("[id^=np-cmt-]")];
  if (!btns.length) return;
  try {
    const r = await fetch(FB_POST + "/posts.json?t=" + Date.now(), { cache: "no-store" });
    const all = (await r.json()) || {};
    btns.forEach(b => {
      const pid = b.id.replace("np-cmt-", ""), pt = all[pid];
      if (!pt) return;
      const cm = pt.comments || {}; let tot = Object.keys(cm).length;
      Object.values(cm).forEach(c => { if (c && c.replies) tot += Object.keys(c.replies).length; });
      const cEl = b.querySelector(".np-ccnt"); if (cEl) cEl.textContent = NORA_POSTS_MOD._fmtNum(tot);
      const lCnt = Object.keys(pt.likes || {}).length;
      const lEl = document.getElementById("np-lcnt-" + pid); if (lEl) lEl.textContent = NORA_POSTS_MOD._fmtNum(lCnt);
    });
  } catch (e) {}
};
if (!window._noraCardCountIv) window._noraCardCountIv = setInterval(() => { if (!document.hidden) window._noraSyncCardCounts(); }, 3500);
