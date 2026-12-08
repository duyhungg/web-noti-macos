"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  BatteryCharging,
  Calendar,
  ClipboardList,
  Coffee,
  Cpu,
  Headphones,
  Keyboard,
  Moon,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  StickyNote,
  Sun,
  Timer,
  Volume1,
  Volume2,
  Wifi,
} from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";

type SimulatorTab = "media" | "timer" | "clips" | "notes" | "calendar" | "system";
type HudMode = "none" | "volume" | "brightness" | "battery" | "airpods" | "input";

const LYRICS_LINES = [
  "Đêm nay nghe tiếng mưa rơi nhẹ trên phím đàn...",
  "Ánh đèn MacBook dịu êm giữa màn đêm yên bình",
  "Từng nhịp sóng âm nhảy múa ngay trên tai thỏ",
  "Notch Space — mượt mà từng khung hình 120Hz",
];

export function IslandSimulator() {
  const { t, locale } = useLocale();
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<SimulatorTab>("media");
  const [isPlaying, setIsPlaying] = useState(true);
  const [lyricIndex, setLyricIndex] = useState(0);
  const [hudMode, setHudMode] = useState<HudMode>("none");
  const [volumeSegments, setVolumeSegments] = useState(11);
  const [brightnessSegments, setBrightnessSegments] = useState(12);
  const [inputMode, setInputMode] = useState<"VN" | "EN">("VN");
  const [keepAwake, setKeepAwake] = useState(true);
  const [quietFocus, setQuietFocus] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [noteText, setNoteText] = useState(
    "• Build Notch Space v1.1.0 (Swift 6)\n• Attach .zip to GitHub Releases\n• Verify 120Hz ProMotion frame pacing"
  );

  const islandRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eqRef = useRef<HTMLDivElement>(null);
  const hudTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showHud = (mode: HudMode) => {
    setExpanded(false);
    setHudMode(mode);
    if (hudTimeoutRef.current) clearTimeout(hudTimeoutRef.current);
    hudTimeoutRef.current = setTimeout(() => {
      setHudMode("none");
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (hudTimeoutRef.current) clearTimeout(hudTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setLyricIndex((prev) => (prev + 1) % LYRICS_LINES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  // GSAP morph animation for the Dynamic Island shell
  useEffect(() => {
    const el = islandRef.current;
    if (!el) return;

    const targetWidth = expanded
      ? Math.min(548, window.innerWidth - 56)
      : hudMode !== "none"
        ? Math.min(344, window.innerWidth - 56)
        : 236;

    const targetRadius = expanded ? 26 : hudMode !== "none" ? 20 : 18;

    gsap.to(el, {
      width: targetWidth,
      borderBottomLeftRadius: targetRadius,
      borderBottomRightRadius: targetRadius,
      borderTopLeftRadius: expanded ? 22 : hudMode !== "none" ? 16 : 6,
      borderTopRightRadius: expanded ? 22 : hudMode !== "none" ? 16 : 6,
      duration: 0.42,
      ease: "power4.out",
      overwrite: "auto",
    });
  }, [expanded, hudMode]);

  // GSAP content entrance whenever state/tab changes
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    gsap.fromTo(
      content,
      { opacity: 0, y: -4, filter: "blur(3px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.24,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [expanded, hudMode, activeTab]);

  // GSAP equalizer bar animation in compact state
  useEffect(() => {
    if (expanded || hudMode !== "none" || !eqRef.current) return;
    const bars = eqRef.current.querySelectorAll<HTMLElement>("[data-eq-bar]");
    if (!bars.length) return;

    const ctx = gsap.context(() => {
      if (isPlaying) {
        bars.forEach((bar, idx) => {
          gsap.to(bar, {
            scaleY: 0.28 + (idx % 2) * 0.2,
            duration: 0.42 + idx * 0.09,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: idx * 0.08,
          });
        });
      } else {
        gsap.to(bars, { scaleY: 0.25, duration: 0.2, ease: "power2.out" });
      }
    }, eqRef);

    return () => ctx.revert();
  }, [isPlaying, expanded, hudMode]);

  const formatTimer = (total: number) => {
    const mins = Math.floor(total / 60)
      .toString()
      .padStart(2, "0");
    const secs = (total % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const adjustVolume = (delta: number) => {
    setVolumeSegments((prev) => Math.max(0, Math.min(16, prev + delta)));
    showHud("volume");
  };

  const cycleBrightness = () => {
    setBrightnessSegments((prev) => (prev >= 16 ? 4 : prev + 2));
    showHud("brightness");
  };

  const toggleInput = () => {
    setInputMode((prev) => (prev === "VN" ? "EN" : "VN"));
    showHud("input");
  };

  const tabs: { id: SimulatorTab; label: string; icon: typeof Music2 }[] = [
    { id: "media", label: "Media", icon: Music2 },
    { id: "timer", label: "Timer", icon: Timer },
    { id: "clips", label: "Clips", icon: ClipboardList },
    { id: "notes", label: "Notes", icon: StickyNote },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "system", label: "System", icon: Cpu },
  ];

  const renderSegments = (activeCount: number, activeBg: string) => (
    <div className="flex items-center gap-[3px]">
      {Array.from({ length: 16 }).map((_, idx) => (
        <span
          key={idx}
          className={`h-2.5 w-[5px] rounded-[1.5px] transition-colors duration-150 ${
            idx < activeCount ? activeBg : "bg-white/15"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="w-full">
      {/* MacBook Pro Space Black Hardware Frame */}
      <div className="rounded-[24px] border border-white/[0.14] bg-[#0e0e11] p-[6px] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)]">
        <div className="macos-wallpaper relative overflow-hidden rounded-[18px] border border-white/[0.06]">
          {/* macOS Top Menu Bar */}
          <div className="relative z-10 flex h-8 items-center justify-between border-b border-white/[0.04] bg-black/35 px-4 text-[11px] font-medium text-white/75 backdrop-blur-md select-none">
            <div className="flex items-center gap-4">
              <span className="text-[13px] text-white"></span>
              <span className="hidden font-semibold tracking-[-0.01em] text-white sm:inline">
                Notch Space
              </span>
              <span className="hidden text-white/45 md:inline">File</span>
              <span className="hidden text-white/45 md:inline">Edit</span>
              <span className="hidden text-white/45 md:inline">View</span>
              <span className="hidden text-white/45 md:inline">Window</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] text-white/75 tabular-nums">
              <Wifi className="h-3 w-3 text-white/70" />
              <span className="text-[#30D158]">98%</span>
              <span className="hidden text-white/55 sm:inline">Sun 20:42</span>
            </div>
          </div>

          {/* Interactive Notch Stage */}
          <div className="relative z-20 flex min-h-[305px] flex-col items-center justify-between px-3 pb-4 pt-0 sm:min-h-[330px]">
            {/* The Dynamic Island Hardware Pill */}
            <div
              ref={islandRef}
              onMouseEnter={() => {
                if (hudMode === "none") setExpanded(true);
              }}
              onMouseLeave={() => setExpanded(false)}
              onClick={() => {
                if (!expanded) {
                  setHudMode("none");
                  setExpanded(true);
                }
              }}
              style={{ width: 236 }}
              className={`relative -mt-7 overflow-hidden bg-black text-[#f5f5f7] shadow-[0_24px_60px_rgba(0,0,0,0.92)] ring-1 ring-white/[0.14] cursor-pointer ${
                expanded ? "p-4" : hudMode !== "none" ? "px-4 py-2.5" : "px-3.5 py-2"
              }`}
            >
              <div ref={contentRef}>
                {/* Compact Idle / Now Playing State */}
                {!expanded && hudMode === "none" && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border border-white/15 bg-[#1c1c21]">
                        <Music2 className="h-3 w-3 text-white/80" />
                      </span>
                      <span className="truncate text-[12px] font-medium tracking-[-0.01em] text-zinc-200">
                        Midnight Rain
                      </span>
                    </div>
                    <div ref={eqRef} className="flex h-3.5 items-end gap-[2.5px]">
                      {[1, 2, 3, 4].map((idx) => (
                        <span
                          key={idx}
                          data-eq-bar
                          style={{ transformOrigin: "bottom" }}
                          className="h-3 w-[2px] rounded-full bg-white/85"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Volume 16-Segment HUD */}
                {!expanded && hudMode === "volume" && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Volume2 className="h-3.5 w-3.5 text-white" />
                      <span className="font-mono text-[11px] font-medium tabular-nums text-white">
                        {Math.round((volumeSegments / 16) * 100)}%
                      </span>
                    </div>
                    {renderSegments(volumeSegments, "bg-white")}
                  </div>
                )}

                {/* Brightness 16-Segment HUD */}
                {!expanded && hudMode === "brightness" && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Sun className="h-3.5 w-3.5 text-[#FF9F0A]" />
                      <span className="font-mono text-[11px] font-medium tabular-nums text-white">
                        {Math.round((brightnessSegments / 16) * 100)}%
                      </span>
                    </div>
                    {renderSegments(brightnessSegments, "bg-[#FF9F0A]")}
                  </div>
                )}

                {/* Battery Synced HUD */}
                {!expanded && hudMode === "battery" && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <BatteryCharging className="h-3.5 w-3.5 text-[#30D158]" />
                      <span className="text-xs font-medium text-white">Battery</span>
                    </div>
                    <span className="font-mono text-[11px] font-medium tabular-nums text-[#30D158]">
                      98% · Menu Bar Synced
                    </span>
                  </div>
                )}

                {/* AirPods Pro HUD */}
                {!expanded && hudMode === "airpods" && (
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Headphones className="h-3.5 w-3.5 text-white" />
                      <span className="font-medium text-white">AirPods Pro</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-zinc-300">
                      <span>L 95%</span>
                      <span className="text-zinc-600">·</span>
                      <span>R 92%</span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-[#30D158]">Case 80%</span>
                    </div>
                  </div>
                )}

                {/* Input Source HUD */}
                {!expanded && hudMode === "input" && (
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Keyboard className="h-3.5 w-3.5 text-white" />
                      <span className="font-medium text-white">Input Source</span>
                    </div>
                    <span className="rounded border border-white/15 bg-white/[0.08] px-2 py-0.5 font-mono text-[11px] text-white">
                      {inputMode === "VN" ? "VN · Telex" : "EN · ABC"}
                    </span>
                  </div>
                )}

                {/* Expanded Interactive Island */}
                {expanded && (
                  <div onClick={(e) => e.stopPropagation()} className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/[0.08] pb-2.5">
                      <div className="flex flex-wrap items-center gap-1">
                        {tabs.map((tab) => {
                          const Icon = tab.icon;
                          const active = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setActiveTab(tab.id)}
                              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#f5f5f7] text-black"
                                  : "text-[#8e8e93] hover:bg-white/[0.08] hover:text-white"
                              }`}
                            >
                              <Icon className="h-3 w-3" />
                              <span>{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpanded(false)}
                        className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 hover:text-zinc-200 cursor-pointer"
                      >
                        {t.simulator.collapse}
                      </button>
                    </div>

                    {activeTab === "media" && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#18181c]">
                              <Music2 className="h-5 w-5 text-white/75" />
                            </div>
                            <div className="min-w-0 text-left">
                              <p className="truncate text-sm font-semibold tracking-[-0.01em] text-white">
                                Midnight Rain (Lo-Fi)
                              </p>
                              <p className="truncate font-mono text-[11px] text-[#8e8e93]">
                                Apple Music · AirPods Pro
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setLyricIndex(
                                  (prev) => (prev - 1 + LYRICS_LINES.length) % LYRICS_LINES.length
                                )
                              }
                              aria-label="Previous"
                              className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                            >
                              <SkipBack className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsPlaying((p) => !p)}
                              aria-label="Play or pause"
                              className="rounded-full bg-[#f5f5f7] p-2 text-black transition-colors hover:bg-white cursor-pointer"
                            >
                              {isPlaying ? (
                                <Pause className="h-3.5 w-3.5" />
                              ) : (
                                <Play className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setLyricIndex((prev) => (prev + 1) % LYRICS_LINES.length)
                              }
                              aria-label="Next"
                              className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                            >
                              <SkipForward className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] px-3 py-2 text-left">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#8e8e93]">
                            <span>{t.simulator.lyricsOn}</span>
                            <span className="text-zinc-600">LRCLIB SYNC</span>
                          </div>
                          <p className="mt-1 truncate text-xs font-medium text-[#f5f5f7]">
                            {LYRICS_LINES[lyricIndex]}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeTab === "timer" && (
                      <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0d0d10] px-4 py-3">
                        <div className="text-left">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF9F0A]">
                            Pomodoro Focus
                          </p>
                          <p className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-white">
                            {formatTimer(timerSeconds)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setTimerRunning((r) => !r)}
                            className="rounded-md bg-[#f5f5f7] px-3 py-1.5 text-xs font-semibold text-black hover:bg-white cursor-pointer"
                          >
                            {timerRunning ? "Pause" : "Start"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTimerRunning(false);
                              setTimerSeconds(25 * 60);
                            }}
                            className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10 cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === "clips" && (
                      <div className="space-y-1.5 text-left">
                        {[
                          'xattr -cr "/Applications/Notch Space.app"',
                          "https://noti.topedge.io.vn/releases",
                          "84f1a4df373d4eb6dde4440f52007cf6d4c3da6c",
                        ].map((clip, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between rounded-md border border-white/[0.08] bg-[#0d0d10] px-3 py-1.5 text-xs"
                          >
                            <span className="truncate font-mono text-zinc-200">{clip}</span>
                            <span className="ml-2 shrink-0 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                              ⌘{i + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "notes" && (
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        rows={3}
                        aria-label="Quick Notes"
                        className="w-full resize-none rounded-lg border border-white/[0.1] bg-[#0d0d10] p-2.5 text-left font-mono text-xs leading-relaxed text-zinc-200 outline-none focus:border-white/30"
                      />
                    )}

                    {activeTab === "calendar" && (
                      <div className="grid grid-cols-2 gap-2.5 text-left">
                        <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] p-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8e8e93]">
                            {t.simulator.lunarTitle}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">
                            27 Tháng 10 Âm lịch
                          </p>
                          <p className="font-mono text-[11px] text-zinc-500">UTC+7 · Giờ Hoàng Đạo</p>
                        </div>
                        <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] p-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8e8e93]">
                            {t.simulator.countdownLabel}
                          </p>
                          <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                            63{" "}
                            <span className="font-sans text-xs font-normal text-[#8e8e93]">
                              {t.simulator.daysLeft}
                            </span>
                          </p>
                          <p className="font-mono text-[11px] text-zinc-500">HCMC · Tokyo · SF</p>
                        </div>
                      </div>
                    )}

                    {activeTab === "system" && (
                      <div className="space-y-2.5 text-left">
                        <div className="grid grid-cols-4 gap-2 font-mono text-xs tabular-nums">
                          <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] p-2.5">
                            <span className="text-[10px] text-zinc-500">CPU</span>
                            <p className="mt-0.5 text-sm font-semibold text-white">12.4%</p>
                          </div>
                          <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] p-2.5">
                            <span className="text-[10px] text-zinc-500">RAM</span>
                            <p className="mt-0.5 text-sm font-semibold text-white">9.2 GB</p>
                          </div>
                          <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] p-2.5">
                            <span className="text-[10px] text-zinc-500">TEMP · FAN</span>
                            <p className="mt-0.5 text-sm font-semibold text-[#30D158]">
                              54°C <span className="text-[10px] text-zinc-400">2.4K</span>
                            </p>
                          </div>
                          <div className="rounded-lg border border-white/[0.08] bg-[#0d0d10] p-2.5">
                            <span className="text-[10px] text-zinc-500">NET</span>
                            <p className="mt-0.5 text-sm font-semibold text-[#30D158]">↓ 4.8M</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setKeepAwake((v) => !v)}
                            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              keepAwake
                                ? "border-white/30 bg-white/[0.1] text-white"
                                : "border-white/[0.08] bg-[#0d0d10] text-zinc-500"
                            }`}
                          >
                            <Coffee className="h-3.5 w-3.5" />
                            <span>{t.simulator.keepAwake}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuietFocus((v) => !v)}
                            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              quietFocus
                                ? "border-white/30 bg-white/[0.1] text-white"
                                : "border-white/[0.08] bg-[#0d0d10] text-zinc-500"
                            }`}
                          >
                            <Moon className="h-3.5 w-3.5" />
                            <span>{t.simulator.quietFocus}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Subtle Center Desktop Prompt & Bottom macOS Dock Silhouette */}
            <div className="flex w-full flex-col items-center gap-5">
              {!expanded && (
                <p className="font-mono text-[11px] tracking-wide text-zinc-500">
                  {t.hero.simulatorHint}
                </p>
              )}

              {/* Minimal macOS Dock Silhouette */}
              <div
                aria-hidden="true"
                className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
              >
                {[0, 1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`h-5 w-5 rounded-[6px] border border-white/[0.08] ${
                      dot === 2 ? "bg-white/20" : "bg-white/[0.06]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tactile MacBook Function Keybar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#08080a] px-3 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          {locale === "vi" ? "Phím cứng giả lập" : "Hardware triggers"}
        </span>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => adjustVolume(-2)}
            className="mac-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-zinc-200 cursor-pointer"
          >
            <Volume1 className="h-3.5 w-3.5 text-zinc-400" />
            <span>{t.simulator.volDown}</span>
          </button>
          <button
            type="button"
            onClick={() => adjustVolume(2)}
            className="mac-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-zinc-200 cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5 text-zinc-400" />
            <span>{t.simulator.volUp}</span>
          </button>
          <button
            type="button"
            onClick={cycleBrightness}
            className="mac-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-zinc-200 cursor-pointer"
          >
            <Sun className="h-3.5 w-3.5 text-[#FF9F0A]" />
            <span>{t.simulator.brightness}</span>
          </button>
          <button
            type="button"
            onClick={() => showHud("battery")}
            className="mac-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-zinc-200 cursor-pointer"
          >
            <BatteryCharging className="h-3.5 w-3.5 text-[#30D158]" />
            <span>{t.simulator.battery}</span>
          </button>
          <button
            type="button"
            onClick={() => showHud("airpods")}
            className="mac-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-zinc-200 cursor-pointer"
          >
            <Headphones className="h-3.5 w-3.5 text-zinc-300" />
            <span>{t.simulator.airpods}</span>
          </button>
          <button
            type="button"
            onClick={toggleInput}
            className="mac-key inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-zinc-200 cursor-pointer"
          >
            <Keyboard className="h-3.5 w-3.5 text-zinc-400" />
            <span>{t.simulator.inputVn}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setHudMode("none");
              setExpanded((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#f5f5f7] px-3 py-1.5 font-medium text-black transition-colors hover:bg-white cursor-pointer"
          >
            <span className="font-mono text-[10px] text-zinc-600">⌥Space</span>
            <span>{expanded ? t.simulator.collapse : t.simulator.expand}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
