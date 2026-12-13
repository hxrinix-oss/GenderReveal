import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { RotateCcw, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BotanicalFlowerSprig, SmallRibbonMotif } from "./RibbonFloralArt";
import girlLambImg from "../assets/images/baby_sheep_girl_1796909672254.jpg";

interface ScratchRevealCardProps {
  coupleNames: string;
  babySubtitle: string;
  onBack: () => void;
}

const GIRL_LAMB_SRC = girlLambImg;
const REVEAL_THRESHOLD = 0.42;

interface PetalParticle {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: number;
  color: string;
  isRibbon: boolean;
}

export function ScratchRevealCard({
  coupleNames,
  babySubtitle,
  onBack,
}: ScratchRevealCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckTimeRef = useRef(0);
  const canvasSizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const [isRevealed, setIsRevealed] = useState(false);
  const [hasScratched, setHasScratched] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  const celebrationPetals = useMemo<PetalParticle[]>(() => {
    const palette = ["#EDAAC0", "#F7CAD8", "#D67B96", "#FCEBF0"];
    return Array.from({ length: 22 }, (_, idx) => ({
      id: idx,
      left: `${4 + ((idx * 17) % 92)}%`,
      delay: `${(idx % 6) * 0.16}s`,
      duration: `${2.6 + (idx % 4) * 0.55}s`,
      size: 8 + (idx % 3) * 4,
      color: palette[idx % palette.length],
      isRibbon: idx % 3 === 0,
    }));
  }, []);

  const paintFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = Math.round(rect.width);
    const cssH = Math.round(rect.height);

    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    canvasSizeRef.current = { width: cssW, height: cssH };

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = "source-over";

    // Luxury pearl-champagne lottery foil gradient
    const grad = ctx.createLinearGradient(0, 0, cssW, cssH);
    grad.addColorStop(0, "#DDD5CC");
    grad.addColorStop(0.28, "#EBE5DD");
    grad.addColorStop(0.54, "#D0C7BC");
    grad.addColorStop(0.8, "#E6DFD6");
    grad.addColorStop(1, "#CFC5B9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle brushed foil shimmer lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
    ctx.lineWidth = 1;
    for (let i = -cssH; i < cssW + cssH; i += 9) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + cssH * 0.45, cssH);
      ctx.stroke();
    }

    // Fine metallic speckle texture
    for (let i = 0; i < 420; i++) {
      const px = (((i * 73) % 997) / 997) * cssW;
      const py = (((i * 191) % 991) / 991) * cssH;
      ctx.fillStyle =
        i % 2 === 0 ? "rgba(255,255,255,0.28)" : "rgba(92,80,70,0.08)";
      ctx.fillRect(px, py, 1.5, 1.5);
    }

    // Inner hairline foil border
    ctx.strokeStyle = "rgba(72, 62, 54, 0.2)";
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, cssW - 24, cssH - 24);

    // Subtle decorative bow silhouette in center of foil
    const cx = cssW / 2;
    const cy = cssH / 2 - 22;
    ctx.strokeStyle = "rgba(54, 46, 40, 0.42)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 2, cy);
    ctx.bezierCurveTo(cx - 24, cy - 20, cx - 42, cy + 4, cx - 2, cy + 5);
    ctx.moveTo(cx + 2, cy);
    ctx.bezierCurveTo(cx + 24, cy - 20, cx + 42, cy + 4, cx + 2, cy + 5);
    ctx.moveTo(cx - 2, cy + 6);
    ctx.lineTo(cx - 16, cy + 24);
    ctx.moveTo(cx + 2, cy + 6);
    ctx.lineTo(cx + 16, cy + 24);
    ctx.stroke();

    ctx.fillStyle = "rgba(42, 36, 32, 0.5)";
    ctx.beginPath();
    ctx.arc(cx, cy + 3, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Editorial prompt text on foil
    ctx.fillStyle = "#332C27";
    ctx.textAlign = "center";
    ctx.font = 'italic 500 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Scratch Here", cx, cy + 52);

    ctx.fillStyle = "#574E47";
    ctx.font = '400 13px "Gowun Batang", serif';
    ctx.fillText("손가락으로 천천히 문질러 긁어보세요", cx, cy + 78);

    ctx.restore();
  }, []);

  useEffect(() => {
    if (isRevealed) return;
    const container = containerRef.current;
    if (!container) return;

    paintFoilLayer();

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = Math.round(entry.contentRect.width);
        const nextH = Math.round(entry.contentRect.height);
        const prev = canvasSizeRef.current;
        if (
          Math.abs(nextW - prev.width) > 16 ||
          Math.abs(nextH - prev.height) > 16
        ) {
          paintFoilLayer();
        }
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [isRevealed, resetCount, paintFoilLayer]);

  const computeClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return 0;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return 0;

    const imgData = ctx.getImageData(0, 0, width, height).data;
    const stride = Math.max(8, Math.floor(width / 36));
    let totalSamples = 0;
    let clearedSamples = 0;

    for (let y = 0; y < height; y += stride) {
      for (let x = 0; x < width; x += stride) {
        const alphaIndex = (y * width + x) * 4 + 3;
        totalSamples++;
        if (imgData[alphaIndex] < 48) {
          clearedSamples++;
        }
      }
    }

    return totalSamples > 0 ? clearedSamples / totalSamples : 0;
  }, []);

  const scratchSegment = useCallback(
    (from: { x: number; y: number }, to: { x: number; y: number }) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const dpr = canvas.width / Math.max(1, canvasSizeRef.current.width);
      const radius = 28;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.globalCompositeOperation = "destination-out";

      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 5));

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = from.x + dx * t;
        const py = from.y + dy * t;

        const brush = ctx.createRadialGradient(
          px,
          py,
          radius * 0.4,
          px,
          py,
          radius
        );
        brush.addColorStop(0, "rgba(0,0,0,1)");
        brush.addColorStop(0.75, "rgba(0,0,0,0.92)");
        brush.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = brush;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      const now = performance.now();
      if (now - lastCheckTimeRef.current > 110) {
        lastCheckTimeRef.current = now;
        const ratio = computeClearedRatio();
        const pct = Math.min(100, Math.round((ratio / REVEAL_THRESHOLD) * 100));
        setProgressPct(pct);
        if (ratio >= REVEAL_THRESHOLD) {
          setIsRevealed(true);
          setProgressPct(100);
        }
      }
    },
    [computeClearedRatio]
  );

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setHasScratched(true);
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchSegment(pt, pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    const pt = getLocalPoint(e);
    const prev = lastPointRef.current ?? pt;
    scratchSegment(prev, pt);
    lastPointRef.current = pt;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const ratio = computeClearedRatio();
    const pct = Math.min(100, Math.round((ratio / REVEAL_THRESHOLD) * 100));
    setProgressPct(pct);
    if (ratio >= REVEAL_THRESHOLD) {
      setIsRevealed(true);
      setProgressPct(100);
    }
  };

  const handleReset = () => {
    setIsRevealed(false);
    setHasScratched(false);
    setProgressPct(0);
    setResetCount((c) => c + 1);
  };

  const handleInstantReveal = () => {
    setHasScratched(true);
    setIsRevealed(true);
    setProgressPct(100);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {/* Top navigation row inside reveal view */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-1.5 text-sm text-[#4D453F] hover:text-[#1F1C1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span aria-hidden="true">←</span>
          <span>사진으로 돌아가기</span>
        </button>

        {hasScratched && (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs text-[#4D453F] hover:text-[#1F1C1A] border border-[#D8CFC4] rounded-full bg-[#FAF7F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>다시 긁기</span>
          </button>
        )}
      </div>

      {/* Editorial Scratch Lottery Paper Frame */}
      <div className="relative bg-[#FAF7F3] border border-[#E2D9CE] rounded-[20px] p-5 sm:p-6 shadow-[0_12px_36px_rgba(31,28,26,0.06)] overflow-hidden">
        {/* Corner botanical sprigs */}
        <BotanicalFlowerSprig
          className="w-24 h-16 absolute top-2 left-2 opacity-65"
          tint={isRevealed ? "#D67B96" : "#6B625B"}
        />
        <BotanicalFlowerSprig
          className="w-24 h-16 absolute top-2 right-2 opacity-65"
          flip
          tint={isRevealed ? "#D67B96" : "#6B625B"}
        />

        {/* Card Header */}
        <div className="relative z-10 text-center pt-2 pb-4">
          <SmallRibbonMotif
            className="w-12 h-7 mx-auto mb-2"
            color={isRevealed ? "#B55770" : "#1F1C1A"}
          />
          <p className="text-xs tracking-[0.18em] text-[#6B625B] uppercase font-editorial">
            {coupleNames} · {babySubtitle}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-editorial font-medium text-[#1F1C1A] [text-wrap:balance]">
            {isRevealed ? "It's a Baby Girl" : "Lucky Scratch Card"}
          </h2>
          <p className="mt-1 text-[13px] text-[#6B625B]">
            {isRevealed
              ? "분홍빛 리본을 맨 사랑스러운 양띠 공주님이에요"
              : "복권을 손끝으로 긁어 아기 양의 리본 색을 확인해보세요"}
          </p>
        </div>

        {/* Interactive Scratch Zone */}
        <div
          ref={containerRef}
          className={`relative w-full aspect-square max-w-[340px] mx-auto rounded-2xl overflow-hidden border transition-colors duration-500 ${
            isRevealed
              ? "border-[#F0C2CF] bg-[#FEF5F8]"
              : "border-[#D5CCC1] bg-[#F4EFEA]"
          }`}
        >
          {/* Underlying Pink Baby Sheep Illustration */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-2">
            {!imageError ? (
              <img
                src={GIRL_LAMB_SRC}
                alt="분홍색 리본을 맨 아기 양 일러스트"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-contain rounded-xl select-none pointer-events-none"
              />
            ) : (
              <div className="w-full h-full rounded-xl flex flex-col items-center justify-center p-6 text-center bg-[#FDF1F4] text-[#B55770]">
                <SmallRibbonMotif className="w-16 h-10 mb-3" color="#B55770" />
                <p className="text-xl font-editorial font-medium">
                  It's a Girl
                </p>
                <p className="text-sm mt-1">분홍색 아기 양 공주님</p>
              </div>
            )}
          </div>

          {/* Interactive HTML5 Scratch Canvas */}
          <AnimatePresence>
            {!isRevealed && (
              <motion.canvas
                ref={canvasRef}
                key={`scratch-canvas-${resetCount}`}
                initial={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="absolute inset-0 w-full h-full touch-none select-none cursor-grab active:cursor-grabbing z-20"
                aria-label="손가락으로 긁어서 아기 성별을 확인하는 스크래치 복권 영역"
              />
            )}
          </AnimatePresence>

          {/* Celebratory Blush-Pink Petal & Ribbon Shower upon Reveal */}
          {isRevealed && (
            <div
              className="absolute inset-0 pointer-events-none overflow-hidden z-30"
              aria-hidden="true"
            >
              {celebrationPetals.map((petal) => (
                <span
                  key={petal.id}
                  className="animate-petal absolute top-0 block"
                  style={
                    {
                      left: petal.left,
                      width: petal.isRibbon
                        ? `${petal.size * 1.3}px`
                        : `${petal.size}px`,
                      height: petal.isRibbon
                        ? `${Math.max(4, petal.size * 0.45)}px`
                        : `${petal.size}px`,
                      backgroundColor: petal.color,
                      borderRadius: petal.isRibbon
                        ? "2px"
                        : "9999px 0 9999px 0",
                      animationDelay: petal.delay,
                      "--petal-duration": petal.duration,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}
        </div>

        {/* Post-Scratch Outcome Banner OR Pre-Reveal Progress & Accessibility Action */}
        <div className="mt-5 text-center">
          {!isRevealed ? (
            <div className="space-y-3">
              <div className="max-w-[240px] mx-auto">
                <div className="h-1 w-full bg-[#EAE2D8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1F1C1A] transition-[width] duration-150 ease-out"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[12px] text-[#6B625B] tabular-nums">
                  {hasScratched
                    ? `스크래치 진행률 ${progressPct}%`
                    : "위 복권 영역을 좌우로 문질러주세요"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleInstantReveal}
                className="min-h-[44px] px-4 inline-flex items-center justify-center gap-1.5 text-xs text-[#6B625B] hover:text-[#1F1C1A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>한 번에 바로 결과 보기</span>
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="inline-block w-full max-w-[340px] rounded-xl px-5 py-4 border bg-[#FDF1F4] border-[#F2C9D5] text-[#8E3C53]">
                <p className="text-lg font-medium">
                  아기 양 공주님이 찾아왔어요
                </p>
                <p className="text-xs mt-1 opacity-85">
                  따뜻한 마음으로 축복해 주셔서 진심으로 감사합니다
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-6 py-2.5 bg-[#1F1C1A] text-[#FAF7F3] text-sm hover:bg-[#332E2A] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  다시 긁어보기
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="min-h-[44px] px-5 py-2.5 border border-[#1F1C1A] text-[#1F1C1A] text-sm bg-transparent hover:bg-[#EFE9E1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  사진으로 돌아가기
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
