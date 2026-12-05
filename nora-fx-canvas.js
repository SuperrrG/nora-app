window._noraBuatKotakMasuk = function (nama, ikon, bg, bdr, glow, durDetik) {
  const el = document.createElement("div");
  el.className = "nora-arrival-box";
  el.style.background = bg;
  el.style.border = "1.5px solid " + bdr;
  el.style.boxShadow = "0 0 18px " + glow;
  el.style.animation = "noraSlideArrival " + (durDetik || 7.8) + "s cubic-bezier(.22,1,.36,1) both";
  el.innerHTML = `<span style="width:28px;height:28px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.16);border:1.5px solid ${bdr};display:inline-flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 10px ${bdr};flex-shrink:0;">${ikon}</span><span style="font-size:13.5px;font-weight:900;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.85);letter-spacing:.3px;">${nama} memasuki ruang</span>`;
  return el;
};
window.NORA_CANVAS_FX = {
  putarKupuNeon: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div");
    wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:88vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:168px;background:radial-gradient(ellipse at 50% 34%,rgba(4,8,20,.9) 0%,rgba(6,10,24,.74) 56%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 62%,transparent 100%);mask-image:linear-gradient(to bottom,#000 62%,transparent 100%);opacity:1;transition:opacity .65s ease;";

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd";
    const grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";

    const topUser = document.createElement("div");
    topUser.style.cssText = "position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;margin-bottom:-104px;transform:translateY(-10px) scale(.9);transition:all .75s cubic-bezier(.22,1,.36,1);";
    topUser.innerHTML = `<div style="position:relative;width:118px;height:106px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;">
        <svg viewBox="0 0 140 124" class="nb-rainbow" style="position:absolute;inset:-18px -56px;width:calc(100% + 112px);height:calc(100% + 36px);z-index:3;pointer-events:none;overflow:visible;">
          <g class="nb-bdr-wing-l">
            <path d="M40 62 C26 36 8 8 -14 14 C-32 20 -26 46 -18 56 C-24 66 -12 72 6 68 C20 65 32 64 40 62 Z" fill="rgba(0,238,255,.16)" stroke="#40f5ff" stroke-width="2" stroke-linejoin="round"/>
            <path d="M40 64 C24 72 10 82 -2 94 C-12 104 -18 116 -10 122 C-4 126 4 114 14 104 C26 94 34 80 40 64 Z" fill="rgba(165,106,255,.16)" stroke="#c084fc" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M-12 16 Q14 38 39 62 M-18 36 Q10 48 39 62 M-14 54 Q12 58 39 62 M-8 118 Q16 92 39 65 M2 106 Q20 86 39 65" stroke="#b3ffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
          <g class="nb-bdr-wing-r">
            <path d="M100 62 C114 36 132 8 154 14 C172 20 166 46 158 56 C164 66 152 72 134 68 C120 65 108 64 100 62 Z" fill="rgba(0,238,255,.16)" stroke="#40f5ff" stroke-width="2" stroke-linejoin="round"/>
            <path d="M100 64 C116 72 130 82 142 94 C152 104 158 116 150 122 C144 126 136 114 126 104 C114 94 106 80 100 64 Z" fill="rgba(165,106,255,.16)" stroke="#c084fc" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M152 16 Q126 38 101 62 M158 36 Q130 48 101 62 M154 54 Q128 58 101 62 M148 118 Q124 92 101 65 M138 106 Q120 86 101 65" stroke="#b3ffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
          <path d="M64 25 Q56 12 48 7 M76 25 Q84 12 92 7" stroke="#fde047" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <circle cx="48" cy="7" r="2.5" fill="#fff5b8"/><circle cx="92" cy="7" r="2.5" fill="#fff5b8"/>
          <circle cx="70" cy="64" r="39" fill="none" stroke="#40f5ff" stroke-width="2.2" stroke-dasharray="10 5"/>
        </svg>
        <div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #00ffff;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 22px rgba(0,238,255,.55);">${nama[0]}</div>
      </div>
      <div style="background:rgba(6,12,30,.85);border:2px solid #fde047;border-radius:14px;padding:4px 20px;box-shadow:0 0 24px rgba(0,234,255,.55),inset 0 0 12px rgba(56,189,248,.35);">
        <span class="nb-name-glow" style="font-weight:900;font-size:21px;letter-spacing:.6px;">${nama}</span>
      </div>`;
    wrap.appendChild(topUser);
    wrap.appendChild(window._noraBuatKotakMasuk(nama, "🦋", "linear-gradient(90deg,rgba(109,40,217,.92),rgba(190,24,93,.85) 68%,rgba(24,14,38,.35))", "#f472b6", "rgba(244,114,182,.75)", 7.8));

    const scene = document.createElement("div");
    scene.style.cssText = "position:relative;width:100%;flex:1;min-height:0;";
    const cvs = document.createElement("canvas");
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    scene.appendChild(cvs);

    const svgWrap = document.createElement("div");
    svgWrap.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:scaleX(0.95) scaleY(0.78);transform-origin:center 55%;";
    svgWrap.innerHTML = `<svg viewBox="0 0 720 900" style="width:100%;height:100%;overflow:visible;"><g class="nb-rainbow"><g class="nb-flap">
      <path pathLength="1000" class="nb-wing" style="animation-delay:0s" d="M45 190 C30 105 110 90 175 130 C255 175 305 325 360 460 C300 440 230 465 155 455 C80 450 55 400 75 340 C90 280 55 240 45 190 Z"/>
      <path pathLength="1000" class="nb-wing" style="animation-delay:1.0s" d="M675 190 C690 105 610 90 545 130 C465 175 415 325 360 460 C420 440 490 465 565 455 C640 450 665 400 645 340 C630 280 665 240 675 190 Z"/>
      <path pathLength="1000" class="nb-wing" style="animation-delay:2.0s" d="M360 460 C300 475 250 525 190 575 C130 625 105 675 120 740 C130 790 85 820 105 855 C125 880 155 840 185 800 C230 745 260 740 290 680 C325 610 345 530 360 460 Z"/>
      <path pathLength="1000" class="nb-wing" style="animation-delay:2.9s" d="M360 460 C420 475 470 525 530 575 C590 625 615 675 600 740 C590 790 635 820 615 855 C595 880 565 840 535 800 C490 745 460 740 430 680 C395 610 375 530 360 460 Z"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:3.8s" d="M45 190 Q200 260 360 460 M65 260 Q210 300 360 460 M75 330 Q220 350 360 460 M75 390 Q220 410 360 460"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:4.0s" d="M675 190 Q520 260 360 460 M655 260 Q510 300 360 460 M645 330 Q500 350 360 460 M645 390 Q500 410 360 460"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:4.2s" d="M360 460 Q250 600 105 855 M360 460 Q300 600 185 800 M360 460 Q320 570 290 680 M360 460 Q250 530 120 740"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:4.4s" d="M360 460 Q470 600 615 855 M360 460 Q420 600 535 800 M360 460 Q400 570 430 680 M360 460 Q470 530 600 740"/>
      <path pathLength="1000" class="nb-detail" style="animation-delay:4.6s" d="M125 145 Q130 230 155 310 M175 155 Q180 240 220 340 M225 220 Q225 300 270 385 M275 310 Q285 370 320 420"/>
      <path pathLength="1000" class="nb-detail" style="animation-delay:4.7s" d="M595 145 Q590 230 565 310 M545 155 Q540 240 500 340 M495 220 Q495 300 450 385 M445 310 Q435 370 400 420"/>
      <path pathLength="1000" class="nb-detail" style="animation-delay:4.8s" d="M315 500 Q260 620 210 700 M285 530 Q225 630 150 760 M405 500 Q460 620 510 700 M435 530 Q495 630 570 760"/>
      <g class="nb-spark" style="animation-delay:4.9s"><circle cx="55" cy="190" r="3.5"/><circle cx="120" cy="120" r="3"/><circle cx="240" cy="220" r="3"/><circle cx="665" cy="190" r="3.5"/><circle cx="600" cy="120" r="3"/><circle cx="480" cy="220" r="3"/><circle cx="105" cy="855" r="3.5"/><circle cx="615" cy="855" r="3.5"/></g>
      <path pathLength="1000" class="nb-body" style="animation-delay:5.0s" d="M360 405 C335 425 340 455 360 475 C380 455 385 425 360 405 M360 475 Q335 525 360 600 Q385 525 360 475 M350 510 L370 510 M350 545 L370 545 M353 575 L367 575"/>
      <path pathLength="1000" class="nb-ant" style="animation-delay:5.2s" d="M352 405 Q320 340 285 290 M368 405 Q400 340 435 290"/>
      <circle cx="285" cy="290" r="6" fill="#fff5b5"/><circle cx="435" cy="290" r="6" fill="#fff5b5"/>
      <circle cx="360" cy="450" r="12" fill="#fff" style="filter:drop-shadow(0 0 15px #00eeff)"/>
    </g></g></svg>`;
    scene.appendChild(svgWrap);
    wrap.appendChild(scene);
    document.body.appendChild(wrap);

    requestAnimationFrame(() => { wrap.style.opacity = "1"; topUser.style.transform = "translateY(0) scale(1)"; });

    const ctx = cvs.getContext("2d");
    cvs.width = 880; cvs.height = 1120;
    const pts = Array.from({length: 240}, () => ({
      x: Math.random()*cvs.width, y: Math.random()*cvs.height,
      size: Math.random()*2.5 + 0.5, speed: Math.random()*1.1 + 0.35, phase: Math.random()*6.28
    }));
    let rafId = null;
    const animate = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      pts.forEach(p => {
        p.y -= p.speed; p.x += Math.sin(p.phase)*0.45; p.phase += 0.045;
        if (p.y < 0) { p.y = cvs.height; p.x = Math.random()*cvs.width; }
        const alpha = 0.2 + Math.abs(Math.sin(p.phase)) * 0.8;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(80,245,255,${alpha})`;
        ctx.shadowBlur = 15; ctx.shadowColor = "#00efff"; ctx.fill();
      });
      rafId = requestAnimationFrame(animate);
    };
    animate();
    setTimeout(() => { wrap.style.opacity = "0"; }, 7100);
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 7850);
  }
  ,
  putarTerataiEmas: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div"); wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:100vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:155px;background:radial-gradient(ellipse at 50% 42%,rgba(36,14,28,.93) 0%,rgba(12,6,16,.8) 56%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 66%,transparent 100%);mask-image:linear-gradient(to bottom,#000 66%,transparent 100%);opacity:1;transition:opacity .7s ease;";
    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd", grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
    let pSvg = "";
    for (let k = 0; k < 12; k++) pSvg += `<path d="M70 10 C60 25 60 42 70 50 C80 42 80 25 70 10 Z" fill="rgba(255,175,205,.38)" stroke="#ffd28a" stroke-width="1.6" transform="rotate(${k*30} 70 64)"/>`;
    const topUser = document.createElement("div"); topUser.style.cssText = "position:relative;z-index:4;display:flex;flex-direction:column;align-items:center;margin-bottom:-24px;";
    topUser.innerHTML = `<div style="position:relative;width:124px;height:124px;display:flex;align-items:center;justify-content:center;margin-bottom:2px;"><svg viewBox="0 0 140 128" style="position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);z-index:3;pointer-events:none;overflow:visible;filter:drop-shadow(0 0 12px #ff9ec7);"><g class="lotus-crown-anim">${pSvg}</g><circle cx="70" cy="64" r="39" fill="none" stroke="#ffd28a" stroke-width="2.4"/></svg><div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #ffd28a;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 24px rgba(255,175,200,.7);">${nama[0]}</div></div><div style="background:rgba(24,10,22,.88);border:2px solid #ffd28a;border-radius:14px;padding:4px 20px;box-shadow:0 0 24px rgba(255,158,199,.65);"><span style="background:linear-gradient(90deg,#fff5e1,#ffd28a,#ff9ec7,#fde047);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:21px;letter-spacing:.6px;">${nama}</span></div>`;
    wrap.appendChild(topUser);
    wrap.appendChild(window._noraBuatKotakMasuk(nama, "🪷", "linear-gradient(90deg,rgba(190,24,93,.9),rgba(180,83,9,.82) 68%,rgba(28,12,24,.35))", "#fde047", "rgba(255,158,199,.75)", 7.8));

    const c2d = document.createElement("canvas"); c2d.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"; wrap.appendChild(c2d); document.body.appendChild(wrap);
    const x = c2d.getContext("2d"), W = c2d.width = 440, H = c2d.height = 680, cx = W/2, cy = H*0.69, s = Math.min(W, H)/540;
    const pts = Array.from({length: 95}, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random()*2.2, sp: 0.001 + Math.random()*0.002 }));

    const draw3DPetal = (ang, len, wid, tintA, tintB, edgeCol) => {
      x.save(); x.translate(cx, cy); x.rotate(ang);
      x.beginPath(); x.moveTo(0, 4*s);
      x.bezierCurveTo(-wid, -len*0.28, -wid*0.92, -len*0.76, 0, -len);
      x.bezierCurveTo(wid*0.92, -len*0.76, wid, -len*0.28, 0, 4*s);
      x.closePath();
      const g = x.createLinearGradient(-wid*0.5, 0, wid*0.5, -len);
      g.addColorStop(0, "rgba(255,220,185,0.78)"); g.addColorStop(0.35, tintA); g.addColorStop(0.8, tintB); g.addColorStop(1, "rgba(255,238,246,0.72)");
      x.fillStyle = g; x.fill();
      x.save(); x.clip();
      for (let v = -2; v <= 2; v++) {
        x.beginPath(); x.moveTo(v*wid*0.08, 0);
        x.quadraticCurveTo(v*wid*0.28, -len*0.5, v*wid*0.06, -len*0.92);
        x.strokeStyle = "rgba(255,245,250,0.28)"; x.lineWidth = 0.9*s; x.stroke();
      }
      x.restore();
      x.strokeStyle = edgeCol; x.lineWidth = 1.45*s; x.shadowColor = "#ff85b3"; x.shadowBlur = 10; x.stroke();
      x.restore();
    };

    let b = 0, t = 0, rafId = null;
    const loop = () => {
      t += 0.018; b = Math.min(1, b + 0.012);
      const e = 1 - Math.pow(1 - b, 2.5), br = Math.sin(t*2)*0.025*e;
      x.clearRect(0, 0, W, H);
      x.save(); x.strokeStyle = "rgba(255,195,110,.48)"; x.shadowColor = "#ffaa33"; x.shadowBlur = 14; x.lineWidth = 2*s;
      for (const d of [-1, 1]) for (let v = 0; v < 3; v++) {
        x.beginPath();
        for (let i = 0; i <= 24; i++) {
          const u = i / 24, a = u * Math.PI * 0.68, r = (185 + v*14)*s, wv = Math.sin(u*9 + v + t*1.5)*7*s;
          const px = cx - d*Math.cos(a)*r + d*wv, py = cy - 10*s - Math.sin(a)*r + wv*0.5;
          i ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.stroke();
      }
      x.restore();
      const sg = x.createLinearGradient(cx, cy, cx, cy + 145*s);
      sg.addColorStop(0, "#ffd28a"); sg.addColorStop(0.5, "#8c6239"); sg.addColorStop(1, "rgba(20,12,8,0)");
      x.fillStyle = sg; x.fillRect(cx - 3.5*s, cy, 7*s, 145*s);

      for (let i = 0; i < 8; i++) {
        const dir = i%2===0?1:-1, tr = Math.floor(i/2)+1;
        draw3DPetal((0.09 + e*0.33 + br)*tr*dir, (128 + e*44 - tr*5)*s, (36 + e*10)*s, "rgba(219,95,155,0.42)", "rgba(244,145,190,0.28)", "rgba(255,225,238,0.88)");
      }
      for (let i = 0; i < 6; i++) {
        const dir = i%2===0?1:-1, tr = Math.floor(i/2)+0.6;
        draw3DPetal((0.06 + e*0.24 + br*0.7)*tr*dir, (136 + e*34 - tr*4)*s, (34 + e*8)*s, "rgba(244,125,175,0.48)", "rgba(255,175,205,0.34)", "rgba(255,235,244,0.92)");
      }
      [-1, 0, 1].forEach(off => {
        draw3DPetal(off*(0.03 + e*0.14), (140 + e*20)*s, 30*s, "rgba(255,165,195,0.55)", "rgba(255,210,225,0.42)", "#ffd28a");
      });
      const gl2 = x.createRadialGradient(cx, cy - 22*s, 2, cx, cy - 22*s, 68*s);
      gl2.addColorStop(0, "rgba(255,250,230,.85)"); gl2.addColorStop(0.45, "rgba(255,175,155,.32)"); gl2.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gl2; x.beginPath(); x.arc(cx, cy - 22*s, 68*s, 0, 7); x.fill();
      x.fillStyle = "rgba(255,215,150,.75)";
      pts.forEach(p => { p.y -= p.sp; if (p.y < 0) p.y = 1; x.beginPath(); x.arc(p.x*W, p.y*H, p.r*s, 0, 7); x.fill(); });
      rafId = requestAnimationFrame(loop);
    };
    loop();
    setTimeout(() => { wrap.style.opacity = "0"; }, 7100);
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 7850);
  },
  putarHarimauSupercar: async function (userObj) {
    if (!window._tigerBlobUrl) {
      await window._preloadTigerFx();
window._pegasusDlPct = 0;
window._pegasusRingHtml = function (pct) {
  if (pct >= 100 || pct <= 0) return "👁️ Tes";
  const deg = Math.round((pct / 100) * 360);
  return `<span style="display:inline-flex;align-items:center;gap:4px;"><span style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:conic-gradient(#fde047 ${deg}deg, rgba(255,255,255,.18) 0deg);font-size:7.5px;font-weight:900;color:#fff;"><span style="width:13px;height:13px;border-radius:50%;background:#181526;display:flex;align-items:center;justify-content:center;">${pct}</span></span><span>${pct}%</span></span>`;
};
window._updatePegasusBadges = function (pct) {
  window._pegasusDlPct = pct;
  document.querySelectorAll("[onclick*=\"pratinjauEfek('e14')\"]").forEach(btn => { btn.innerHTML = window._pegasusRingHtml(pct); });
};
window._preloadPegasusFx = function () {
  if (window._pegasusBlobUrl) { window._updatePegasusBadges(100); return Promise.resolve(window._pegasusBlobUrl); }
  if (window._pegasusActiveJob) return window._pegasusActiveJob;
  const vidUrl = "pegasus_rose.mp4";
  window._pegasusActiveJob = (async () => {
    try {
      let blob = null;
      if ("caches" in window) { const cache = await caches.open("nora-fx-permanent-v3"); const hit = await cache.match(vidUrl); if (hit) blob = await hit.blob(); }
      if (!blob) {
        window._updatePegasusBadges(1);
        const res = await fetch(vidUrl); const total = Number(res.headers.get("content-length") || 0);
        if (res.body && total > 0) {
          const reader = res.body.getReader(), chunks = []; let got = 0;
          while (true) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; window._updatePegasusBadges(Math.min(99, Math.max(1, Math.round((got / total) * 100)))); }
          blob = new Blob(chunks, { type: "video/mp4" });
        } else { blob = await res.blob(); }
        if (blob && blob.size > 100000 && "caches" in window) { const c = await caches.open("nora-fx-permanent-v3"); await c.put(vidUrl, new Response(blob, { headers: { "Content-Type": "video/mp4" } })); }
      }
      if (blob && blob.size > 100000) { window._pegasusBlobUrl = URL.createObjectURL(blob); window._updatePegasusBadges(100); } else { window._updatePegasusBadges(0); }
    } catch (e) { window._updatePegasusBadges(0); } finally { window._pegasusActiveJob = null; }
    return window._pegasusBlobUrl || vidUrl;
  })();
  return window._pegasusActiveJob;
};
    }
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div"); wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:100vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:155px;background:linear-gradient(to bottom,rgba(10,5,14,.55) 0%,rgba(12,5,14,.85) 28%,rgba(12,5,14,.92) 100%);-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 7%,#000 78%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0%,#000 7%,#000 78%,transparent 100%);opacity:1;transition:opacity .65s ease;";

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Nora", grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
    const topUser = document.createElement("div");
    topUser.style.cssText = "position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;margin-bottom:2px;";
    topUser.innerHTML = `<div style="position:relative;width:116px;height:110px;display:flex;align-items:center;justify-content:center;margin-bottom:2px;">
        <svg viewBox="0 0 140 126" style="position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);z-index:3;pointer-events:none;overflow:visible;filter:drop-shadow(0 0 12px #ff6b00);">
          <defs><linearGradient id="tgGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff7ed"/><stop offset="45%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#dc2626"/></linearGradient></defs>
          <path d="M44 26 L52 10 L62 22 L70 6 L78 22 L88 10 L96 26 Z" fill="url(#tgGold)" stroke="#fde047" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M36 66 C12 56 8 30 26 24 C38 20 44 38 42 54 Z" fill="rgba(245,158,11,.28)" stroke="url(#tgGold)" stroke-width="2"/>
          <path d="M36 72 C14 80 16 102 32 102 C42 102 46 88 43 76 Z" fill="rgba(239,68,68,.26)" stroke="#fb923c" stroke-width="1.8"/>
          <path d="M104 66 C128 56 132 30 114 24 C102 20 96 38 98 54 Z" fill="rgba(245,158,11,.28)" stroke="url(#tgGold)" stroke-width="2"/>
          <path d="M104 72 C126 80 124 102 108 102 C98 102 94 88 97 76 Z" fill="rgba(239,68,68,.26)" stroke="#fb923c" stroke-width="1.8"/>
          <circle cx="70" cy="64" r="40" fill="none" stroke="url(#tgGold)" stroke-width="3"/>
          <circle cx="70" cy="64" r="44" fill="none" stroke="#fde047" stroke-width="1" stroke-dasharray="8 6"/>
        </svg>
        <div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #fde047;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 26px rgba(255,107,0,.85);">${nama[0]}</div>
      </div>
      <div style="background:linear-gradient(135deg,#1f0907,#3b110b);border:1.8px solid #f59e0b;border-radius:12px;padding:4px 22px;box-shadow:0 0 22px rgba(255,107,0,.75),inset 0 0 8px rgba(253,224,71,.35);">
        <span style="background:linear-gradient(90deg,#fff7ed,#fde047,#fb923c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:20px;letter-spacing:.7px;">${nama}</span>
      </div>`;
    wrap.appendChild(topUser);
    wrap.appendChild(window._noraBuatKotakMasuk(nama, "<img src=\x27tiger_thumb.jpg\x27 style=\x27width:100%;height:100%;object-fit:cover;\x27>", "linear-gradient(90deg,rgba(180,83,9,.92),rgba(153,27,27,.86) 68%,rgba(24,10,14,.35))", "#fde047", "rgba(251,146,60,.8)", 10.2));

    const vid = document.createElement("video");
    vid.src = window._tigerBlobUrl || "tiger_car.mp4"; vid.playsInline = true; vid.setAttribute("playsinline", "");
    vid.muted = false; vid.volume = 1.0;
    vid.style.cssText = "position:absolute;top:12%;left:0;width:100%;height:88%;object-fit:cover;object-position:center bottom;z-index:2;pointer-events:none;background:#000;transform:translateZ(0);will-change:transform;"; const vFade = document.createElement("div"); vFade.style.cssText = "position:absolute;top:12%;left:0;width:100%;height:88%;z-index:3;pointer-events:none;background:linear-gradient(to bottom,#0c0612 0%,rgba(12,6,18,.55) 10%,transparent 24%,transparent 86%,rgba(12,6,18,.88) 100%);"; wrap.appendChild(vFade);
    wrap.appendChild(vid); document.body.appendChild(wrap);
    vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); });
    const tutup = () => { wrap.style.opacity = "0"; setTimeout(() => { try { vid.pause(); } catch(e){} wrap.remove(); }, 650); };
    vid.onended = tutup; setTimeout(tutup, 10300);
  }
};
window.NORA_CANVAS_FX.putarPegasusMawar = async function (userObj) {
  if (!window._pegasusBlobUrl && window._preloadPegasusFx) await window._preloadPegasusFx();
  document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
  const wrap = document.createElement("div"); wrap.className = "nora-canvas-stage";
  wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:100vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:155px;background:linear-gradient(to bottom,rgba(14,8,22,.55) 0%,rgba(22,10,28,.84) 28%,rgba(14,8,20,.92) 100%);-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 7%,#000 78%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0%,#000 7%,#000 78%,transparent 100%);opacity:1;transition:opacity .65s ease;";
  const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
  const nama = (userObj && userObj.nama) || "Nora", grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
  const topUser = document.createElement("div"); topUser.style.cssText = "position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;margin-bottom:2px;";
  topUser.innerHTML = `<div style="position:relative;width:124px;height:112px;display:flex;align-items:center;justify-content:center;margin-bottom:2px;"><svg viewBox="0 0 140 126" style="position:absolute;inset:-10px -14px;width:calc(100% + 28px);height:calc(100% + 20px);z-index:3;pointer-events:none;overflow:visible;filter:drop-shadow(0 0 12px rgba(253,224,71,.65));"><defs><linearGradient id="pgGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff"/><stop offset="50%" stop-color="#fde68a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient><linearGradient id="pgWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="rgba(255,255,255,.88)"/><stop offset="100%" stop-color="rgba(253,230,138,.35)"/></linearGradient></defs><path d="M46 25 L54 11 L63 21 L70 7 L77 21 L86 11 L94 25 Z" fill="url(#pgGold)" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><path d="M35 64 C10 52 4 24 22 18 C34 14 42 34 41 52 Z" fill="url(#pgWing)" stroke="url(#pgGold)" stroke-width="1.8"/><path d="M35 70 C14 78 16 98 31 99 C40 100 44 86 42 74 Z" fill="rgba(244,63,94,.28)" stroke="#fda4af" stroke-width="1.6"/><path d="M105 64 C130 52 136 24 118 18 C106 14 98 34 99 52 Z" fill="url(#pgWing)" stroke="url(#pgGold)" stroke-width="1.8"/><path d="M105 70 C126 78 124 98 109 99 C100 100 96 86 98 74 Z" fill="rgba(244,63,94,.28)" stroke="#fda4af" stroke-width="1.6"/><circle cx="70" cy="64" r="40" fill="none" stroke="url(#pgGold)" stroke-width="2.6"/><circle cx="70" cy="64" r="44" fill="none" stroke="#fda4af" stroke-width="1" stroke-dasharray="7 5"/></svg><div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #fde68a;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 24px rgba(244,63,94,.65);">${nama[0]}</div></div><div style="background:linear-gradient(135deg,rgba(30,12,28,.9),rgba(56,16,42,.88));border:1.6px solid #fde68a;border-radius:12px;padding:4px 22px;box-shadow:0 0 20px rgba(244,63,94,.55),inset 0 0 8px rgba(253,230,138,.3);"><span style="background:linear-gradient(90deg,#ffffff,#fde68a,#fda4af);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:20px;letter-spacing:.7px;">${nama}</span></div>`;
  wrap.appendChild(topUser);
  wrap.appendChild(window._noraBuatKotakMasuk(nama, `<img src="pegasus_rose_thumb.jpg" style="width:100%;height:100%;object-fit:cover;">`, "linear-gradient(90deg,rgba(159,18,57,.9),rgba(88,28,135,.84) 68%,rgba(20,12,28,.35))", "#fde68a", "rgba(244,63,94,.75)", 9.2));
  const vid = document.createElement("video"); vid.src = window._pegasusBlobUrl || "pegasus_rose.mp4"; vid.playsInline = true; vid.setAttribute("playsinline", ""); vid.muted = false; vid.volume = 1.0;
  vid.style.cssText = "position:absolute;top:12%;left:0;width:100%;height:88%;object-fit:cover;object-position:center bottom;z-index:2;pointer-events:none;background:#000;transform:translateZ(0);will-change:transform;"; const vFade = document.createElement("div"); vFade.style.cssText = "position:absolute;top:12%;left:0;width:100%;height:88%;z-index:3;pointer-events:none;background:linear-gradient(to bottom,#0c0612 0%,rgba(12,6,18,.55) 10%,transparent 24%,transparent 86%,rgba(12,6,18,.88) 100%);"; wrap.appendChild(vFade);
  wrap.appendChild(vid); document.body.appendChild(wrap);
  vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); const u = () => { try { vid.muted = false; vid.volume = 1.0; } catch(e){} }; document.addEventListener("pointerdown", u, { once: true }); document.addEventListener("touchstart", u, { once: true }); });
  const tutup = () => { wrap.style.opacity = "0"; setTimeout(() => { try { vid.pause(); } catch(e){} wrap.remove(); }, 650); };
  let tmr = null;
  vid.onplaying = () => { if (!tmr) tmr = setTimeout(tutup, 10800); };
  vid.onended = () => { if (tmr) clearTimeout(tmr); tutup(); };
  setTimeout(() => { if (!tmr) tutup(); }, 13500);
};
window._tigerDlPct = 0;
window._tigerRingHtml = function (pct) {
  if (pct >= 100 || pct <= 0) return "👁️ Tes";
  const deg = Math.round((pct / 100) * 360);
  return `<span style="display:inline-flex;align-items:center;gap:4px;"><span style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:conic-gradient(#fde047 ${deg}deg, rgba(255,255,255,.18) 0deg);font-size:7.5px;font-weight:900;color:#fff;"><span style="width:13px;height:13px;border-radius:50%;background:#181526;display:flex;align-items:center;justify-content:center;">${pct}</span></span><span>${pct}%</span></span>`;
};
window._updateTigerBadges = function (pct) {
  window._tigerDlPct = pct;
  document.querySelectorAll("[onclick*=\"pratinjauEfek('e13')\"]").forEach(btn => {
    btn.innerHTML = window._tigerRingHtml(pct);
  });
};
window._preloadTigerFx = function () {
  if (window._tigerBlobUrl) { window._updateTigerBadges(100); return Promise.resolve(window._tigerBlobUrl); }
  if (window._tigerActiveJob) return window._tigerActiveJob;
  const vidUrl = "tiger_car.mp4";
  window._tigerActiveJob = (async () => {
    try {
      let blob = null;
      if ("caches" in window) {
        const cache = await caches.open("nora-fx-permanent-v3");
        const hit = await cache.match(vidUrl);
        if (hit) blob = await hit.blob();
      }
      if (!blob) {
        window._updateTigerBadges(1);
        const res = await fetch(vidUrl, { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const total = Number(res.headers.get("content-length")) || 1648000;
        if (res.body && res.body.getReader) {
          const reader = res.body.getReader();
          let loaded = 0; const chunks = [];
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value); loaded += value.length;
            window._updateTigerBadges(Math.min(99, Math.max(1, Math.round((loaded / total) * 100))));
          }
          blob = new Blob(chunks, { type: "video/mp4" });
        } else {
          blob = await res.blob();
        }
        if (blob && blob.size > 100000 && "caches" in window) {
          const c = await caches.open("nora-fx-permanent-v3");
          await c.put(vidUrl, new Response(blob, { headers: { "Content-Type": "video/mp4" } }));
        }
      }
      if (blob && blob.size > 100000) {
        window._tigerBlobUrl = URL.createObjectURL(blob);
        window._updateTigerBadges(100);
      } else {
        window._updateTigerBadges(0);
      }
    } catch (e) {
      window._updateTigerBadges(0);
    } finally {
      window._tigerActiveJob = null;
    }
    return window._tigerBlobUrl || vidUrl;
  })();
  return window._tigerActiveJob;
};
window._preloadTigerFx();


