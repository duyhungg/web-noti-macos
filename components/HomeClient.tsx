"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Fan,
  HardDrive,
  Keyboard,
  Pin,
  Radio,
  ShieldCheck,
  Terminal,
  Thermometer,
  Volume2,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { IslandSimulator } from "@/components/IslandSimulator";
import { useLocale } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { formatBytes, formatReleaseDate } from "@/lib/releases";
import type { ReleasesPayload } from "@/types/release";

const Ambient3DBackground = dynamic(
  () => import("@/components/Ambient3DBackground").then((m) => m.Ambient3DBackground),
  { ssr: false }
);

const GATEKEEPER_CMD = 'xattr -cr "/Applications/Notch Space.app"';

type FanMode = "auto" | "full" | "constant" | "curve";

export function HomeClient({ payload }: { payload: ReleasesPayload }) {
  const { t, locale } = useLocale();
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [demoSegments, setDemoSegments] = useState(12);
  const [activeSchemeIdx, setActiveSchemeIdx] = useState(0);
  const [fanMode, setFanMode] = useState<FanMode>("curve");
  const [constantRpm, setConstantRpm] = useState(3600);
  const [heavyLoad, setHeavyLoad] = useState(false);
  const [pinThermal, setPinThermal] = useState(true);
  const [imeMode, setImeMode] = useState<"VN" | "EN">("VN");
  const [activeImeApp, setActiveImeApp] = useState<"Zalo" | "Chrome" | "Terminal" | "VS Code">("Zalo");
  const [activeTelexSample, setActiveTelexSample] = useState(0);

  const imeApps: { name: "Zalo" | "Chrome" | "Terminal" | "VS Code"; lang: "VN" | "EN" }[] = [
    { name: "Zalo", lang: "VN" },
    { name: "Chrome", lang: "VN" },
    { name: "Terminal", lang: "EN" },
    { name: "VS Code", lang: "EN" },
  ];

  const telexSamples = [
    {
      label: locale === "vi" ? "Gõ lướt Telex" : "Fast Telex",
      raw: "tieengs vieetj muowtj maf",
      output: "tiếng việt mượt mà",
      note: locale === "vi" ? "Tự động đặt & dời dấu chuẩn, không gạch chân" : "Automatic tone placement, zero underline",
    },
    {
      label: locale === "vi" ? "Thanh địa chỉ" : "Address Bar",
      raw: "khoong bij ddups chuwx",
      output: "không bị đúp chữ",
      note: locale === "vi" ? "Gõ mượt trên Chrome, Edge, Safari & Spotlight" : "Clean input on Chrome, Edge, Safari & Spotlight",
    },
    {
      label: locale === "vi" ? "Từ tiếng Anh" : "English Restore",
      raw: "browser · word · push",
      output: "browser · word · push",
      note: locale === "vi" ? "Tự khôi phục nguyên bản khi gõ từ tiếng Anh" : "Auto-restores English words seamlessly",
    },
  ];

  const rootRef = useRef<HTMLDivElement>(null);
  const fanRotorRef = useRef<SVGSVGElement>(null);
  const fanTweenRef = useRef<gsap.core.Animation | null>(null);
  const latest = payload.latestStable;

  const targetRpm =
    fanMode === "full"
      ? 5800
      : fanMode === "constant"
        ? constantRpm
        : fanMode === "curve"
          ? heavyLoad
            ? 5100
            : 2900
          : heavyLoad
            ? 3900
            : 2100;

  const simulatedCpuTemp =
    fanMode === "full"
      ? heavyLoad
        ? 76
        : 45
      : fanMode === "constant"
        ? Math.round((heavyLoad ? 88 : 56) - ((constantRpm - 1800) / 4000) * (heavyLoad ? 11 : 9))
        : fanMode === "curve"
          ? heavyLoad
            ? 79
            : 51
          : heavyLoad
            ? 88
            : 54;

  const simulatedGpuTemp = simulatedCpuTemp - 4;
  const isOverheat = simulatedCpuTemp >= 85;

  const urlSchemes = [
    {
      label: locale === "vi" ? "Mở nhanh Island" : "Toggle Island",
      cmd: "open 'notchspace://toggle'",
    },
    {
      label: locale === "vi" ? "Bắt đầu Pomodoro 25p" : "Start 25m Pomodoro",
      cmd: "open 'notchspace://timer?minutes=25'",
    },
    {
      label: locale === "vi" ? "Bật Keep Awake" : "Enable Keep Awake",
      cmd: "open 'notchspace://awake?state=on'",
    },
  ];

  const metrics = [
    {
      value: latest ? formatBytes(latest.fileSizeBytes) : "2.3 MB",
      label: locale === "vi" ? "Dung lượng gói cài đặt" : "Native binary footprint",
    },
    {
      value: "< 0.5%",
      label: locale === "vi" ? "CPU khi chạy nền" : "Idle CPU overhead",
    },
    {
      value: "120 Hz",
      label: locale === "vi" ? "Chuẩn ProMotion mượt mà" : "ProMotion frame pacing",
    },
    {
      value: "8 Tabs",
      label: locale === "vi" ? "Tiện ích ngay trên Notch" : "Notch utility modules",
    },
  ];

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(GATEKEEPER_CMD);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // Fallback ignored in unsupported contexts
    }
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      heroTl
        .from("[data-hero-eyebrow]", {
          y: 12,
          opacity: 0,
          duration: 0.45,
        })
        .from(
          "[data-hero-line]",
          {
            yPercent: 108,
            duration: 0.8,
            stagger: 0.08,
          },
          "-=0.25"
        )
        .from(
          "[data-hero-aside]",
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
          },
          "-=0.55"
        )
        .from(
          "[data-hero-stage]",
          {
            y: 26,
            scale: 0.985,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.45"
        );

      // 2. Engineering telemetry strip
      gsap.from("[data-metric-cell]", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-metrics-strip]",
          start: "top 88%",
          once: true,
        },
      });

      // 3. Editorial feature chapters (reveal + subtle hardware parallax)
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((chapter) => {
        const textNodes = chapter.querySelectorAll("[data-chapter-text]");
        const visual = chapter.querySelector("[data-chapter-visual]");

        gsap.from(textNodes, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: chapter,
            start: "top 84%",
            once: true,
          },
        });

        if (visual) {
          gsap.from(visual, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: chapter,
              start: "top 84%",
              once: true,
            },
          });

          gsap.fromTo(
            visual,
            { y: 12 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: chapter,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      });

      // 4. Terminal install window reveal
      gsap.from("[data-install-window]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-install-window]",
          start: "top 86%",
          once: true,
        },
      });

      // 5. Subtle live telemetry bar pulse in Chapter 03
      gsap.to("[data-telemetry-bar]", {
        scaleX: (i) => (i === 0 ? 0.42 : i === 1 ? 0.68 : 0.84),
        duration: 1.6,
        stagger: 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 6. Intermittent GSAP fan rotor cycle in Chapter 04 (spin -> decelerate -> stop -> pause -> repeat)
      if (fanRotorRef.current) {
        fanTweenRef.current = gsap
          .timeline({ repeat: -1, repeatDelay: 0.9, repeatRefresh: true })
          .to(fanRotorRef.current, {
            rotation: "+=1080",
            duration: 2.4,
            ease: "power2.inOut",
            transformOrigin: "50% 50%",
          });
      }
    }, rootRef);

    ScrollTrigger.refresh();
    return () => {
      fanTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  // Dynamically scale GSAP fan rotor speed to match active RPM
  useEffect(() => {
    if (!fanTweenRef.current) return;
    const speedScale = Math.max(0.45, targetRpm / 2200);
    gsap.to(fanTweenRef.current, {
      timeScale: speedScale,
      duration: 0.5,
      ease: "power2.out",
    });
  }, [targetRpm]);

  return (
    <div ref={rootRef} className="relative min-h-screen text-[#f5f5f7]">
      {/* Full-viewport 3D WebGL Ambient Background Layer */}
      <Ambient3DBackground />

      <div className="relative z-10">
        <Navbar latestRelease={latest} />

      <main>
        {/* ============================================================
            HERO — Swiss Editorial Asymmetric Header + Hardware Stage
        ============================================================ */}
        <section className="border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
            {/* Compatibility Eyebrow */}
            <div
              data-hero-eyebrow
              className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8e8e93]"
            >
              <span className="inline-flex items-center gap-2 text-[#f5f5f7]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
                {locale === "vi" ? "TƯƠNG THÍCH CHIP M" : "APPLE SILICON M-SERIES"}
              </span>
              <span className="text-zinc-700">/</span>
              <span>MACOS 14+</span>
              <span className="text-zinc-700">/</span>
              <span>{locale === "vi" ? "MƯỢT 120HZ" : "120HZ SMOOTH"}</span>
            </div>

            {/* Asymmetric 12-Col Editorial Grid */}
            <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="text-4xl font-semibold tracking-[-0.045em] text-[#f5f5f7] sm:text-6xl lg:text-[64px] lg:leading-[1.02]">
                  <span className="block overflow-hidden">
                    <span data-hero-line className="block">
                      {t.hero.titleLine1}
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span data-hero-line className="block text-[#8e8e93]">
                      {t.hero.titleLine2}
                    </span>
                  </span>
                </h1>
              </div>

              <div className="flex flex-col items-start justify-end gap-5 lg:col-span-5 lg:pl-6">
                <p
                  data-hero-aside
                  className="text-[15px] leading-relaxed text-[#8e8e93]"
                >
                  {t.hero.subtitle}
                </p>

                <div data-hero-aside className="flex flex-wrap items-center gap-2.5">
                  {latest ? (
                    <a
                      href={latest.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-[#f5f5f7] px-4 text-xs font-semibold text-black transition-colors hover:bg-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {t.hero.downloadLatest} ({latest.tag})
                      </span>
                    </a>
                  ) : (
                    <Link
                      href="/releases"
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-[#f5f5f7] px-4 text-xs font-semibold text-black transition-colors hover:bg-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{t.hero.downloadLatest}</span>
                    </Link>
                  )}

                  <Link
                    href="/releases"
                    className="inline-flex h-10 items-center gap-1.5 rounded-md border border-white/[0.14] bg-transparent px-4 text-xs font-medium text-[#f5f5f7] transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                  >
                    <span>
                      {t.hero.allVersions} ({payload.releases.length})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#8e8e93]" />
                  </Link>
                </div>

                {latest && (
                  <p
                    data-hero-aside
                    className="font-mono text-[11px] tabular-nums text-zinc-500"
                  >
                    {latest.fileName} · {formatBytes(latest.fileSizeBytes)} ·{" "}
                    {t.hero.metaPrefix} {latest.minMacOS} ·{" "}
                    {latest.arch === "universal" ? "Universal" : t.hero.metaArch}
                  </p>
                )}
              </div>
            </div>

            {/* Interactive MacBook Dynamic Island Hardware Stage */}
            <div data-hero-stage className="mt-12 sm:mt-16">
              <Tilt3DCard maxTilt={2.6} glareOpacity={0.1} className="rounded-2xl">
                <IslandSimulator />
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ============================================================
            ENGINEERING TELEMETRY STRIP (Architectural 4-Col Hairline)
        ============================================================ */}
        <section
          data-metrics-strip
          className="border-b border-white/[0.08] bg-[#050506]/65 backdrop-blur-sm"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/[0.08] sm:grid-cols-4 sm:divide-y-0">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                data-metric-cell
                className="px-5 py-7 sm:px-6 sm:py-9"
              >
                <p className="font-mono text-2xl font-semibold tracking-[-0.03em] tabular-nums text-[#f5f5f7] sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs text-[#8e8e93]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            EDITORIAL FEATURE CHAPTERS (3 Asymmetric Split Chapters)
        ============================================================ */}
        <section id="features" className="divide-y divide-white/[0.08]">
          {/* CHAPTER 01: Media & 16-Segment Hardware HUDs */}
          <div data-chapter className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-5">
                <p
                  data-chapter-text
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500"
                >
                  01 / MEDIA &amp; HARDWARE HUDS
                </p>
                <h2
                  data-chapter-text
                  className="text-3xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-4xl sm:leading-[1.08]"
                >
                  {locale === "vi"
                    ? "Nhạc, lời đồng bộ và HUD 16 vạch chuẩn Apple."
                    : "Synced lyrics and crisp 16-segment Apple HUDs."}
                </h2>
                <p
                  data-chapter-text
                  className="text-[15px] leading-relaxed text-[#8e8e93]"
                >
                  {t.features.items[0].desc} {t.features.items[1].desc}
                </p>
                <ul
                  data-chapter-text
                  className="space-y-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400"
                >
                  <li className="flex items-center justify-between">
                    <span>Media Sources</span>
                    <span className="text-[#f5f5f7]">Music · Spotify · YouTube</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Volume &amp; Brightness</span>
                    <span className="text-[#f5f5f7]">16 Discrete Segments</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Bluetooth Audio</span>
                    <span className="text-[#f5f5f7]">AirPods L / R / Case</span>
                  </li>
                </ul>
              </div>

              {/* Interactive Hardware HUD Console */}
              <div data-chapter-visual className="lg:col-span-7">
                <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                <div className="hardware-grid rounded-2xl border border-white/[0.1] bg-[#08080a] p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[11px] text-zinc-500">
                    <span>HUD_SURFACE // INTERACTIVE</span>
                    <span className="text-[#30D158]">● LIVE</span>
                  </div>

                  {/* Interactive 16-segment bar */}
                  <div className="mt-6 rounded-xl border border-white/[0.12] bg-black p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Volume2 className="h-4 w-4 text-white" />
                        <span className="text-xs font-medium text-[#f5f5f7]">
                          {locale === "vi" ? "Bấm chọn mức âm lượng" : "Click to set level"}
                        </span>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-white">
                        {Math.round((demoSegments / 16) * 100)}% ({demoSegments}/16)
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-16 gap-1.5">
                      {Array.from({ length: 16 }).map((_, idx) => {
                        const active = idx < demoSegments;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setDemoSegments(idx + 1)}
                            aria-label={`Set level ${idx + 1} of 16`}
                            className={`h-8 rounded-[3px] transition-all duration-150 cursor-pointer ${
                              active
                                ? "bg-[#f5f5f7] hover:bg-white"
                                : "bg-white/[0.1] hover:bg-white/[0.2]"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Secondary AirPods + Input telemetry pills */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black px-4 py-3 font-mono text-xs">
                      <span className="text-zinc-400">AirPods Pro</span>
                      <span className="tabular-nums text-[#f5f5f7]">
                        L 95% · R 92% · <span className="text-[#30D158]">80%</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black px-4 py-3 font-mono text-xs">
                      <span className="text-zinc-400">Input Switch</span>
                      <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[11px] text-white">
                        VN · Telex ↔ EN
                      </span>
                    </div>
                  </div>
                </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>

          {/* CHAPTER 02: Vietnamese Lunar Calendar, Clipboard & AirDrop File Shelf */}
          <div data-chapter className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Visual Artifact (left on desktop for editorial rhythm) */}
              <div data-chapter-visual className="order-2 lg:order-1 lg:col-span-7">
                <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                <div className="hardware-grid rounded-2xl border border-white/[0.1] bg-[#08080a] p-6 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Vietnamese Lunar Calendar Card */}
                    <div className="rounded-xl border border-white/[0.1] bg-black p-5">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <span>UTC+7 · ÂM LỊCH</span>
                        <span>THÁNG 10</span>
                      </div>
                      <p className="mt-3 font-mono text-4xl font-semibold tracking-tight tabular-nums text-[#f5f5f7]">
                        27
                      </p>
                      <p className="mt-1 text-xs font-medium text-zinc-300">
                        Ngày Canh Tý · Giờ Hoàng Đạo
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[11px] text-zinc-400">
                        <span>{t.simulator.countdownLabel}</span>
                        <span className="text-white">63d</span>
                      </div>
                    </div>

                    {/* File Shelf + Auto-Watcher Card */}
                    <div className="rounded-xl border border-white/[0.1] bg-black p-5">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <span>FILE SHELF</span>
                        <span className="text-[#30D158]">AIRDROP READY</span>
                      </div>
                      <div className="mt-3 space-y-2">
                        {[
                          { name: "Screenshot 20.41.png", size: "1.4 MB" },
                          { name: "NotchSpace-1.0.0.zip", size: "2.3 MB" },
                        ].map((file) => (
                          <div
                            key={file.name}
                            className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0c0c0f] px-3 py-2 text-xs"
                          >
                            <span className="flex items-center gap-2 truncate text-zinc-200">
                              <HardDrive className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                              <span className="truncate">{file.name}</span>
                            </span>
                            <span className="ml-2 shrink-0 font-mono text-[10px] text-zinc-500">
                              {file.size}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Clipboard Stack */}
                  <div className="mt-4 rounded-xl border border-white/[0.08] bg-black p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      <span>CLIPBOARD HISTORY</span>
                      <span>1PASSWORD EXCLUDED</span>
                    </div>
                    <div className="mt-2.5 grid gap-1.5 font-mono text-[11px] text-zinc-300">
                      <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#0c0c0f] px-3 py-1.5">
                        <span className="truncate">xattr -cr &quot;/Applications/Notch Space.app&quot;</span>
                        <span className="text-zinc-600">⌘1</span>
                      </div>
                      <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#0c0c0f] px-3 py-1.5">
                        <span className="truncate">shasum -a 256 NotchSpace-1.0.0-macOS.zip</span>
                        <span className="text-zinc-600">⌘2</span>
                      </div>
                    </div>
                  </div>
                </div>
                </Tilt3DCard>
              </div>

              {/* Editorial Copy */}
              <div className="order-1 space-y-5 lg:order-2 lg:col-span-5">
                <p
                  data-chapter-text
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500"
                >
                  02 / PRODUCTIVITY &amp; LUNAR CALENDAR
                </p>
                <h2
                  data-chapter-text
                  className="text-3xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-4xl sm:leading-[1.08]"
                >
                  {locale === "vi"
                    ? "Song lịch Việt, khay AirDrop và Clipboard tức thì."
                    : "Lunar Calendar, AirDrop Shelf, and instant Clipboard."}
                </h2>
                <p
                  data-chapter-text
                  className="text-[15px] leading-relaxed text-[#8e8e93]"
                >
                  {t.features.items[2].desc} {t.features.items[3].desc}
                </p>
                <ul
                  data-chapter-text
                  className="space-y-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400"
                >
                  <li className="flex items-center justify-between">
                    <span>Calendar Engine</span>
                    <span className="text-[#f5f5f7]">Solar + Lunar UTC+7</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Auto-Watcher</span>
                    <span className="text-[#f5f5f7]">Screenshots &amp; ~/Downloads</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Privacy</span>
                    <span className="text-[#f5f5f7]">Skips Password Managers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHAPTER 03: Camera Mirror, System Monitor & URL Scheme API */}
          <div data-chapter className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-5">
                <p
                  data-chapter-text
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500"
                >
                  03 / CAMERA, TELEMETRY &amp; URL API
                </p>
                <h2
                  data-chapter-text
                  className="text-3xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-4xl sm:leading-[1.08]"
                >
                  {locale === "vi"
                    ? "Gương webcam, giám sát hệ thống và tự động hóa CLI."
                    : "Camera mirror, live telemetry, and scriptable URL API."}
                </h2>
                <p
                  data-chapter-text
                  className="text-[15px] leading-relaxed text-[#8e8e93]"
                >
                  {t.features.items[4].desc} {t.features.items[5].desc}
                </p>
                <ul
                  data-chapter-text
                  className="space-y-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400"
                >
                  <li className="flex items-center justify-between">
                    <span>Camera Capture</span>
                    <span className="text-[#f5f5f7]">JPEG + H.264 (.mov)</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Notch Pin</span>
                    <span className="text-[#f5f5f7]">Live Network Speed</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Automation</span>
                    <span className="text-[#f5f5f7]">notchspace://</span>
                  </li>
                </ul>
              </div>

              {/* Telemetry + URL Scheme Interactive Deck */}
              <div data-chapter-visual className="lg:col-span-7">
                <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                <div className="hardware-grid rounded-2xl border border-white/[0.1] bg-[#08080a] p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[11px]">
                    <span className="text-zinc-500">SYSTEM_TELEMETRY</span>
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#FF453A]/35 bg-[#FF453A]/10 px-2 py-0.5 text-[10px] text-[#FF453A]">
                      <Radio className="h-3 w-3" />
                      REC · H.264
                    </span>
                  </div>

                  {/* Animated Telemetry Bars */}
                  <div className="mt-5 space-y-3 rounded-xl border border-white/[0.08] bg-black p-5 font-mono text-xs">
                    {[
                      { label: "CPU LOAD", value: "12.4%", width: "w-[28%]" },
                      { label: "MEMORY", value: "9.2 / 16 GB", width: "w-[58%]" },
                      { label: "NETWORK", value: "↓ 4.8 MB/s", width: "w-[44%]" },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-zinc-500">{row.label}</span>
                          <span className="tabular-nums text-[#f5f5f7]">{row.value}</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            data-telemetry-bar
                            style={{ transformOrigin: "left" }}
                            className={`h-full rounded-full bg-[#f5f5f7] ${row.width}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive URL Scheme Selector */}
                  <div className="mt-4 rounded-xl border border-white/[0.08] bg-black p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {urlSchemes.map((item, idx) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setActiveSchemeIdx(idx)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                            activeSchemeIdx === idx
                              ? "bg-[#f5f5f7] font-semibold text-black"
                              : "border border-white/[0.08] text-zinc-400 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#0c0c0f] px-3 py-2 font-mono text-xs text-zinc-200">
                      <span className="text-zinc-600">$</span>
                      <code className="truncate">{urlSchemes[activeSchemeIdx].cmd}</code>
                    </div>
                  </div>
                </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>

          {/* CHAPTER 04: Thermal Telemetry & AppleSMC Fan Control (M1–M4) */}
          <div
            id="fan-control"
            data-chapter
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
          >
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Interactive AppleSMC Fan Console (left on desktop) */}
              <div data-chapter-visual className="order-2 lg:order-1 lg:col-span-7">
                <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                <div className="hardware-grid rounded-2xl border border-white/[0.1] bg-[#08080a] p-6 sm:p-8">
                  {/* Console Header + Pin °C & Load Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 font-mono text-[11px]">
                    <span className="text-zinc-500">{t.fanControl.consoleTitle}</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setHeavyLoad((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[10px] transition-colors cursor-pointer ${
                          heavyLoad
                            ? "border-[#FF9F0A]/40 bg-[#FF9F0A]/15 text-[#FF9F0A]"
                            : "border-white/[0.1] bg-black text-zinc-400 hover:text-white"
                        }`}
                      >
                        <Thermometer className="h-3 w-3" />
                        <span>
                          {t.fanControl.simulateLoad}{" "}
                          {heavyLoad ? t.fanControl.loadHeavy : t.fanControl.loadIdle}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPinThermal((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[10px] transition-colors cursor-pointer ${
                          pinThermal
                            ? "border-white/30 bg-white/[0.1] text-[#f5f5f7]"
                            : "border-white/[0.1] bg-black text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <Pin className="h-3 w-3" />
                        <span>{t.fanControl.pinNotch}</span>
                      </button>
                    </div>
                  </div>

                  {/* Compact Notch Pin °C Preview Bar */}
                  {pinThermal && (
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.08] bg-black px-4 py-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        NOTCH WING PREVIEW
                      </span>
                      <div className="inline-flex items-center gap-2.5 rounded-b-lg border border-white/[0.14] bg-[#0c0c0f] px-3 py-1 font-mono text-[11px] tabular-nums">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOverheat ? "bg-[#FF453A]" : "bg-[#30D158]"
                          }`}
                        />
                        <span className={isOverheat ? "text-[#FF453A] font-semibold" : "text-[#f5f5f7]"}>
                          {simulatedCpuTemp}°C
                        </span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-300">
                          {(targetRpm / 1000).toFixed(1)}K RPM
                        </span>
                        {isOverheat && (
                          <span className="rounded bg-[#FF453A]/15 px-1.5 py-0.5 text-[9px] text-[#FF453A]">
                            {t.fanControl.overheatWarn}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Main Telemetry Row: Rotor + CPU/GPU/RPM Readouts */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-12">
                    <div className="flex items-center justify-center rounded-xl border border-white/[0.1] bg-black p-4 sm:col-span-4">
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/[0.12] bg-[#0b0b0e]">
                        <svg
                          ref={fanRotorRef}
                          viewBox="0 0 64 64"
                          className="h-16 w-16 text-[#f5f5f7]"
                          aria-hidden="true"
                        >
                          <circle
                            cx="32"
                            cy="32"
                            r="5"
                            fill="currentColor"
                            opacity="0.9"
                          />
                          {[0, 60, 120, 180, 240, 300].map((deg) => (
                            <path
                              key={deg}
                              d="M32 27 C36 16, 44 12, 42 22 C40 27, 36 29, 32 27 Z"
                              fill="currentColor"
                              opacity="0.72"
                              transform={`rotate(${deg} 32 32)`}
                            />
                          ))}
                        </svg>
                        <span className="sr-only">Animated fan rotor</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 sm:col-span-8">
                      <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-black p-4 font-mono">
                        <span className="text-[10px] text-zinc-500">
                          {t.fanControl.cpuTempLabel}
                        </span>
                        <p
                          className={`mt-2 text-2xl font-semibold tabular-nums ${
                            isOverheat ? "text-[#FF453A]" : "text-[#f5f5f7]"
                          }`}
                        >
                          {simulatedCpuTemp}°C
                        </p>
                        <span className="mt-1 text-[10px] text-zinc-500">Live</span>
                      </div>

                      <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-black p-4 font-mono">
                        <span className="text-[10px] text-zinc-500">
                          {t.fanControl.gpuTempLabel}
                        </span>
                        <p className="mt-2 text-2xl font-semibold tabular-nums text-[#f5f5f7]">
                          {simulatedGpuTemp}°C
                        </p>
                        <span className="mt-1 text-[10px] text-zinc-500">Live</span>
                      </div>

                      <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-black p-4 font-mono">
                        <span className="text-[10px] text-zinc-500">
                          {t.fanControl.fanSpeedLabel}
                        </span>
                        <p className="mt-2 text-2xl font-semibold tabular-nums text-[#30D158]">
                          {targetRpm.toLocaleString()}
                        </p>
                        <span className="mt-1 text-[10px] text-zinc-500">RPM</span>
                      </div>
                    </div>
                  </div>

                  {/* 4 Mode Switcher + Contextual Control */}
                  <div className="mt-4 rounded-xl border border-white/[0.08] bg-black p-4">
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {(["auto", "full", "constant", "curve"] as const).map((mode) => {
                        const active = fanMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setFanMode(mode)}
                            className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                              active
                                ? "bg-[#f5f5f7] font-semibold text-black"
                                : "border border-white/[0.08] text-zinc-400 hover:border-white/20 hover:text-white"
                            }`}
                          >
                            <Fan className="h-3 w-3" />
                            <span>{t.fanControl.modes[mode].label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-3 text-xs text-[#8e8e93]">
                      {t.fanControl.modes[fanMode].note}
                    </p>

                    {fanMode === "constant" && (
                      <div className="mt-3 border-t border-white/[0.08] pt-3">
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="text-zinc-400">{t.fanControl.targetRpmLabel}</span>
                          <span className="tabular-nums text-[#f5f5f7]">
                            {constantRpm.toLocaleString()} RPM
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1800}
                          max={5800}
                          step={100}
                          value={constantRpm}
                          onChange={(e) => setConstantRpm(Number(e.target.value))}
                          aria-label={t.fanControl.targetRpmLabel}
                          className="mt-2 w-full accent-white cursor-pointer"
                        />
                      </div>
                    )}

                    {fanMode === "curve" && (
                      <div className="mt-3 border-t border-white/[0.08] pt-3">
                        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                          <span>50°C (1,800 RPM)</span>
                          <span className="text-zinc-300">
                            {simulatedCpuTemp}°C → {targetRpm.toLocaleString()} RPM
                          </span>
                          <span>80°C (5,800 RPM)</span>
                        </div>
                        <svg
                          viewBox="0 0 320 56"
                          className="mt-2 h-14 w-full overflow-visible"
                          aria-hidden="true"
                        >
                          <line
                            x1="8"
                            y1="48"
                            x2="312"
                            y2="48"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="1"
                          />
                          <path
                            d="M 8 44 C 110 42, 185 26, 312 8"
                            fill="none"
                            stroke="rgba(255,255,255,0.55)"
                            strokeWidth="2"
                          />
                          <circle
                            cx={heavyLoad ? 278 : 112}
                            cy={heavyLoad ? 12 : 38}
                            r="4.5"
                            fill={heavyLoad ? "#FF9F0A" : "#30D158"}
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* 3 Hardware Safety Layers Strip */}
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {[
                      t.fanControl.safety1,
                      t.fanControl.safety2,
                      t.fanControl.safety3,
                    ].map((layer) => (
                      <div
                        key={layer}
                        className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-black px-3 py-2 font-mono text-[11px] text-zinc-300"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#30D158]" />
                        <span className="truncate">{layer}</span>
                      </div>
                    ))}
                  </div>
                </div>
                </Tilt3DCard>
              </div>

              {/* Editorial Copy */}
              <div className="order-1 space-y-5 lg:order-2 lg:col-span-5">
                <p
                  data-chapter-text
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500"
                >
                  {t.fanControl.eyebrow}
                </p>
                <h2
                  data-chapter-text
                  className="text-3xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-4xl sm:leading-[1.08]"
                >
                  {t.fanControl.title}
                </h2>
                <p
                  data-chapter-text
                  className="text-[15px] leading-relaxed text-[#8e8e93]"
                >
                  {t.fanControl.desc}
                </p>
                <ul
                  data-chapter-text
                  className="space-y-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400"
                >
                  <li className="flex items-center justify-between">
                    <span>Hardware Support</span>
                    <span className="text-[#f5f5f7]">{t.fanControl.specChips}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Fan Modes</span>
                    <span className="text-[#f5f5f7]">{t.fanControl.specModes}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Hardware Failsafe</span>
                    <span className="text-[#30D158]">{t.fanControl.specSafety}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CHAPTER 05: Built-in Vietnamese Telex Keyboard */}
          <div
            id="vietnamese-ime"
            data-chapter
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
          >
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Editorial Copy (Left on desktop) */}
              <div className="space-y-5 lg:col-span-5">
                <p
                  data-chapter-text
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500"
                >
                  {t.vietnameseIme.eyebrow}
                </p>
                <h2
                  data-chapter-text
                  className="text-3xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-4xl sm:leading-[1.08]"
                >
                  {t.vietnameseIme.title}
                </h2>
                <p
                  data-chapter-text
                  className="text-[15px] leading-relaxed text-[#8e8e93]"
                >
                  {t.vietnameseIme.desc}
                </p>
                <ul
                  data-chapter-text
                  className="space-y-2 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400"
                >
                  <li className="flex items-center justify-between">
                    <span>{t.vietnameseIme.specShortcutLabel}</span>
                    <span className="text-[#f5f5f7]">{t.vietnameseIme.specShortcutVal}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>{t.vietnameseIme.specSmartAppLabel}</span>
                    <span className="text-[#f5f5f7]">{t.vietnameseIme.specSmartAppVal}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>{t.vietnameseIme.specFixLabel}</span>
                    <span className="text-[#30D158]">{t.vietnameseIme.specFixVal}</span>
                  </li>
                </ul>
              </div>

              {/* Interactive Vietnamese Telex Console (Right on desktop) */}
              <div data-chapter-visual className="lg:col-span-7">
                <Tilt3DCard maxTilt={5} glareOpacity={0.14} className="rounded-2xl">
                  <div className="hardware-grid rounded-2xl border border-white/[0.1] bg-[#08080a] p-6 sm:p-8">
                    {/* Console Header + Live ⌃Space Toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 font-mono text-[11px]">
                      <span className="text-zinc-500">{t.vietnameseIme.consoleTitle}</span>
                      <button
                        type="button"
                        onClick={() => setImeMode((m) => (m === "VN" ? "EN" : "VN"))}
                        className="inline-flex items-center gap-2 rounded-md border border-white/[0.16] bg-black px-2.5 py-1 text-[11px] text-[#f5f5f7] transition-colors hover:border-white/30 cursor-pointer"
                      >
                        <Keyboard className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span className="text-zinc-400">⌃Space</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            imeMode === "VN"
                              ? "bg-[#30D158]/20 text-[#30D158]"
                              : "bg-white/10 text-zinc-200"
                          }`}
                        >
                          {imeMode === "VN" ? "VN · Telex" : "EN · ABC"}
                        </span>
                      </button>
                    </div>

                    {/* Smart Per-App Language Preview */}
                    <div className="mt-5 rounded-xl border border-white/[0.08] bg-black p-4">
                      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                        <span>{t.vietnameseIme.smartAppTitle}</span>
                        <span className="text-[#f5f5f7]">
                          {activeImeApp} →{" "}
                          <span className={imeMode === "VN" ? "text-[#30D158]" : "text-[#38BDF8]"}>
                            {imeMode}
                          </span>
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {imeApps.map((app) => {
                          const active = activeImeApp === app.name;
                          return (
                            <button
                              key={app.name}
                              type="button"
                              onClick={() => {
                                setActiveImeApp(app.name);
                                setImeMode(app.lang);
                              }}
                              className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                                active
                                  ? "border-white/30 bg-[#f5f5f7] font-semibold text-black"
                                  : "border-white/[0.08] bg-[#0c0c0f] text-zinc-300 hover:border-white/20 hover:text-white"
                              }`}
                            >
                              <span>{app.name}</span>
                              <span
                                className={`text-[10px] ${
                                  active
                                    ? "text-zinc-700"
                                    : app.lang === "VN"
                                      ? "text-[#30D158]"
                                      : "text-zinc-500"
                                }`}
                              >
                                {app.lang}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interactive Telex Keystroke -> Clean Output Demo */}
                    <div className="mt-4 rounded-xl border border-white/[0.08] bg-black p-4">
                      <p className="font-mono text-[10px] text-zinc-500">
                        {t.vietnameseIme.sampleTitle}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {telexSamples.map((sample, idx) => (
                          <button
                            key={sample.label}
                            type="button"
                            onClick={() => {
                              setActiveTelexSample(idx);
                              setImeMode("VN");
                            }}
                            className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                              activeTelexSample === idx
                                ? "bg-[#f5f5f7] font-semibold text-black"
                                : "border border-white/[0.08] text-zinc-400 hover:text-white"
                            }`}
                          >
                            {sample.label}
                          </button>
                        ))}
                      </div>

                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-lg border border-white/[0.07] bg-[#0c0c0f] p-3">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {t.vietnameseIme.rawLabel}
                          </span>
                          <p className="mt-1.5 font-mono text-xs text-zinc-300">
                            {telexSamples[activeTelexSample].raw}
                          </p>
                        </div>

                        <div className="rounded-lg border border-[#30D158]/25 bg-[#0c0c0f] p-3">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#30D158]">
                            {t.vietnameseIme.resultLabel}
                          </span>
                          <p className="mt-1.5 text-sm font-semibold text-[#f5f5f7]">
                            {imeMode === "VN"
                              ? telexSamples[activeTelexSample].output
                              : telexSamples[activeTelexSample].raw}
                          </p>
                        </div>
                      </div>

                      <p className="mt-2.5 font-mono text-[11px] text-zinc-500">
                        {telexSamples[activeTelexSample].note}
                      </p>
                    </div>

                    {/* 3 Highlights Strip */}
                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {[
                        t.vietnameseIme.badge1,
                        t.vietnameseIme.badge2,
                        t.vietnameseIme.badge3,
                      ].map((badge) => (
                        <div
                          key={badge}
                          className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-black px-3 py-2 font-mono text-[11px] text-zinc-300"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#30D158]" />
                          <span className="truncate">{badge}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            VERSIONS & DIRECT DOWNLOADS LIST
        ============================================================ */}
        <section
          id="versions"
          className="border-t border-white/[0.08] bg-[#040405]/70 backdrop-blur-sm py-20 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  {t.releases.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-3xl">
                  {t.releases.title}
                </h2>
              </div>
              <Link
                href="/releases"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#8e8e93] transition-colors hover:text-[#f5f5f7]"
              >
                <span>{t.hero.allVersions}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a0a0c]">
              {payload.releases.slice(0, 5).map((rel) => (
                <div
                  key={rel.tag}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-semibold text-[#f5f5f7]">
                        {rel.tag}
                      </span>
                      {rel.isLatest && (
                        <span className="rounded-full border border-[#30D158]/30 bg-[#30D158]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#30D158]">
                          {t.releases.latestBadge}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-zinc-500">
                        {formatReleaseDate(rel.releaseDate, locale)} ·{" "}
                        {formatBytes(rel.fileSizeBytes)} · macOS {rel.minMacOS}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#8e8e93]">
                      {rel.summary[locale]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/releases#release-${rel.version}`}
                      className="inline-flex items-center rounded-full border border-white/[0.12] px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      Changelog
                    </Link>
                    <a
                      href={rel.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        rel.isLatest
                          ? "bg-[#f5f5f7] text-black hover:bg-white"
                          : "border border-white/[0.15] bg-white/[0.06] text-[#f5f5f7] hover:bg-white/[0.12]"
                      }`}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{rel.tag}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            FIRST-LAUNCH GATEKEEPER GUIDE (Authentic macOS Terminal UI)
        ============================================================ */}
        <section
          id="install"
          className="border-t border-white/[0.08] bg-[#040405]/75 backdrop-blur-sm py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  {t.install.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-3xl">
                  {t.install.title}
                </h2>
              </div>
              <Link
                href="/releases"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#8e8e93] transition-colors hover:text-[#f5f5f7]"
              >
                <span>{t.hero.allVersions}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Authentic macOS Terminal Window */}
            <Tilt3DCard maxTilt={3.5} glareOpacity={0.11} className="rounded-2xl">
            <div
              data-install-window
              className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a0a0c] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
            >
              {/* macOS Window Titlebar */}
              <div className="flex h-10 items-center justify-between border-b border-white/[0.08] bg-[#111114] px-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  zsh — notchspace-setup
                </span>
                <span className="w-12" />
              </div>

              <div className="divide-y divide-white/[0.08]">
                <div className="p-6 sm:p-7">
                  <p className="text-xs leading-relaxed text-[#8e8e93]">
                    {t.install.subtitle}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[11px] text-zinc-500">STEP 01</p>
                      <h3 className="mt-1.5 text-sm font-semibold text-[#f5f5f7]">
                        {t.install.step1Title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#8e8e93]">
                        {t.install.step1Desc}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] text-zinc-500">STEP 02</p>
                      <h3 className="mt-1.5 text-sm font-semibold text-[#f5f5f7]">
                        {t.install.step2Title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#8e8e93]">
                        {t.install.step2Desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Command Bar */}
                <div className="flex flex-col items-stretch justify-between gap-3 bg-black px-6 py-4 sm:flex-row sm:items-center sm:px-7">
                  <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-[#30D158]" />
                    <code className="truncate text-[#f5f5f7]">{GATEKEEPER_CMD}</code>
                  </div>

                  <button
                    type="button"
                    onClick={copyCommand}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-white/[0.15] bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] font-medium text-[#f5f5f7] transition-colors hover:bg-white/[0.14] cursor-pointer"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#30D158]" />
                        <span>{t.install.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.install.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
            </Tilt3DCard>
          </div>
        </section>
      </main>

        <Footer />
      </div>
    </div>
  );
}
