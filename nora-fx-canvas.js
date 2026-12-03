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
      <div style="background:rgba(6,12,30,.85);backdrop-filter:blur(8px);border:2px solid #fde047;border-radius:14px;padding:4px 20px;box-shadow:0 0 24px rgba(0,234,255,.55),inset 0 0 12px rgba(56,189,248,.35);">
        <span class="nb-name-glow" style="font-weight:900;font-size:21px;letter-spacing:.6px;">${nama}</span>
      </div>`;
    wrap.appendChild(topUser);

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
    wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:90vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:86px;background:radial-gradient(ellipse at 50% 46%,rgba(36,16,29,.92) 0%,rgba(16,8,18,.82) 55%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 68%,transparent 100%);mask-image:linear-gradient(to bottom,#000 68%,transparent 100%);opacity:1;transition:opacity .7s ease;";
    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd", grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
    let pSvg = "";
    for (let k = 0; k < 12; k++) pSvg += `<path d="M70 11 C61 26 61 42 70 50 C79 42 79 26 70 11 Z" fill="rgba(255,175,200,.34)" stroke="#ffd28a" stroke-width="1.6" transform="rotate(${k*30} 70 64)"/>`;
    const topUser = document.createElement("div"); topUser.style.cssText = "position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;margin-bottom:-42px;";
    topUser.innerHTML = `<div style="position:relative;width:122px;height:122px;display:flex;align-items:center;justify-content:center;margin-bottom:2px;"><svg viewBox="0 0 140 128" style="position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);z-index:3;pointer-events:none;overflow:visible;filter:drop-shadow(0 0 10px #ff9ec7);">${pSvg}<circle cx="70" cy="64" r="39" fill="none" stroke="#ffd28a" stroke-width="2.4"/></svg><div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #ffd28a;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 24px rgba(255,175,200,.65);">${nama[0]}</div></div><div style="background:rgba(24,10,22,.88);backdrop-filter:blur(8px);border:2px solid #ffd28a;border-radius:14px;padding:4px 20px;box-shadow:0 0 24px rgba(255,158,199,.6);"><span style="background:linear-gradient(90deg,#fff5e1,#ffd28a,#ff9ec7,#fde047);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:21px;letter-spacing:.6px;">${nama}</span></div>`;
    wrap.appendChild(topUser);
    const canvas = document.createElement("canvas"); canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"; wrap.appendChild(canvas); document.body.appendChild(wrap);
    const ctx = canvas.getContext("2d"), W = canvas.width = 440, H = canvas.height = 720, cx = W * 0.5, cy = H * 0.67, scale = Math.min(W, H) / 620;
    const glowCanvas = document.createElement("canvas"); glowCanvas.width = 220; glowCanvas.height = 360; const glowCtx = glowCanvas.getContext("2d"); glowCtx.setTransform(0.5, 0, 0, 0.5, 0, 0);
    let bloom = 0, t = 0, rafId = null;
    const dust = Array.from({ length: 75 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random()*2.2, speedY: 0.0005 + Math.random()*0.001, drift: Math.random()*6.28, alpha: 0.2 + Math.random()*0.55 }));
    const drawCurve = (c, pts, w, col, a) => { c.save(); c.beginPath(); c.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x+pts[i+1].x)*0.5, (pts[i].y+pts[i+1].y)*0.5); c.lineTo(pts[pts.length-1].x, pts[pts.length-1].y); c.strokeStyle = col; c.globalAlpha = a; c.lineWidth = w; c.lineCap = "round"; c.stroke(); c.restore(); };
    const drawVines = (c, isG) => {
      const a = isG ? 0.35 : (0.88 - bloom * 0.35), rX = 205 * scale, rY = 195 * scale, twigs = [7, 13, 19, 24];
      for (const dir of [-1, 1]) for (let v = 0; v < 3; v++) {
        const pts = [];
        for (let i = 0; i <= 28; i++) { const u = i / 28, ang = Math.PI*0.5 - dir*(u*(Math.PI*0.58 + v*0.09)), wv = Math.sin(u*Math.PI*3 + v*1.7 + t*1.1)*(10 + v*5)*scale; pts.push({ x: cx + Math.cos(ang)*(rX + v*14*scale) + dir*wv*0.5, y: (cy - 25*scale) - Math.sin(ang)*(rY + v*10*scale) + wv*0.4 }); }
        drawCurve(c, pts, (3.2 - v*0.7)*scale, v === 0 ? "#ffd28a" : "#e89d4c", a*(1 - v*0.2));
        for (const idx of twigs) { const b = pts[idx], twA = (-Math.PI*0.5) + dir*(0.45 + ((idx+v)%3)*0.28) + Math.sin(t*1.4 + idx)*0.06, twL = (24 + ((idx*7 + v*11)%26))*scale; drawCurve(c, [b, { x: b.x + Math.cos(twA)*twL*0.55, y: b.y + Math.sin(twA)*twL*0.55 - 6*scale }, { x: b.x + Math.cos(twA)*twL, y: b.y + Math.sin(twA)*twL + Math.cos(t*1.6 + idx)*5*scale }], 1.4*scale, "#ffcf86", a*0.75); }
      }
    };
    const drawPetal = (c, o, isG) => {
      c.save(); c.translate(cx, cy); c.rotate(o.angle); const tx = Math.sin(o.curve)*o.len*0.22, ty = -o.len;
      c.beginPath(); c.moveTo(0, 4*scale); c.bezierCurveTo(-o.wid, -o.len*0.28, -o.wid*0.92, -o.len*0.76, tx, ty); c.bezierCurveTo(o.wid*0.92 + tx*0.2, -o.len*0.76, o.wid, -o.len*0.28, 0, 4*scale); c.closePath();
      if (isG) { c.fillStyle = "rgba(255,165,195,0.22)"; c.fill(); c.restore(); return; }
      const g = c.createLinearGradient(0, 0, 0, -o.len); g.addColorStop(0, "rgba(255,222,195,0.72)"); g.addColorStop(0.3, "rgba(255,165,190,0.34)"); g.addColorStop(0.75, o.tint); g.addColorStop(1, "rgba(255,232,242,0.55)");
      c.fillStyle = g; c.fill(); c.save(); c.clip();
      for (let i = 1; i <= 5; i++) { const f = i/6 - 0.5; c.beginPath(); c.moveTo(f*o.wid*0.4, 0); c.quadraticCurveTo(f*o.wid*1.3, -o.len*0.5, tx + f*o.wid*0.25, ty + o.len*0.08); c.strokeStyle = "rgba(255,240,246,0.24)"; c.lineWidth = 0.8*scale; c.stroke(); }
      c.restore(); c.strokeStyle = "rgba(255,236,244,0.88)"; c.lineWidth = 1.35*scale; c.stroke(); c.restore();
    };
    const drawLotus = (c, isG) => {
      const br = Math.sin(t*1.9)*0.025*bloom;
      if (!isG) {
        const cG = c.createRadialGradient(cx, cy - 28*scale, 2, cx, cy - 28*scale, 76*scale); cG.addColorStop(0, "rgba(255,245,225,0.75)"); cG.addColorStop(0.45, "rgba(255,165,185,0.25)"); cG.addColorStop(1, "rgba(255,120,160,0)"); c.fillStyle = cG; c.beginPath(); c.arc(cx, cy - 28*scale, 76*scale, 0, Math.PI*2); c.fill();
        const sG = c.createLinearGradient(cx, cy, cx, cy + 165*scale); sG.addColorStop(0, "#ffd28a"); sG.addColorStop(0.5, "#8c6239"); sG.addColorStop(1, "rgba(20,12,8,0)"); c.fillStyle = sG; c.fillRect(cx - 3.5*scale, cy, 7*scale, 165*scale);
      }
      for (let i = 0; i < 8; i++) { const s = i%2===0?1:-1, tr = Math.floor(i/2)+1; drawPetal(c, { angle:(0.09+bloom*0.33+br)*tr*s, len:(132+bloom*46-tr*6)*scale, wid:(36+bloom*11)*scale, curve:0.28*s, tint:"rgba(235,125,175,0.22)" }, isG); }
      for (let i = 0; i < 6; i++) { const s = i%2===0?1:-1, tr = Math.floor(i/2)+0.6; drawPetal(c, { angle:(0.06+bloom*0.24+br*0.7)*tr*s, len:(140+bloom*35-tr*5)*scale, wid:(34+bloom*8)*scale, curve:0.18*s, tint:"rgba(255,150,190,0.26)" }, isG); }
      [-1, 0, 1].forEach(off => drawPetal(c, { angle:off*(0.03+bloom*0.14), len:(144+bloom*22)*scale, wid:30*scale, curve:off*0.08, tint:"rgba(255,185,205,0.3)" }, isG));
    };
    const animate = () => {
      t += 0.018; if (bloom < 1) bloom = Math.min(1, bloom + 0.012); ctx.clearRect(0, 0, W, H);
      for (const p of dust) { p.y -= p.speedY; p.drift += 0.015; if (p.y < -0.05) p.y = 1.05; ctx.beginPath(); ctx.arc(p.x*W + Math.sin(p.drift)*14*scale, p.y*H, p.r*scale, 0, Math.PI*2); ctx.fillStyle = `rgba(255,218,175,${p.alpha*(0.6+0.4*Math.sin(t*2.5+p.drift*2))})`; ctx.fill(); }
      glowCtx.clearRect(0, 0, W, H); drawVines(glowCtx, true); drawLotus(glowCtx, true);
      ctx.save(); ctx.filter = "blur(10px)"; ctx.globalCompositeOperation = "lighter"; ctx.drawImage(glowCanvas, 0, 0, W, H); ctx.restore();
      drawVines(ctx, false); drawLotus(ctx, false); rafId = requestAnimationFrame(animate);
    };
    animate(); setTimeout(() => { wrap.style.opacity = "0"; }, 7100); setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 7850);
  }
};
