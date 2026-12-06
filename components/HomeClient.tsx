"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  HardDrive,
  Radio,
  Terminal,
  Volume2,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { IslandSimulator } from "@/components/IslandSimulator";
import { useLocale } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { formatBytes } from "@/lib/releases";
import type { ReleasesPayload } from "@/types/release";

const GATEKEEPER_CMD = "xattr -cr /Applications/DynamicNoti.app";

export function HomeClient({ payload }: { payload: ReleasesPayload }) {
  const { t, locale } = useLocale();
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [demoSegments, setDemoSegments] = useState(12);
  const [activeSchemeIdx, setActiveSchemeIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const latest = payload.latestStable;

  const urlSchemes = [
    {
      label: locale === "vi" ? "Mở nhanh Island" : "Toggle Island",
      cmd: "open 'dynamicnoti://toggle'",
    },
    {
      label: locale === "vi" ? "Bắt đầu Pomodoro 25p" : "Start 25m Pomodoro",
      cmd: "open 'dynamicnoti://timer?minutes=25'",
    },
    {
      label: locale === "vi" ? "Bật Keep Awake" : "Enable Keep Awake",
      cmd: "open 'dynamicnoti://awake?state=on'",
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
    }, rootRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-black text-[#f5f5f7]">
      <Navbar latestRelease={latest} />

      <main>
        {/* ============================================================
            HERO — Swiss Editorial Asymmetric Header + Hardware Stage
        ============================================================ */}
        <section className="border-b border-white/[0.08]">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
            {/* Technical Spec Eyebrow */}
            <div
              data-hero-eyebrow
              className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8e8e93]"
            >
              <span className="inline-flex items-center gap-2 text-[#f5f5f7]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
                SWIFT 6
              </span>
              <span className="text-zinc-700">/</span>
              <span>APPKIT + SWIFTUI</span>
              <span className="text-zinc-700">/</span>
              <span>MACOS 14+</span>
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
              <IslandSimulator />
            </div>
          </div>
        </section>

        {/* ============================================================
            ENGINEERING TELEMETRY STRIP (Architectural 4-Col Hairline)
        ============================================================ */}
        <section
          data-metrics-strip
          className="border-b border-white/[0.08] bg-[#050506]"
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
              </div>
            </div>
          </div>

          {/* CHAPTER 02: Vietnamese Lunar Calendar, Clipboard & AirDrop File Shelf */}
          <div data-chapter className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Visual Artifact (left on desktop for editorial rhythm) */}
              <div data-chapter-visual className="order-2 lg:order-1 lg:col-span-7">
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
                          { name: "DynamicNoti-1.0.0.zip", size: "2.3 MB" },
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
                        <span className="truncate">xattr -cr /Applications/DynamicNoti.app</span>
                        <span className="text-zinc-600">⌘1</span>
                      </div>
                      <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#0c0c0f] px-3 py-1.5">
                        <span className="truncate">shasum -a 256 DynamicNoti-1.0.0-macOS.zip</span>
                        <span className="text-zinc-600">⌘2</span>
                      </div>
                    </div>
                  </div>
                </div>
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
                    <span className="text-[#f5f5f7]">dynamicnoti://</span>
                  </li>
                </ul>
              </div>

              {/* Telemetry + URL Scheme Interactive Deck */}
              <div data-chapter-visual className="lg:col-span-7">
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
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            FIRST-LAUNCH GATEKEEPER GUIDE (Authentic macOS Terminal UI)
        ============================================================ */}
        <section
          id="install"
          className="border-t border-white/[0.08] bg-[#040405] py-20 sm:py-28"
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
                  zsh — dynamicnoti-setup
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
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
