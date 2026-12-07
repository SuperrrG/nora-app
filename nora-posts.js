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
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:900;font-size:16.5px;">' + (editObj && editObj.id ? "✏️ Edit Postingan" : "✨ Buat Postingan") + '</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div>' +
      '<textarea id="np-text" rows="3" maxlength="280" placeholder="Tulis sesuatu untuk dibagikan..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:14.5px;outline:none;resize:none;">' + ((editObj && editObj.text) || "") + '</textarea>' +
      '<div id="np-prev-wrap" style="margin-top:8px;' + (imgData ? "" : "display:none;") + 'position:relative;"><img id="np-prev-img" src="' + imgData + '" style="width:100%;max-height:185px;object-fit:cover;border-radius:12px;"><button id="np-del-img" style="position:absolute;top:6px;right:6px;background:rgba(0,0,0,.65);border:none;color:#fff;border-radius:99px;padding:3px 9px;font-size:11px;font-weight:800;">✕ Hapus</button></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px;">' +
        '<label style="display:inline-flex;align-items:center;gap:5px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.38);color:#7dd3fc;border-radius:99px;padding:6px 12px;font-size:12px;font-weight:800;cursor:pointer;">🖼️ Foto<input id="np-file" type="file" accept="image/*" style="display:none;"></label>' +
        '<select id="np-priv" style="background:#181526;border:1px solid #3b335c;color:#e9d5ff;border-radius:99px;padding:6px 11px;font-size:12px;font-weight:800;outline:none;">' +
          '<option value="publik"' + (priv === "publik" ? " selected" : "") + '>🌍 Publik</option>' +
          '<option value="teman"' + (priv === "teman" ? " selected" : "") + '>👥 Teman</option>' +
          '<option value="pribadi"' + (priv === "pribadi" ? " selected" : "") + '>🔒 Pribadi</option>' +
        '</select>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-top:13px;">' +
        '<button id="np-draft-btn" style="flex:1;background:rgba(255,255,255,.09);border:1px solid rgba(167,139,250,.35);color:#e9d5ff;border-radius:12px;padding:10px;font-weight:900;font-size:13px;cursor:pointer;">📁 Draft</button>' +
        '<button id="np-pub-btn" class="btn-soft" style="flex:1.4;border-radius:12px;padding:10px;font-size:13.5px;">🚀 Posting</button>' +
      '</div></div>';
    document.getElementById("np-file").onchange = async (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; imgData = await NORA_POSTS_MOD._kompresFoto(f); document.getElementById("np-prev-img").src = imgData; document.getElementById("np-prev-wrap").style.display = "block"; };
    document.getElementById("np-del-img").onclick = () => { imgData = ""; document.getElementById("np-prev-wrap").style.display = "none"; };
    document.getElementById("np-draft-btn").onclick = () => { const txt = document.getElementById("np-text").value.trim(), pr = document.getElementById("np-priv").value; if (!txt && !imgData) return; const dr = NORA_POSTS_MOD._getDrafts(u.id); const itm = { text: txt, img: imgData, privacy: pr, ts: Date.now() }; if (typeof draftIdx === "number") dr[draftIdx] = itm; else dr.unshift(itm); NORA_POSTS_MOD._saveDrafts(u.id, dr.slice(0, 15)); ov.remove(); NORA_APP.noraAlert("Tersimpan di Draft", "Postingan masuk ke Folder Draft di bawah Profil.", "📁"); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); };
    document.getElementById("np-pub-btn").onclick = async () => { const txt = document.getElementById("np-text").value.trim(), pr = document.getElementById("np-priv").value; if (!txt && !imgData) return NORA_APP.noraAlert("Kosong", "Tulis teks atau pilih foto terlebih dahulu.", "⚠️"); const pid = (editObj && editObj.id) || ("p_" + Date.now()); const payload = { id: pid, uid: u.id, nama: u.nama, grad: u.grad, gender: u.gender || "", umur: u.umur || "", text: txt, img: imgData, privacy: pr, likes: (editObj && editObj.likes) || {}, comments: (editObj && editObj.comments) || {}, ts: (editObj && editObj.ts) || Date.now() }; await fetch(FB_POST + "/posts/" + pid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) }); if (typeof draftIdx === "number") { const dr = NORA_POSTS_MOD._getDrafts(u.id); dr.splice(draftIdx, 1); NORA_POSTS_MOD._saveDrafts(u.id, dr); } ov.remove(); if (document.getElementById("prof-my-posts")) NORA_POSTS_MOD.renderProfilSlot(u); if (document.getElementById("np-feed-list")) NORA_POSTS_MOD.renderFeed(u); };
  }
};
