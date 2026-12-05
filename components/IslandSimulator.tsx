"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BatteryCharging,
  Calendar,
  ClipboardList,
  Cpu,
  Headphones,
  Keyboard,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  StickyNote,
  Sun,
  Timer,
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
  "DynamicNoti — mượt mà từng khung hình 120Hz",
];

export function IslandSimulator() {
  const { t } = useLocale();
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<SimulatorTab>("media");
  const [isPlaying, setIsPlaying] = useState(true);
  const [lyricIndex, setLyricIndex] = useState(0);
  const [hudMode, setHudMode] = useState<HudMode>("none");
  const [volumeSegments, setVolumeSegments] = useState(11); // out of 16
  const [brightnessSegments, setBrightnessSegments] = useState(12); // out of 16
  const [inputMode, setInputMode] = useState<"VN" | "EN">("VN");
  const [keepAwake, setKeepAwake] = useState(true);
  const [quietFocus, setQuietFocus] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [noteText, setNoteText] = useState(
    "• Đóng gói DynamicNoti v1.1.0\n• Upload .zip lên GitHub Releases\n• Kiểm tra Vercel ISR auto-sync"
  );

  const hudTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showHud = (mode: HudMode) => {
    setExpanded(false);
    setHudMode(mode);
    if (hudTimeoutRef.current) clearTimeout(hudTimeoutRef.current);
    hudTimeoutRef.current = setTimeout(() => {
      setHudMode("none");
    }, 2600);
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

  const renderSegments = (activeCount: number, colorClass: string) => (
    <div className="flex items-center gap-[3px]">
      {Array.from({ length: 16 }).map((_, idx) => (
        <span
          key={idx}
          className={`h-2.5 w-[5px] rounded-[1.5px] transition-colors duration-150 ${
            idx < activeCount ? colorClass : "bg-white/15"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="mx-auto mt-10 w-full max-w-4xl">
      {/* MacBook Screen Frame */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-b from-[#111524] via-[#0b0e18] to-[#07090f] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
        {/* Ambient wallpaper glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.22),transparent_48%),radial-gradient(circle_at_78%_30%,rgba(168,85,247,0.18),transparent_46%),radial-gradient(circle_at_50%_90%,rgba(16,185,129,0.12),transparent_50%)]"
        />

        {/* macOS Top Menu Bar */}
        <div className="relative z-10 flex h-9 items-center justify-between px-5 text-[11px] font-medium text-white/75 select-none">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-white"></span>
            <span className="hidden sm:inline font-semibold text-white">DynamicNoti</span>
            <span className="hidden md:inline text-white/55">File</span>
            <span className="hidden md:inline text-white/55">Edit</span>
            <span className="hidden md:inline text-white/55">View</span>
          </div>

          <div className="flex items-center gap-3 text-white/80">
            <Wifi className="h-3.5 w-3.5" />
            <span className="font-mono text-[10px] text-emerald-400">98%</span>
            <span className="hidden sm:inline text-white/65">23:40</span>
          </div>
        </div>

        {/* Dynamic Island Stage */}
        <div className="relative z-20 flex min-h-[290px] flex-col items-center px-3 pb-8 pt-1 sm:min-h-[310px]">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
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
            className={`relative -mt-8 overflow-hidden bg-black text-white shadow-[0_18px_50px_rgba(0,0,0,0.85)] ring-1 ring-white/15 cursor-pointer ${
              expanded
                ? "w-full max-w-[540px] rounded-[28px] p-4"
                : hudMode !== "none"
                  ? "w-[310px] sm:w-[340px] rounded-[22px] px-4 py-2.5"
                  : "w-[228px] rounded-b-[20px] rounded-t-[6px] px-3.5 py-2"
            }`}
          >
            <AnimatePresence mode="wait">
              {!expanded && hudMode === "none" && (
                <motion.div
                  key="compact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-5 w-5 shrink-0 rounded-md bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500" />
                    <span className="truncate text-xs font-medium text-zinc-200">
                      Midnight Rain
                    </span>
                  </div>
                  <div className="flex items-end gap-[2.5px] h-3.5">
                    {[60, 100, 70, 90].map((height, idx) => (
                      <motion.span
                        key={idx}
                        animate={
                          isPlaying
                            ? { height: [`${height * 0.4}%`, `${height}%`, `${height * 0.35}%`] }
                            : { height: "30%" }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 0.7 + idx * 0.12,
                          ease: "easeInOut",
                        }}
                        className="w-[2.5px] rounded-full bg-sky-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {!expanded && hudMode === "volume" && (
                <motion.div
                  key="hud-volume"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2 text-sky-400">
                    <Volume2 className="h-4 w-4" />
                    <span className="text-xs font-medium text-white">
                      {Math.round((volumeSegments / 16) * 100)}%
                    </span>
                  </div>
                  {renderSegments(volumeSegments, "bg-white")}
                </motion.div>
              )}

              {!expanded && hudMode === "brightness" && (
                <motion.div
                  key="hud-brightness"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2 text-amber-300">
                    <Sun className="h-4 w-4" />
                    <span className="text-xs font-medium text-white">
                      {Math.round((brightnessSegments / 16) * 100)}%
                    </span>
                  </div>
                  {renderSegments(brightnessSegments, "bg-amber-300")}
                </motion.div>
              )}

              {!expanded && hudMode === "battery" && (
                <motion.div
                  key="hud-battery"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <BatteryCharging className="h-4 w-4 text-emerald-400" />
                    <span className="text-xs font-medium text-white">MacBook Battery</span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-400">
                    98% · Synced
                  </span>
                </motion.div>
              )}

              {!expanded && hudMode === "airpods" && (
                <motion.div
                  key="hud-airpods"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Headphones className="h-4 w-4 text-sky-400" />
                    <span className="font-medium text-white">AirPods Pro</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-300">
                    <span>L 95%</span>
                    <span className="text-zinc-600">·</span>
                    <span>R 92%</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-emerald-400">Case 80%</span>
                  </div>
                </motion.div>
              )}

              {!expanded && hudMode === "input" && (
                <motion.div
                  key="hud-input"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Keyboard className="h-4 w-4 text-violet-400" />
                    <span className="font-medium text-white">Input Source</span>
                  </div>
                  <span className="rounded-md bg-violet-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-violet-300">
                    {inputMode === "VN" ? "VN · Telex" : "EN · ABC"}
                  </span>
                </motion.div>
              )}

              {expanded && (
                <motion.div
                  key="expanded"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  onClick={(e) => e.stopPropagation()}
                  className="space-y-3.5"
                >
                  {/* Tab Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 pb-2.5">
                    <div className="flex flex-wrap items-center gap-1">
                      {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const active = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                              active
                                ? "bg-white text-zinc-950"
                                : "text-zinc-400 hover:bg-white/10 hover:text-white"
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
                      className="text-[11px] text-zinc-500 hover:text-zinc-300 cursor-pointer"
                    >
                      {t.simulator.collapse}
                    </button>
                  </div>

                  {/* Tab Content */}
                  {activeTab === "media" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-600 shadow-lg shadow-indigo-500/20" />
                          <div className="min-w-0 text-left">
                            <p className="truncate text-sm font-semibold text-white">
                              Midnight Rain (Lo-Fi)
                            </p>
                            <p className="truncate text-xs text-zinc-400">
                              Apple Music · AirPods Pro
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setLyricIndex(
                                (prev) => (prev - 1 + LYRICS_LINES.length) % LYRICS_LINES.length
                              )
                            }
                            aria-label="Previous"
                            className="rounded-full p-1.5 text-zinc-300 hover:bg-white/10 cursor-pointer"
                          >
                            <SkipBack className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsPlaying((p) => !p)}
                            aria-label="Play or pause"
                            className="rounded-full bg-white p-2 text-black hover:bg-zinc-200 cursor-pointer"
                          >
                            {isPlaying ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setLyricIndex((prev) => (prev + 1) % LYRICS_LINES.length)
                            }
                            aria-label="Next"
                            className="rounded-full p-1.5 text-zinc-300 hover:bg-white/10 cursor-pointer"
                          >
                            <SkipForward className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Live Synced Lyrics Strip */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-sky-400">
                          <span>{t.simulator.lyricsOn}</span>
                          <span className="font-mono text-zinc-500">LRCLIB</span>
                        </div>
                        <p className="mt-1 truncate text-xs font-medium text-white">
                          ♪ {LYRICS_LINES[lyricIndex]}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === "timer" && (
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                      <div className="text-left">
                        <p className="text-[11px] uppercase tracking-wider text-amber-400">
                          Pomodoro Focus
                        </p>
                        <p className="font-mono text-3xl font-bold tracking-tight text-white">
                          {formatTimer(timerSeconds)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTimerRunning((r) => !r)}
                          className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-300 cursor-pointer"
                        >
                          {timerRunning ? "Pause" : "Start"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTimerRunning(false);
                            setTimerSeconds(25 * 60);
                          }}
                          className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10 cursor-pointer"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                  )}

                  {activeTab === "clips" && (
                    <div className="space-y-1.5 text-left">
                      {[
                        "xattr -cr /Applications/DynamicNoti.app",
                        "https://dynamic-noti.vercel.app/releases",
                        "84f1a4df373d4eb6dde4440f52007cf6d4c3da6c",
                      ].map((clip, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs"
                        >
                          <span className="truncate font-mono text-zinc-200">{clip}</span>
                          <span className="ml-2 shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-400">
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
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-left font-sans text-xs leading-relaxed text-zinc-100 outline-none focus:border-sky-400/60"
                    />
                  )}

                  {activeTab === "calendar" && (
                    <div className="grid grid-cols-2 gap-2.5 text-left">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-[10px] uppercase tracking-wider text-rose-400">
                          {t.simulator.lunarTitle}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          27 Tháng 10 Âm lịch
                        </p>
                        <p className="text-[11px] text-zinc-400">UTC+7 · Giờ Hoàng Đạo</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-[10px] uppercase tracking-wider text-amber-400">
                          {t.simulator.countdownLabel}
                        </p>
                        <p className="mt-1 font-mono text-lg font-bold text-white">
                          63 <span className="font-sans text-xs font-normal text-zinc-400">{t.simulator.daysLeft}</span>
                        </p>
                        <p className="text-[11px] text-zinc-400">World Clock · HCMC · Tokyo</p>
                      </div>
                    </div>
                  )}

                  {activeTab === "system" && (
                    <div className="space-y-2.5 text-left">
                      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                          <span className="text-[10px] text-zinc-400">CPU</span>
                          <p className="mt-0.5 text-sm font-semibold text-sky-400">12.4%</p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                          <span className="text-[10px] text-zinc-400">RAM</span>
                          <p className="mt-0.5 text-sm font-semibold text-violet-400">9.2 GB</p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                          <span className="text-[10px] text-zinc-400">NET</span>
                          <p className="mt-0.5 text-sm font-semibold text-emerald-400">↓ 4.8 MB/s</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setKeepAwake((v) => !v)}
                          className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                            keepAwake
                              ? "border-amber-400/50 bg-amber-400/15 text-amber-200"
                              : "border-white/10 bg-white/[0.03] text-zinc-400"
                          }`}
                        >
                          ☕ {t.simulator.keepAwake}
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuietFocus((v) => !v)}
                          className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                            quietFocus
                              ? "border-violet-400/50 bg-violet-400/15 text-violet-200"
                              : "border-white/10 bg-white/[0.03] text-zinc-400"
                          }`}
                        >
                          🌙 {t.simulator.quietFocus}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Hint when collapsed */}
          {!expanded && (
            <p className="mt-16 text-xs text-zinc-400/80">
              {t.hero.simulatorHint}
            </p>
          )}
        </div>
      </div>

      {/* Interactive HUD Trigger Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="mr-1 text-zinc-500">{t.simulator.hudTriggers}</span>
        <button
          type="button"
          onClick={() => adjustVolume(-2)}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] cursor-pointer"
        >
          🔉 {t.simulator.volDown}
        </button>
        <button
          type="button"
          onClick={() => adjustVolume(2)}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] cursor-pointer"
        >
          🔊 {t.simulator.volUp}
        </button>
        <button
          type="button"
          onClick={cycleBrightness}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] cursor-pointer"
        >
          ☀️ {t.simulator.brightness}
        </button>
        <button
          type="button"
          onClick={() => showHud("battery")}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] cursor-pointer"
        >
          🔋 {t.simulator.battery}
        </button>
        <button
          type="button"
          onClick={() => showHud("airpods")}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] cursor-pointer"
        >
          🎧 {t.simulator.airpods}
        </button>
        <button
          type="button"
          onClick={toggleInput}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] cursor-pointer"
        >
          ⌨️ {t.simulator.inputVn}
        </button>
        <button
          type="button"
          onClick={() => {
            setHudMode("none");
            setExpanded((v) => !v);
          }}
          className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 font-medium text-sky-200 transition hover:bg-sky-500/25 cursor-pointer"
        >
          {expanded ? t.simulator.collapse : t.simulator.expand}
        </button>
      </div>
    </div>
  );
}