window._pegasusDlPct = 0;
window._pegasusRingHtml = function (pct) {
  if (pct >= 100 || pct <= 0) return "👁️ Tes";
  const deg = Math.round((pct / 100) * 360);
  return `<span style="display:inline-flex;align-items:center;gap:4px;"><span style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:conic-gradient(#fde047 ${deg}deg, rgba(255,255,255,.18) 0deg);font-size:7.5px;font-weight:900;color:#fff;"><span style="width:13px;height:13px;border-radius:50%;background:#181526;display:flex;align-items:center;justify-content:center;">${pct}</span></span><span>${pct}%</span></span>`;
};
window._updatePegasusBadges = function (pct) {
  window._pegasusDlPct = pct;
  document.querySelectorAll("button").forEach(btn => { const oc = btn.getAttribute("onclick") || ""; if (oc.includes("pratinjauEfek") && oc.includes("e14")) btn.innerHTML = window._pegasusRingHtml(pct); });
};
window._preloadPegasusFx = function () {
  if (window._pegasusBlobUrl) { window._updatePegasusBadges(100); return Promise.resolve(window._pegasusBlobUrl); }
  if (window._pegasusActiveJob) return window._pegasusActiveJob;
  const vidUrl = "pegasus_rose.mp4";
  window._pegasusActiveJob = (async () => {
    try {
      let blob = null;
      if ("caches" in window) { const cache = await caches.open("nora-fx-permanent-v3"); const hit = await cache.match(vidUrl); if (hit) blob = await hit.blob(); }
      if (!blob) {
        window._updatePegasusBadges(1);
        const res = await fetch(vidUrl); const total = Number(res.headers.get("content-length")) || 3016468;
        if (res.body && res.body.getReader) {
          const reader = res.body.getReader(), chunks = []; let got = 0;
          while (true) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; window._updatePegasusBadges(Math.min(99, Math.max(1, Math.round((got / total) * 100)))); }
          blob = new Blob(chunks, { type: "video/mp4" });
        } else { blob = await res.blob(); }
        if (blob && blob.size > 100000 && "caches" in window) { const c = await caches.open("nora-fx-permanent-v3"); await c.put(vidUrl, new Response(blob, { headers: { "Content-Type": "video/mp4" } })); }
      }
      if (blob && blob.size > 100000) { window._pegasusBlobUrl = URL.createObjectURL(blob); window._updatePegasusBadges(100); } else { window._updatePegasusBadges(0); }
    } catch (e) { window._updatePegasusBadges(0); } finally { window._pegasusActiveJob = null; }
    return window._pegasusBlobUrl || vidUrl;
  })();
  return window._pegasusActiveJob;
};