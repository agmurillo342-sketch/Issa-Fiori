(() => {
  "use strict";
  const welcome = document.getElementById("welcome");
  const reveal = document.getElementById("revealScreen");
  const canvas = document.getElementById("heartCanvas");
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  const field = document.querySelector(".petal-field");
  const TAU = Math.PI * 2;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0, height = 0, dpr = 1;
  let particles = [], sprites = [];
  let started = false, paused = false, raf = 0, formedAt = 0;

  function makeWordSprite(color, glow) {
    const sprite = document.createElement("canvas");
    sprite.width = 184;
    sprite.height = 52;
    const sctx = sprite.getContext("2d");
    sctx.clearRect(0, 0, sprite.width, sprite.height);
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.font = "italic 31px Georgia, 'Times New Roman', serif";
    sctx.shadowColor = glow;
    sctx.shadowBlur = 12;
    const grad = sctx.createLinearGradient(24, 8, 160, 44);
    grad.addColorStop(0, "#fff1ff");
    grad.addColorStop(.45, color);
    grad.addColorStop(1, "#c57aff");
    sctx.fillStyle = grad;
    sctx.fillText("Daniela", 92, 27);
    return sprite;
  }

  function heartPoint(t) {
    const sn = Math.sin(t), cs = Math.cos(t);
    return {
      x: 16 * sn * sn * sn / 18,
      y: -(13 * cs - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) / 18
    };
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = rect.width;
    height = rect.height;
    const mobile = width < 700;
    dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.55);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    makeParticles();
    if (started && !paused) formedAt = performance.now();
  }

  function makeParticles() {
    const count = Math.max(280, Math.min(460, Math.round(width * height / 360)));
    const spread = Math.max(width, height);
    particles = new Array(count);
    for (let i = 0; i < count; i++) {
      const t = Math.random() * TAU;
      const edge = heartPoint(t);
      const fill = Math.sqrt(Math.random()) * .985;
      const depth = Math.sqrt(Math.max(.08, 1 - fill * fill));
      const angle = Math.random() * TAU;
      const distance = spread * (.46 + Math.random() * .42);
      particles[i] = {
        x0: Math.cos(angle) * distance,
        y0: Math.sin(angle) * distance * .78,
        z0: (Math.random() - .5) * 260,
        tx: edge.x * fill * 158,
        ty: edge.y * fill * 150,
        tz: (Math.random() - .5) * 78 * depth,
        phase: Math.random() * TAU,
        angle,
        delay: Math.random() * .82,
        w: 43 + Math.random() * 19,
        h: 12 + Math.random() * 5,
        alpha: .66 + Math.random() * .34,
        sprite: i % 3
      };
    }
  }

  function drawHalo(scale, pulse) {
    const radius = Math.min(width, height) * .38;
    const halo = ctx.createRadialGradient(width/2, height*.51, 3, width/2, height*.51, radius);
    halo.addColorStop(0, "rgba(196,76,255," + (.16 + pulse*.08) + ")");
    halo.addColorStop(.48, "rgba(131,42,202,.09)");
    halo.addColorStop(1, "rgba(131,42,202,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);
  }

  function drawOrbit(time) {
    ctx.save();
    ctx.translate(width/2, height*.51);
    ctx.rotate(time * .12);
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.min(width*.43, 230), Math.min(height*.31, 170), -.24, 0, TAU);
    ctx.strokeStyle = "rgba(217,139,255,.2)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 10]);
    ctx.stroke();
    ctx.restore();
  }

  function drawHeartEdge(scale, rotY, rotX, time) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    ctx.beginPath();
    for (let i = 0; i <= 96; i++) {
      const point = heartPoint((i / 96) * TAU);
      const x = point.x * 158, y = point.y * 150, z = 0;
      const rx = x * cy - z * sy;
      const rz = x * sy + z * cy;
      const ry = y * cx - rz * sx;
      const rz2 = y * sx + rz * cx;
      const perspective = 510 / (510 + rz2);
      const px = width/2 + rx * scale * perspective;
      const py = height*.51 + ry * scale * perspective;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    const edge = ctx.createLinearGradient(width*.25, height*.25, width*.76, height*.8);
    edge.addColorStop(0, "rgba(255,207,255,.12)");
    edge.addColorStop(.45, "rgba(250,139,255,.78)");
    edge.addColorStop(1, "rgba(173,85,255,.3)");
    ctx.strokeStyle = edge;
    ctx.lineWidth = 1.35;
    ctx.globalAlpha = .62 + Math.sin(time*2)*.09;
    ctx.shadowColor = "#d95cff";
    ctx.shadowBlur = 17;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }

  function drawParticles(time, scale, rotY, rotX, formation) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const local = Math.max(0, Math.min(1, (time - p.delay) / 3.05));
      const eased = local * local * (3 - 2 * local);
      const swirl = (1 - eased) * (34 + Math.max(width, height) * .035);
      const spin = p.angle + time * (1.65 + p.phase*.04);
      const float = Math.sin(time*1.65 + p.phase) * (1.2 * eased);
      const x = p.x0 + (p.tx - p.x0) * eased + Math.cos(spin) * swirl;
      const y = p.y0 + (p.ty - p.y0) * eased + Math.sin(spin) * swirl + float;
      const z = p.z0 + (p.tz - p.z0) * eased + Math.sin(spin*.72) * swirl*.22;

      const rx = x * cy - z * sy;
      const rz = x * sy + z * cy;
      const ry = y * cx - rz * sx;
      const rz2 = y * sx + rz * cx;
      const perspective = 510 / (510 + rz2);
      const px = width/2 + rx * scale * perspective;
      const py = height*.51 + ry * scale * perspective;
      const depth = Math.max(0, Math.min(1, (rz2 + 80) / 160));
      const pulseSize = .96 + formation * .04;
      const dw = p.w * scale * perspective * pulseSize;
      const dh = p.h * scale * perspective * pulseSize;
      ctx.globalAlpha = p.alpha * (.62 + depth*.32) * (.35 + eased*.65);
      ctx.drawImage(sprites[p.sprite], px - dw/2, py - dh/2, dw, dh);
    }
    ctx.globalAlpha = 1;
  }

  function drawSparkles(time, scale) {
    for (let i = 0; i < 22; i++) {
      const a = i * 2.399963;
      const radius = Math.min(width, height) * (.34 + .035*Math.sin(time*.8 + i));
      const x = width/2 + Math.cos(a + time*.045) * radius;
      const y = height*.51 + Math.sin(a + time*.045) * radius * .78;
      const twinkle = .28 + .55 * Math.pow((Math.sin(time*2.2 + i*1.7)+1)/2, 5);
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = i%3 === 0 ? "#fff0ff" : "#d78bff";
      ctx.beginPath();
      ctx.arc(x, y, i%4===0 ? 1.8 : 1.05, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function render(now) {
    if (!started || paused) return;
    const elapsed = (now - formedAt) / 1000;
    const formation = Math.min(1, elapsed / 3.85);
    const beatA = Math.pow(Math.max(0, Math.cos(elapsed * TAU * .94)), 12);
    const beatB = .48 * Math.pow(Math.max(0, Math.cos((elapsed-.17) * TAU * .94)), 15);
    const pulse = beatA + beatB;
    const scale = Math.min(width/360, height/340) * 1.08 * (1 + .043*pulse);
    const rotY = Math.sin(elapsed*.42) * .22;
    const rotX = -.105 + Math.sin(elapsed*.3) * .035;

    ctx.clearRect(0, 0, width, height);
    drawHalo(scale, pulse);
    drawOrbit(elapsed);
    drawHeartEdge(scale, rotY, rotX, elapsed);
    drawParticles(elapsed, scale, rotY, rotX, formation);
    drawSparkles(elapsed, scale);
    raf = requestAnimationFrame(render);
  }

  function begin() {
    if (started) return;
    started = true;
    welcome.classList.add("leaving");
    reveal.classList.add("active");
    reveal.setAttribute("aria-hidden", "false");
    window.setTimeout(() => {
      welcome.style.display = "none";
      resizeCanvas();
      formedAt = performance.now();
      raf = requestAnimationFrame(render);
    }, prefersReducedMotion ? 80 : 420);
  }

  function replay() {
    if (!started) return;
    cancelAnimationFrame(raf);
    makeParticles();
    formedAt = performance.now();
    paused = false;
    raf = requestAnimationFrame(render);
  }

  document.getElementById("startButton").addEventListener("click", begin);
  document.getElementById("replayButton").addEventListener("click", replay);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      paused = true;
      cancelAnimationFrame(raf);
    } else if (started && paused) {
      paused = false;
      formedAt = performance.now() - 3850;
      raf = requestAnimationFrame(render);
    }
  });

  window.addEventListener("resize", () => {
    if (!started) return;
    resizeCanvas();
  }, { passive: true });

  const symbols = ["♡", "✧", "❀", "♥"];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.textContent = symbols[i % symbols.length];
    el.style.left = (Math.random()*100) + "%";
    el.style.animationDelay = (-Math.random()*18) + "s";
    el.style.animationDuration = (13 + Math.random()*14) + "s";
    el.style.fontSize = (10 + Math.random()*10) + "px";
    field.appendChild(el);
  }

  sprites = [
    makeWordSprite("#ffb5ed", "#e45bff"),
    makeWordSprite("#e3b4ff", "#ad5cff"),
    makeWordSprite("#fff0ff", "#ed8cff")
  ];
})();