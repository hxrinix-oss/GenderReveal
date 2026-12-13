import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BotanicalFlowerSprig,
  SmallRibbonMotif,
  SweepingInkFlourish,
  TopSatinRibbonBow,
} from "./components/RibbonFloralArt";
import { ScratchRevealCard } from "./components/ScratchRevealCard";

const COUPLE_PHOTO_ONE = "/src/assets/images/couple2.jpg";
const COUPLE_PHOTO_TWO = "/src/assets/images/couple7.jpg";

const COUPLE_NAMES = "대일 & 하나";
const BABY_SUBTITLE = "양띠 아기 · 복덩이";
const INVITATION_MESSAGE =
  "두 사람에게 찾아온 작고 포근한 바비! , 아래 버튼을 눌러 복권을 긁어 성별을 확인해 주세요.";

function CouplePhotoFrame({
  src,
  alt,
  caption,
  staggered = false,
}: {
  src: string;
  alt: string;
  caption: string;
  staggered?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${staggered ? "mt-5 sm:mt-7" : ""}`}>
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE2D8] border border-[#DDD3C7]">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#6B625B]">
            <SmallRibbonMotif className="w-10 h-6 mb-2" color="#6B625B" />
            <span className="text-xs">{caption}</span>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-[11px] tracking-[0.06em] text-[#6B625B] text-center font-editorial italic">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState<"landing" | "scratch">("landing");

  const handleOpenScratch = () => {
    setViewMode("scratch");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToLanding = () => {
    setViewMode("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#EAE3DA] lg:py-10 lg:px-8 flex flex-col items-center justify-center">
      {/* Main Archival Stationery Card Canvas */}
      <div className="w-full max-w-[460px] lg:max-w-[960px] min-h-screen lg:min-h-0 bg-[#F4EFEA] lg:border lg:border-[#DCD2C6] lg:shadow-[0_24px_60px_rgba(31,28,26,0.08)] relative overflow-hidden flex flex-col">
        {/* Top Satin Ribbon Bow Crown */}
        <div className="max-w-[460px] mx-auto w-full">
          <TopSatinRibbonBow />
        </div>

        {/* Main Content Body */}
        <main className="flex-1 px-6 sm:px-8 lg:px-14 pb-10 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {viewMode === "landing" ? (
              <motion.div
                key="landing-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.18 } }}
                className="space-y-8"
              >
                {/* Above-the-Fold Hero */}
                <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center pt-2">
                  {/* Editorial Typography + Couple Invitation */}
                  <div className="lg:col-span-5 text-center lg:text-left relative">
                    <p className="text-[11px] tracking-[0.22em] uppercase text-[#6B625B] font-editorial">
                      Gender Reveal Invitation
                    </p>

                    <h1 className="mt-2.5 text-4xl sm:text-[42px] leading-[1.08] font-editorial font-normal text-[#1F1C1A] [text-wrap:balance]">
                      <span>대일</span>
                      <span className="block font-editorial italic text-2xl sm:text-[26px] text-[#6B625B] my-0.5">
                        and
                      </span>
                      <span>하나</span>
                    </h1>

                    <p className="mt-3 text-xs tracking-[0.12em] text-[#5C544E]">
                      {BABY_SUBTITLE}
                    </p>

                    {/* Desktop-only invitation prose & primary CTA */}
                    <div className="hidden lg:block mt-7 space-y-6">
                      <p className="text-[15px] leading-[1.75] text-[#4D453F]">
                        {INVITATION_MESSAGE}
                      </p>
                      <div>
                        <button
                          type="button"
                          onClick={handleOpenScratch}
                          className="min-h-[52px] px-9 py-3.5 bg-[#1F1C1A] text-[#FAF7F3] text-sm tracking-[0.06em] hover:bg-[#35302C] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Gender Reveal 하기</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Two Couple Photos */}
                  <div className="lg:col-span-7 mt-7 lg:mt-0 relative">
                    <BotanicalFlowerSprig
                      className="w-24 h-16 -top-6 -left-3 absolute opacity-60 hidden sm:block"
                      tint="#5C544E"
                    />
                    <BotanicalFlowerSprig
                      className="w-24 h-16 -bottom-4 -right-3 absolute opacity-60 hidden sm:block"
                      flip
                      tint="#5C544E"
                    />

                    <div className="grid grid-cols-2 gap-3.5 sm:gap-5 items-start">
                      <CouplePhotoFrame
                        src={COUPLE_PHOTO_ONE}
                        alt="첫 번째 커플 사진"
                        caption="Dail & Hana"
                      />
                      <CouplePhotoFrame
                        src={COUPLE_PHOTO_TWO}
                        alt="두 번째 커플 사진"
                        caption="Waiting for You"
                        staggered
                      />
                    </div>
                  </div>
                </div>

                {/* Mobile & Tablet Centered Focal CTA */}
                <div className="lg:hidden text-center space-y-5 pt-1">
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={handleOpenScratch}
                      className="w-full max-w-[290px] min-h-[52px] px-7 py-3.5 bg-[#1F1C1A] text-[#FAF7F3] text-[15px] tracking-[0.05em] hover:bg-[#35302C] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_rgba(31,28,26,0.14)] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>바비의 성별 보러가기!</span>
                      <span aria-hidden="true">→</span>
                    </button>
                    <p className="mt-2.5 text-xs text-[#6B625B]">
                      버튼을 누르면 스크래치 복권이 열립니다
                    </p>
                  </div>

                  <p className="text-[14px] leading-[1.75] text-[#4D453F] max-w-[340px] mx-auto pt-1">
                    {INVITATION_MESSAGE}
                  </p>
                </div>

                {/* Organic Sweeping Ink Flourish Divider */}
                <div className="max-w-[280px] mx-auto pt-1">
                  <SweepingInkFlourish />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="scratch-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.18 } }}
                className="max-w-[440px] mx-auto w-full pt-1"
              >
                <ScratchRevealCard
                  coupleNames={COUPLE_NAMES}
                  babySubtitle={BABY_SUBTITLE}
                  onBack={handleBackToLanding}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="px-6 py-5 border-t border-[#E4DBD0] text-center">
          <p className="font-editorial italic text-lg text-[#4D453F]">
            All you need is love
          </p>
          <p className="mt-1 text-[11px] text-[#7D736A]">
            {COUPLE_NAMES} · {BABY_SUBTITLE}
          </p>
        </footer>
      </div>
    </div>
  );
}
