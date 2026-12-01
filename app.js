(function () {
  const splash = document.getElementById("nora-splash");
  function jalankanSplash() {
    if (!splash) return;
    splash.classList.remove("hide");
    splash.querySelectorAll("rect, line, div").forEach(el => {
      el.style.animation = "none";
      el.offsetHeight;
      el.style.animation = "";
    });
    setTimeout(() => splash.classList.add("hide"), 2200);
  }
  window.addEventListener("load", () => setTimeout(() => splash && splash.classList.add("hide"), 2100));
  document.getElementById("btn-replay-splash").onclick = jalankanSplash;

  const mainEl = document.getElementById("nora-main");
  const views = {
    status: `<div class="card"><div style="font-weight:800;font-size:14px;margin-bottom:8px;">✍️ Tulis Status Teks (Tanpa Foto)</div><textarea id="st-input" rows="2" placeholder="Ceritakan perasaan atau topik obrolanmu malam ini..." style="width:100%;background:#12101c;border:1px solid #2d2747;border-radius:12px;padding:10px;color:#fff;font-family:inherit;font-size:13px;resize:none;"></textarea><div style="display:flex;justify-content:flex-end;margin-top:8px;"><button class="btn-grad" onclick="alert('Status siap dihubungkan ke database live!')">Posting Status</button></div></div>
      <div class="card"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;"><span style="background:linear-gradient(135deg,#7c3aed,#ec4899);width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:900;">R</span><div><div style="font-weight:800;font-size:13px;">Raka • <span style="color:#f472b6;">#NgobrolMalam</span></div><div style="font-size:10.5px;color:#94a3b8;">Baru saja • 21 thn</div></div></div><div style="font-size:13.5px;line-height:1.5;color:#e2e8f0;">Lagi nyari teman ngobrol santai sebelum tidur, siapa yang masih bangun? 🌙</div></div>`,
    room: `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:900;font-size:14.5px;">🎙️ Ruang Curhat Malam (10 Kursi)</span><span style="background:rgba(16,185,129,.18);color:#34d399;font-size:11px;font-weight:800;padding:3px 9px;border-radius:99px;">● 4/10 Online</span></div><div style="font-size:12px;color:#94a3b8;margin-bottom:12px;">Obrolan suara santai tanpa kamera, khusus suara &amp; teks.</div><button class="btn-grad" style="width:100%;">Gabung Voice Room</button></div>`,
    chat: `<div class="card" style="text-align:center;padding:24px 14px;"><div style="font-size:28px;margin-bottom:8px;">💬</div><div style="font-weight:800;font-size:14px;">Obrolan Pribadi 1-on-1</div><div style="font-size:12px;color:#94a3b8;margin-top:4px;">Balas status pengguna lain untuk mulai obrolan teks &amp; panggilan suara.</div></div>`,
    shop: `<div class="card"><div style="font-weight:900;font-size:14.5px;margin-bottom:10px;">👑 Toko Border Avatar (Diamond)</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><div style="background:#12101c;border:2px solid #f59e0b;border-radius:14px;padding:12px;text-align:center;"><div style="width:46px;height:46px;border-radius:50%;border:3px solid #f59e0b;box-shadow:0 0 14px rgba(245,158,11,.5);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;font-weight:900;">N</div><div style="font-weight:800;font-size:12.5px;">Aura Emas</div><div style="color:#38bdf8;font-size:12px;font-weight:800;margin-top:4px;">💎 50</div></div><div style="background:#12101c;border:2px solid #ec4899;border-radius:14px;padding:12px;text-align:center;"><div style="width:46px;height:46px;border-radius:50%;border:3px solid #ec4899;box-shadow:0 0 14px rgba(236,72,153,.5);margin:0 auto 8px;display:flex;align-items:center;justify-content:center;font-weight:900;">N</div><div style="font-weight:800;font-size:12.5px;">Neon Koral</div><div style="color:#38bdf8;font-size:12px;font-weight:800;margin-top:4px;">💎 80</div></div></div></div>`
  };
  function renderTab(tab) {
    mainEl.innerHTML = views[tab] || views.status;
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  }
  renderTab("status");
  document.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => renderTab(btn.dataset.tab); });
})();
