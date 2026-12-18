import React, { useEffect, useRef, useState } from 'react';
import { CONTENT, SPEED_STEPS } from '../data/content';
import type { Language, ViewId } from '../types/resume';

interface TrigCanvasBackgroundProps {
  activeView: ViewId;
  isPlaying: boolean;
  speedIndex: number;
  lang: Language;
  simHidden: boolean;
  bigBangTriggerRef: React.MutableRefObject<((now: number) => void) | null>;
  showToast: (msg: string) => void;
}

const GLB_VIEWER_URL = 'https://binootto.github.io/glbviewer3d/';

export const TrigCanvasBackground: React.FC<TrigCanvasBackgroundProps> = ({
  activeView,
  isPlaying,
  speedIndex,
  lang,
  simHidden,
  bigBangTriggerRef,
  showToast,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shipBtnRef = useRef<HTMLButtonElement | null>(null);
  const [isLandingUi, setIsLandingUi] = useState(false);

  const isHomeView = activeView === 'home';

  const simRef = useRef({
    isPlaying,
    speedIndex,
    lang,
    isHomeView,
  });

  useEffect(() => {
    simRef.current.isPlaying = isPlaying;
    simRef.current.speedIndex = speedIndex;
    simRef.current.lang = lang;
    simRef.current.isHomeView = isHomeView;
  }, [isPlaying, speedIndex, lang, isHomeView]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number | null = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let orbitPhase = 0;
    let lastTimestamp = 0;
    let lastLandingFlag = false;

    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    interface Star {
      x: number;
      y: number;
      radius: number;
      depth: number;
      alpha: number;
      twinkleSpeed: number;
      twinklePhase: number;
      color: string;
      burstVx: number;
      burstVy: number;
    }

    interface ShootingStar {
      x: number;
      y: number;
      vx: number;
      vy: number;
      length: number;
      born: number;
      life: number;
    }

    interface BigBangParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      drag: number;
      trail: number;
    }

    interface BigBangState {
      started: number;
      duration: number;
      originX: number;
      originY: number;
      particles: BigBangParticle[];
    }

    interface PlanetChunk {
      x: number;
      y: number;
      vx: number;
      vy: number;
      rot: number;
      vRot: number;
      color: string;
      glow: string;
      vertices: { x: number; y: number }[];
    }

    interface PlanetEmber {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
    }

    interface PlanetExplosion {
      started: number;
      duration: number;
      chunks: PlanetChunk[];
      embers: PlanetEmber[];
    }

    interface LandingAttempt {
      started: number;
      duration: number;
      startX: number;
      startY: number;
      startHeading: number;
      redirected: boolean;
    }

    let starField: Star[] = [];
    const shootingStars: ShootingStar[] = [];
    let nextShootingStarAt = 1600;
    let bigBangState: BigBangState | null = null;
    let planetExplosion: PlanetExplosion | null = null;
    let landingAttempt: LandingAttempt | null = null;
    let currentShipPos = { x: 0, y: 0, heading: 0 };

    function getLayoutMetrics() {
      const isDesktop = width >= 860;
      const isCompactPhone = width < 480;
      const centerX = isDesktop ? width * 0.72 : width * 0.5;
      const centerY = isDesktop
        ? height * 0.52
        : isCompactPhone
          ? height * 0.66
          : height * 0.64;
      const baseRadius = isDesktop
        ? Math.min(width * 0.16, height * 0.25, 165)
        : Math.min(width * 0.25, height * 0.165, 112);
      const jupiterRadius = Math.max(46, baseRadius * 0.58);

      return {
        isDesktop,
        centerX,
        centerY,
        jupiterRadius,
      };
    }

    function triggerPlanetExplosion(now: number, originX: number, originY: number, planetRadius: number) {
      const chunkPalette = ['#9a3412', '#c2410c', '#d97706', '#f59e0b', '#fde68a', '#78350f'];
      const chunks: PlanetChunk[] = [];
      const embers: PlanetEmber[] = [];

      for (let i = 0; i < 42; i++) {
        const angle = (i / 42) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const speed = 110 + Math.random() * 320;
        const size = Math.max(5, planetRadius * (0.14 + Math.random() * 0.18));
        const vertexCount = 5 + Math.floor(Math.random() * 3);
        const vertices: { x: number; y: number }[] = [];

        for (let v = 0; v < vertexCount; v++) {
          const va = (v / vertexCount) * Math.PI * 2;
          const vr = size * (0.62 + Math.random() * 0.52);
          vertices.push({ x: Math.cos(va) * vr, y: Math.sin(va) * vr });
        }

        chunks.push({
          x: originX + Math.cos(angle) * planetRadius * 0.35,
          y: originY + Math.sin(angle) * planetRadius * 0.35,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          color: chunkPalette[i % chunkPalette.length],
          glow: i % 2 === 0 ? '#f97316' : '#fbbf24',
          vertices,
        });
      }

      for (let i = 0; i < 130; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 165 + Math.random() * 450;
        embers.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + Math.random() * 3.4,
          color: Math.random() > 0.35 ? '#fb923c' : '#fde68a',
        });
      }

      planetExplosion = {
        started: now,
        duration: 4600,
        chunks,
        embers,
      };
    }

    function triggerBigBang(now: number) {
      const { centerX, centerY, jupiterRadius } = getLayoutMetrics();
      const originX = centerX || width * 0.5;
      const originY = centerY || height * 0.5;
      const palette = ['#ffffff', '#00f0ff', '#00ff88', '#ff007f', '#ffd166', '#a855f7'];
      const particles: BigBangParticle[] = [];

      triggerPlanetExplosion(now, originX, originY, jupiterRadius);

      for (let i = 0; i < 240; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 140 + Math.pow(Math.random(), 0.7) * Math.max(width, height) * 1.15;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.4 + Math.random() * 3.4,
          color: palette[Math.floor(Math.random() * palette.length)],
          drag: 0.965 + Math.random() * 0.025,
          trail: 10 + Math.random() * 24,
        });
      }

      bigBangState = {
        started: now,
        duration: 3400,
        originX,
        originY,
        particles,
      };

      for (let i = 0; i < starField.length; i++) {
        const s = starField[i];
        const dx = s.x - originX;
        const dy = s.y - originY;
        const dist = Math.hypot(dx, dy) || 1;
        s.burstVx = (dx / dist) * (90 + Math.random() * 240) * s.depth;
        s.burstVy = (dy / dist) * (90 + Math.random() * 240) * s.depth;
      }

      document.body.classList.remove('big-bang-shake');
      void document.body.offsetWidth;
      document.body.classList.add('big-bang-shake');
      showToast(CONTENT[simRef.current.lang].toastBigBang);
    }

    bigBangTriggerRef.current = triggerBigBang;

    function startJupiterLandingAttempt() {
      if (landingAttempt) return;
      const now = performance.now();
      landingAttempt = {
        started: now,
        duration: 2150,
        startX: currentShipPos.x,
        startY: currentShipPos.y,
        startHeading: currentShipPos.heading,
        redirected: false,
      };
      const entryMessages: Record<Language, string> = {
        en: 'Initiating Jupiter landing sequence... Atmospheric entry!',
        pt: 'Iniciando pouso em Júpiter... Preparando entrada na atmosfera!',
        fr: 'Atterrissage sur Jupiter amorcé... Entrée atmosphérique !',
        it: 'Atterraggio su Giove avviato... Ingresso in atmosfera!',
        de: 'Landesequenz auf Jupiter eingeleitet... Atmosphäreneintritt!',
      };
      showToast(entryMessages[simRef.current.lang]);
    }

    (window as unknown as { __triggerJupiterLanding?: () => void }).__triggerJupiterLanding =
      startJupiterLandingAttempt;

    function initStarField() {
      const starCount = Math.min(480, Math.max(180, Math.floor((width * height) / 4800)));
      const tints = ['#ffffff', '#e0f2fe', '#bae6fd', '#ddd6fe', '#fbcfe8', '#bbf7d0'];
      starField = [];

      for (let i = 0; i < starCount; i++) {
        const depth = 0.15 + Math.random() * 0.85;
        starField.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: depth > 0.78 ? 1.3 + Math.random() * 1.1 : 0.45 + Math.random() * 0.95,
          depth,
          alpha: 0.25 + Math.random() * 0.75,
          twinkleSpeed: 0.8 + Math.random() * 2.6,
          twinklePhase: Math.random() * Math.PI * 2,
          color: tints[Math.floor(Math.random() * tints.length)],
          burstVx: 0,
          burstVy: 0,
        });
      }
    }

    function spawnShootingStar(now: number) {
      const startX = width * (0.1 + Math.random() * 0.85);
      const startY = height * (0.04 + Math.random() * 0.42);
      const angle = Math.PI * (0.68 + Math.random() * 0.16);
      const speed = 780 + Math.random() * 520;

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 95 + Math.random() * 90,
        born: now,
        life: 650 + Math.random() * 450,
      });
    }

    function drawSpacecraft(
      x: number,
      y: number,
      headingAngle: number,
      scale = 1,
      timeSec = 0,
      retroThrust = 0,
      reentryHeat = 0
    ) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(headingAngle);
      ctx.scale(scale, scale);

      const flameBoost = 1 + retroThrust * 1.45;
      const flamePulse = (0.78 + 0.34 * Math.sin(timeSec * 32)) * flameBoost;
      const flameColor = retroThrust > 0.2 ? '#f59e0b' : 'rgba(0, 240, 255, 0.9)';

      // Reentry plasma bow shock when descending into Jupiter's atmosphere
      if (reentryHeat > 0.05) {
        const plasmaGrad = ctx.createRadialGradient(14, 0, 2, 14, 0, 26);
        plasmaGrad.addColorStop(0, `rgba(255, 251, 235, ${0.92 * reentryHeat})`);
        plasmaGrad.addColorStop(0.45, `rgba(249, 115, 22, ${0.72 * reentryHeat})`);
        plasmaGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.fillStyle = plasmaGrad;
        ctx.beginPath();
        ctx.arc(14, 0, 26, -Math.PI * 0.55, Math.PI * 0.55);
        ctx.fill();
      }

      // Thruster plumes
      [-3.1, 3.1].forEach((offsetY) => {
        const flameGrad = ctx.createLinearGradient(-26 * flamePulse, offsetY, -6, offsetY);
        flameGrad.addColorStop(0, 'rgba(0, 240, 255, 0)');
        flameGrad.addColorStop(0.5, flameColor);
        flameGrad.addColorStop(1, '#ffffff');
        ctx.fillStyle = flameGrad;
        ctx.beginPath();
        ctx.moveTo(-6, offsetY - 2.0);
        ctx.lineTo(-26 * flamePulse, offsetY);
        ctx.lineTo(-6, offsetY + 2.0);
        ctx.closePath();
        ctx.fill();
      });

      // Swept wings
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(4, -5);
      ctx.lineTo(-11, -15);
      ctx.lineTo(-13.5, -11.5);
      ctx.lineTo(-5.5, -4);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(4, 5);
      ctx.lineTo(-11, 15);
      ctx.lineTo(-13.5, 11.5);
      ctx.lineTo(-5.5, 4);
      ctx.closePath();
      ctx.fill();

      // Wingtip navigation beacons
      const strobeAlpha = 0.45 + 0.55 * Math.sin(timeSec * 12);
      ctx.fillStyle = retroThrust > 0.2 ? '#fbbf24' : '#00f0ff';
      ctx.globalAlpha = strobeAlpha;
      ctx.beginPath();
      ctx.arc(-11.8, -13.2, 1.5, 0, Math.PI * 2);
      ctx.arc(-11.8, 13.2, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Fuselage hull
      ctx.shadowColor = retroThrust > 0.2 ? 'rgba(245, 158, 11, 0.9)' : 'rgba(0, 240, 255, 0.85)';
      ctx.shadowBlur = 16;
      const hullGrad = ctx.createLinearGradient(-10, 0, 18, 0);
      hullGrad.addColorStop(0, '#94a3b8');
      hullGrad.addColorStop(0.5, '#f8fafc');
      hullGrad.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = hullGrad;
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(2.5, -6);
      ctx.lineTo(-8, -4.8);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-8, 4.8);
      ctx.lineTo(2.5, 6);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      // Accent stripes & cockpit canopy
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-5.5, -3.5);
      ctx.lineTo(9, -1.3);
      ctx.moveTo(-5.5, 3.5);
      ctx.lineTo(9, 1.3);
      ctx.stroke();

      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.ellipse(4.8, 0, 5.2, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.ellipse(5.8, -0.5, 2.4, 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.restore();
    }

    function drawHudCallout(
      cx: number,
      cy: number,
      text: string,
      borderColor: string,
      alpha: number
    ) {
      if (!ctx || alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      const metrics = ctx.measureText(text);
      const padX = 10;
      const boxW = metrics.width + padX * 2;
      const boxH = 24;
      const x = cx - boxW / 2;
      const y = cy - boxH / 2;
      const r = 7;

      ctx.shadowColor = borderColor;
      ctx.shadowBlur = 12;
      ctx.fillStyle = 'rgba(9, 14, 28, 0.92)';
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + boxW - r, y);
      ctx.quadraticCurveTo(x + boxW, y, x + boxW, y + r);
      ctx.lineTo(x + boxW, y + boxH - r);
      ctx.quadraticCurveTo(x + boxW, y + boxH, x + boxW - r, y + boxH);
      ctx.lineTo(x + r, y + boxH);
      ctx.quadraticCurveTo(x, y + boxH, x, y + boxH - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, cx, cy + 0.5);
      ctx.restore();
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStarField();
    }

    function renderScene(timestamp: number) {
      if (!ctx) return;
      if (!lastTimestamp) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;
      const timeSec = timestamp * 0.001;

      parallaxX += (targetParallaxX - parallaxX) * 0.06;
      parallaxY += (targetParallaxY - parallaxY) * 0.06;

      if (simRef.current.isPlaying) {
        orbitPhase += dt * 0.72 * SPEED_STEPS[simRef.current.speedIndex];
      }

      ctx.clearRect(0, 0, width, height);

      // Starfield
      for (let i = 0; i < starField.length; i++) {
        const s = starField[i];
        if (s.burstVx || s.burstVy) {
          s.x = (s.x + s.burstVx * dt + width) % width;
          s.y = (s.y + s.burstVy * dt + height) % height;
          s.burstVx *= 0.96;
          s.burstVy *= 0.96;
          if (Math.abs(s.burstVx) < 0.5 && Math.abs(s.burstVy) < 0.5) {
            s.burstVx = 0;
            s.burstVy = 0;
          }
        }
        const sx = (s.x + parallaxX * 26 * s.depth + width) % width;
        const sy = (s.y + parallaxY * 26 * s.depth + height) % height;
        const twinkle = 0.65 + 0.35 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Big Bang burst
      if (bigBangState) {
        const bbElapsed = timestamp - bigBangState.started;
        const bbProgress = bbElapsed / bigBangState.duration;

        if (bbProgress >= 1) {
          bigBangState = null;
        } else {
          const { originX, originY, particles } = bigBangState;
          const maxBlastRadius = Math.hypot(width, height) * 1.1;

          if (bbProgress < 0.35) {
            const flashAlpha = (1 - bbProgress / 0.35) * 0.85;
            const flashRadius = 30 + (bbProgress / 0.35) * maxBlastRadius * 0.55;
            const flashGrad = ctx.createRadialGradient(originX, originY, 0, originX, originY, flashRadius);
            flashGrad.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha})`);
            flashGrad.addColorStop(0.35, `rgba(0, 240, 255, ${flashAlpha * 0.65})`);
            flashGrad.addColorStop(0.7, `rgba(255, 0, 127, ${flashAlpha * 0.25})`);
            flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = flashGrad;
            ctx.beginPath();
            ctx.arc(originX, originY, flashRadius, 0, Math.PI * 2);
            ctx.fill();
          }

          const ringColors = ['rgba(0, 240, 255, ', 'rgba(255, 0, 127, ', 'rgba(0, 255, 136, '];
          for (let r = 0; r < 3; r++) {
            const delayed = Math.max(0, bbProgress - r * 0.06);
            if (delayed > 0 && delayed < 1) {
              const ringRadius = Math.pow(delayed, 0.72) * maxBlastRadius;
              const ringAlpha = (1 - delayed) * 0.75;
              ctx.strokeStyle = ringColors[r] + ringAlpha + ')';
              ctx.lineWidth = Math.max(1, (1 - delayed) * 5);
              ctx.beginPath();
              ctx.arc(originX, originY, ringRadius, 0, Math.PI * 2);
              ctx.stroke();
            }
          }

          const particleFade = Math.max(0, 1 - Math.pow(bbProgress, 1.6));
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= p.drag;
            p.vy *= p.drag;

            const speedMag = Math.hypot(p.vx, p.vy) || 1;
            const ux = p.vx / speedMag;
            const uy = p.vy / speedMag;

            ctx.save();
            ctx.globalAlpha = particleFade;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.size;
            ctx.beginPath();
            ctx.moveTo(p.x - ux * p.trail * (1 - bbProgress * 0.5), p.y - uy * p.trail * (1 - bbProgress * 0.5));
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Shooting stars
      if (timestamp >= nextShootingStarAt && shootingStars.length < 3) {
        spawnShootingStar(timestamp);
        nextShootingStarAt = timestamp + 2200 + Math.random() * 2800;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const m = shootingStars[i];
        const age = timestamp - m.born;
        const progress = age / m.life;

        if (progress >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }

        m.x += m.vx * dt;
        m.y += m.vy * dt;

        const fade = Math.sin(progress * Math.PI);
        const speedMag = Math.hypot(m.vx, m.vy) || 1;
        const dirX = m.vx / speedMag;
        const dirY = m.vy / speedMag;
        const tailX = m.x - dirX * m.length;
        const tailY = m.y - dirY * m.length;

        const meteorGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        meteorGrad.addColorStop(0, 'rgba(0, 240, 255, 0)');
        meteorGrad.addColorStop(0.65, `rgba(0, 240, 255, ${0.42 * fade})`);
        meteorGrad.addColorStop(1, `rgba(255, 255, 255, ${0.95 * fade})`);

        ctx.strokeStyle = meteorGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${fade})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Jupiter & Europa
      const { centerX, centerY, jupiterRadius } = getLayoutMetrics();
      const jupiterX = centerX + parallaxX * 8;
      const jupiterY = centerY + parallaxY * 8;

      let jupiterScale = 1;
      let isJupiterShattered = false;

      if (planetExplosion) {
        const peElapsed = timestamp - planetExplosion.started;
        const peProgress = peElapsed / planetExplosion.duration;

        if (peProgress >= 1) {
          planetExplosion = null;
        } else {
          if (peProgress < 0.68) {
            isJupiterShattered = true;
          } else {
            const reformT = (peProgress - 0.68) / 0.32;
            jupiterScale = 1 - Math.pow(1 - reformT, 3);
          }

          if (peProgress < 0.35) {
            const coreFade = 1 - peProgress / 0.35;
            const blastR = jupiterRadius * (0.8 + (peProgress / 0.35) * 3.8);
            const coreGrad = ctx.createRadialGradient(
              jupiterX,
              jupiterY,
              0,
              jupiterX,
              jupiterY,
              blastR
            );
            coreGrad.addColorStop(0, `rgba(255, 251, 235, ${0.95 * coreFade})`);
            coreGrad.addColorStop(0.35, `rgba(245, 158, 11, ${0.78 * coreFade})`);
            coreGrad.addColorStop(0.7, `rgba(194, 65, 12, ${0.38 * coreFade})`);
            coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = coreGrad;
            ctx.beginPath();
            ctx.arc(jupiterX, jupiterY, blastR, 0, Math.PI * 2);
            ctx.fill();
          }

          const debrisFade = Math.max(0, 1 - Math.pow(peProgress, 1.35));
          for (let ci = 0; ci < planetExplosion.chunks.length; ci++) {
            const ch = planetExplosion.chunks[ci];
            ch.x += ch.vx * dt;
            ch.y += ch.vy * dt;
            ch.vx *= 0.985;
            ch.vy *= 0.985;
            ch.rot += ch.vRot * dt;

            ctx.save();
            ctx.globalAlpha = debrisFade;
            ctx.translate(ch.x, ch.y);
            ctx.rotate(ch.rot);
            ctx.shadowColor = ch.glow;
            ctx.shadowBlur = 10;
            ctx.fillStyle = ch.color;
            ctx.strokeStyle = '#fde68a';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let v = 0; v < ch.vertices.length; v++) {
              const pt = ch.vertices[v];
              if (v === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          for (let ei = 0; ei < planetExplosion.embers.length; ei++) {
            const em = planetExplosion.embers[ei];
            em.x += em.vx * dt;
            em.y += em.vy * dt;
            em.vx *= 0.975;
            em.vy *= 0.975;

            ctx.save();
            ctx.globalAlpha = debrisFade;
            ctx.fillStyle = em.color;
            ctx.beginPath();
            ctx.arc(em.x, em.y, em.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      if (!isJupiterShattered && jupiterScale > 0.01) {
        const currentJupiterR = jupiterRadius * jupiterScale;
        const moonAngle = orbitPhase * 1.15;
        const moonRx = currentJupiterR * 1.72;
        const moonRy = currentJupiterR * 0.45;
        const moonTilt = -0.22;
        const localMx = Math.cos(moonAngle) * moonRx;
        const localMy = Math.sin(moonAngle) * moonRy;
        const moonX = jupiterX + localMx * Math.cos(moonTilt) - localMy * Math.sin(moonTilt);
        const moonY = jupiterY + localMx * Math.sin(moonTilt) + localMy * Math.cos(moonTilt);
        const europaBehindJupiter = Math.sin(moonAngle) < 0;

        // Europa orbital path
        ctx.save();
        ctx.globalAlpha = 0.34 * jupiterScale;
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.48)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(jupiterX, jupiterY, moonRx, moonRy, moonTilt, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const drawEuropa = () => {
          if (!ctx) return;
          const europaR = Math.max(4.5, currentJupiterR * 0.13);
          ctx.save();

          const europaGlow = ctx.createRadialGradient(
            moonX,
            moonY,
            europaR * 0.4,
            moonX,
            moonY,
            europaR * 2.4
          );
          europaGlow.addColorStop(0, 'rgba(186, 230, 253, 0.45)');
          europaGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = europaGlow;
          ctx.beginPath();
          ctx.arc(moonX, moonY, europaR * 2.4, 0, Math.PI * 2);
          ctx.fill();

          const icyGrad = ctx.createRadialGradient(
            moonX - europaR * 0.35,
            moonY - europaR * 0.35,
            europaR * 0.15,
            moonX,
            moonY,
            europaR
          );
          icyGrad.addColorStop(0, '#f8fafc');
          icyGrad.addColorStop(0.55, '#bae6fd');
          icyGrad.addColorStop(1, '#334155');
          ctx.fillStyle = icyGrad;
          ctx.beginPath();
          ctx.arc(moonX, moonY, europaR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(180, 83, 9, 0.42)';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(moonX - europaR * 0.65, moonY - europaR * 0.2);
          ctx.lineTo(moonX + europaR * 0.6, moonY + europaR * 0.25);
          ctx.moveTo(moonX - europaR * 0.4, moonY + europaR * 0.45);
          ctx.lineTo(moonX + europaR * 0.5, moonY - europaR * 0.35);
          ctx.stroke();

          ctx.restore();
        };

        if (europaBehindJupiter) {
          drawEuropa();
        }

        // Jupiter body
        ctx.save();
        const atmoGlow = ctx.createRadialGradient(
          jupiterX,
          jupiterY,
          currentJupiterR * 0.85,
          jupiterX,
          jupiterY,
          currentJupiterR * 1.54
        );
        atmoGlow.addColorStop(0, 'rgba(245, 158, 11, 0.38)');
        atmoGlow.addColorStop(0.55, 'rgba(217, 119, 6, 0.15)');
        atmoGlow.addColorStop(1, 'rgba(217, 119, 6, 0)');
        ctx.fillStyle = atmoGlow;
        ctx.beginPath();
        ctx.arc(jupiterX, jupiterY, currentJupiterR * 1.54, 0, Math.PI * 2);
        ctx.fill();

        ctx.translate(jupiterX, jupiterY);
        ctx.rotate(-0.06);
        ctx.beginPath();
        ctx.arc(0, 0, currentJupiterR, 0, Math.PI * 2);
        ctx.clip();

        const bands = [
          { y: -1.0, h: 0.24, color: '#78350f' },
          { y: -0.76, h: 0.16, color: '#d6a874' },
          { y: -0.60, h: 0.16, color: '#9a3412' },
          { y: -0.44, h: 0.18, color: '#f3e5d0' },
          { y: -0.26, h: 0.20, color: '#b45309' },
          { y: -0.06, h: 0.22, color: '#fde68a' },
          { y: 0.16, h: 0.22, color: '#9a3412' },
          { y: 0.38, h: 0.18, color: '#f5ebe0' },
          { y: 0.56, h: 0.16, color: '#a16207' },
          { y: 0.72, h: 0.28, color: '#7c2d12' },
        ];

        for (let bi = 0; bi < bands.length; bi++) {
          const b = bands[bi];
          ctx.fillStyle = b.color;
          ctx.fillRect(
            -currentJupiterR * 1.1,
            b.y * currentJupiterR,
            currentJupiterR * 2.2,
            b.h * currentJupiterR + 1
          );
        }

        const swirlShift = ((orbitPhase * 0.22) % 1) * currentJupiterR * 2.4;
        ctx.fillStyle = 'rgba(254, 243, 199, 0.22)';
        for (let wrap = -1; wrap <= 1; wrap++) {
          ctx.beginPath();
          ctx.ellipse(
            -currentJupiterR * 0.35 + swirlShift + wrap * currentJupiterR * 2.4,
            -currentJupiterR * 0.16,
            currentJupiterR * 0.36,
            currentJupiterR * 0.045,
            0,
            0,
            Math.PI * 2
          );
          ctx.ellipse(
            currentJupiterR * 0.25 + swirlShift + wrap * currentJupiterR * 2.4,
            currentJupiterR * 0.06,
            currentJupiterR * 0.42,
            currentJupiterR * 0.04,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        const grsCycle = ((orbitPhase * 0.2) % 1) * currentJupiterR * 2.6;
        for (let wrap = -1; wrap <= 1; wrap++) {
          const grsX = -currentJupiterR * 0.25 + grsCycle + wrap * currentJupiterR * 2.6;
          const grsY = currentJupiterR * 0.30;

          ctx.fillStyle = 'rgba(254, 243, 199, 0.78)';
          ctx.beginPath();
          ctx.ellipse(grsX, grsY, currentJupiterR * 0.30, currentJupiterR * 0.17, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#c2410c';
          ctx.beginPath();
          ctx.ellipse(grsX, grsY, currentJupiterR * 0.25, currentJupiterR * 0.135, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ea580c';
          ctx.beginPath();
          ctx.ellipse(grsX, grsY, currentJupiterR * 0.15, currentJupiterR * 0.08, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        const shadowGrad = ctx.createRadialGradient(
          -currentJupiterR * 0.42,
          -currentJupiterR * 0.42,
          currentJupiterR * 0.22,
          0,
          0,
          currentJupiterR
        );
        shadowGrad.addColorStop(0, 'rgba(255, 251, 235, 0.16)');
        shadowGrad.addColorStop(0.62, 'rgba(15, 10, 5, 0.18)');
        shadowGrad.addColorStop(1, 'rgba(2, 6, 23, 0.82)');
        ctx.fillStyle = shadowGrad;
        ctx.fillRect(-currentJupiterR, -currentJupiterR, currentJupiterR * 2, currentJupiterR * 2);

        ctx.restore();

        // Rim highlight
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(jupiterX, jupiterY, currentJupiterR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        if (!europaBehindJupiter) {
          drawEuropa();
        }
      }

      // Clickable Spacecraft (orbiting Jupiter normally, or executing landing attempt when clicked)
      const isLandingActive = landingAttempt !== null;
      if (isLandingActive !== lastLandingFlag) {
        lastLandingFlag = isLandingActive;
        setIsLandingUi(isLandingActive);
      }

      if (!landingAttempt) {
        const shipOrbitAngle = -orbitPhase * 0.65 - Math.PI * 0.35;
        const shipRx = jupiterRadius * 1.42;
        const shipRy = jupiterRadius * 1.18;
        const shipX = jupiterX + Math.cos(shipOrbitAngle) * shipRx;
        const shipY = jupiterY + Math.sin(shipOrbitAngle) * shipRy;
        const tangentX = -Math.sin(shipOrbitAngle) * shipRx;
        const tangentY = Math.cos(shipOrbitAngle) * shipRy;
        const shipHeading = Math.atan2(tangentY, tangentX);

        currentShipPos = { x: shipX, y: shipY, heading: shipHeading };
        drawSpacecraft(shipX, shipY, shipHeading, 1.15, timeSec, 0, 0);

        if (shipBtnRef.current) {
          shipBtnRef.current.style.transform = `translate3d(${shipX}px, ${shipY - 30}px, 0) translate(-50%, -50%)`;
        }
      } else {
        const elapsed = timestamp - landingAttempt.started;
        const progress = Math.min(1, elapsed / landingAttempt.duration);

        // Landing approach path: descends toward Jupiter's upper atmosphere with braking retro-burn & atmospheric turbulence
        const easeInOut =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const targetX = jupiterX;
        const targetY = jupiterY - jupiterRadius * 0.18;

        // Lateral S-curve flare + atmospheric buffet shake during descent
        const lateralSwing = Math.sin(progress * Math.PI * 2.5) * jupiterRadius * 0.35 * (1 - progress);
        const buffetIntensity = progress > 0.45 ? (progress - 0.45) * 9 : 0;
        const shakeX = Math.sin(timeSec * 58) * buffetIntensity;
        const shakeY = Math.cos(timeSec * 64) * buffetIntensity;

        const shipX =
          landingAttempt.startX + (targetX - landingAttempt.startX) * easeInOut + lateralSwing + shakeX;
        const shipY =
          landingAttempt.startY + (targetY - landingAttempt.startY) * easeInOut + shakeY;

        // Rotate ship so nose points upward/retrograde (-PI/2) as it fires landing thrusters into Jupiter
        const targetHeading = -Math.PI / 2 + Math.sin(timeSec * 22) * 0.14 * progress;
        const shipHeading =
          landingAttempt.startHeading + (targetHeading - landingAttempt.startHeading) * Math.min(1, progress * 2.2);

        // Scale shrinks slightly as it descends into Jupiter's cloud layer
        const shipScale = progress < 0.72 ? 1.15 - progress * 0.25 : Math.max(0.25, 0.97 - (progress - 0.72) * 2.6);
        const retroThrust = Math.min(1, progress * 1.8);
        const reentryHeat = progress > 0.42 ? Math.min(1, (progress - 0.42) / 0.45) : 0;

        // Expanding atmospheric entry ring on Jupiter's cloud deck
        if (progress > 0.55) {
          const ringP = (progress - 0.55) / 0.45;
          ctx.save();
          ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - ringP) * 0.85})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(
            targetX,
            targetY + 8,
            10 + ringP * jupiterRadius * 0.75,
            4 + ringP * jupiterRadius * 0.24,
            0,
            0,
            Math.PI * 2
          );
          ctx.stroke();
          ctx.restore();
        }

        drawSpacecraft(shipX, shipY, shipHeading, shipScale, timeSec, retroThrust, reentryHeat);

        const hudLabels: Record<Language, { approach: string; gasGiant: string }> = {
          en: { approach: 'LANDING ON JUPITER...', gasGiant: 'NO SOLID SURFACE! OPENING 3D...' },
          pt: { approach: 'POUSANDO EM JÚPITER...', gasGiant: 'SEM SUPERFÍCIE SÓLIDA! ABRINDO 3D...' },
          fr: { approach: 'ATTERRISSAGE SUR JUPITER...', gasGiant: 'PAS DE SOL SOLIDE ! OUVERTURE 3D...' },
          it: { approach: 'ATTERRAGGIO SU GIOVE...', gasGiant: 'NESSUNA SUPERFICIE SOLIDA! APERTURA 3D...' },
          de: { approach: 'LANDUNG AUF JUPITER...', gasGiant: 'KEINE FESTE OBERFLÄCHE! ÖFFNE 3D...' },
        };
        const currentHud = hudLabels[simRef.current.lang];
        const statusLabel = progress < 0.55 ? currentHud.approach : currentHud.gasGiant;

        drawHudCallout(
          shipX,
          shipY - 32,
          statusLabel,
          progress < 0.55 ? 'rgba(0, 240, 255, 0.9)' : 'rgba(245, 158, 11, 0.95)',
          1
        );

        if (progress >= 0.88 && !landingAttempt.redirected) {
          landingAttempt.redirected = true;
          window.open(GLB_VIEWER_URL, '_blank', 'noopener,noreferrer');
        }

        if (progress >= 1) {
          landingAttempt = null;
        }
      }

      animFrameId = requestAnimationFrame(renderScene);
    }

    function isPointerOverSpacecraft(clientX: number, clientY: number) {
      if (landingAttempt) return false;
      return Math.hypot(clientX - currentShipPos.x, clientY - currentShipPos.y) <= 34;
    }

    function isPointerOverJupiter(clientX: number, clientY: number) {
      const { centerX, centerY, jupiterRadius } = getLayoutMetrics();
      const jupiterX = centerX + parallaxX * 8;
      const jupiterY = centerY + parallaxY * 8;
      return Math.hypot(clientX - jupiterX, clientY - jupiterY) <= jupiterRadius * 1.05;
    }

    const onPointerDown = (e: PointerEvent) => {
      if (!simRef.current.isHomeView) return;
      if (isPointerOverSpacecraft(e.clientX, e.clientY)) {
        startJupiterLandingAttempt();
        return;
      }
      if (isPointerOverJupiter(e.clientX, e.clientY)) {
        const { centerX, centerY, jupiterRadius } = getLayoutMetrics();
        const jupiterX = centerX + parallaxX * 8;
        const jupiterY = centerY + parallaxY * 8;
        triggerPlanetExplosion(performance.now(), jupiterX, jupiterY, jupiterRadius);
        showToast(CONTENT[simRef.current.lang].toastJupiter);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!simRef.current.isHomeView) {
        canvas.style.cursor = 'default';
        return;
      }
      const overInteractive =
        isPointerOverSpacecraft(e.clientX, e.clientY) || isPointerOverJupiter(e.clientX, e.clientY);
      canvas.style.cursor = overInteractive ? 'pointer' : 'default';
    };

    const onWindowMouseMove = (e: MouseEvent) => {
      targetParallaxX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetParallaxY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('mousemove', onWindowMouseMove);
    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();
    animFrameId = requestAnimationFrame(renderScene);

    return () => {
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onWindowMouseMove);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [bigBangTriggerRef, showToast]);

  return (
    <>
      <div
        className="bg-canvas-layer"
        style={{
          opacity: simHidden ? 0 : 1,
          visibility: simHidden ? 'hidden' : 'visible',
          transition: 'opacity 0.25s ease',
        }}
      >
        <canvas
          ref={canvasRef}
          id="trigBgCanvas"
          aria-label="Interactive Jupiter, Europa and spacecraft landing simulation"
        />
      </div>

      {isHomeView && !isLandingUi && !simHidden && (
        <button
          ref={shipBtnRef}
          type="button"
          className="jupiter-planet-btn"
          onClick={() => {
            const fn = (window as unknown as { __triggerJupiterLanding?: () => void })
              .__triggerJupiterLanding;
            if (fn) fn();
          }}
          aria-label={
            {
              en: 'Click spacecraft to attempt Jupiter landing and open GLB Viewer 3D',
              pt: 'Clicar na nave para tentar pousar em Júpiter e abrir GLB Viewer 3D',
              fr: 'Cliquer sur le vaisseau pour tenter un atterrissage sur Jupiter et ouvrir GLB Viewer 3D',
              it: 'Clicca sulla navicella per tentare l’atterraggio su Giove e aprire GLB Viewer 3D',
              de: 'Auf das Raumschiff klicken, um auf Jupiter zu landen und GLB Viewer 3D zu öffnen',
            }[lang]
          }
        >
          <span className="jupiter-planet-dot" aria-hidden="true" />
          <span>GLB Viewer 3D</span>
          <span aria-hidden="true">↗</span>
        </button>
      )}

      <div className="bg-vignette" aria-hidden="true" />
    </>
  );
};
