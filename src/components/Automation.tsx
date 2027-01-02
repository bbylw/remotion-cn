import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useInView, usePageVisible, useReducedMotion } from "../lib/hooks";
import { clamp } from "../lib/motion";
import { CheckIcon, GridIcon, MonitorIcon, PauseIcon, PlayIcon, ServerIcon } from "./Icons";
import { Reveal } from "./Reveal";

/* ---------- 01 · Design system theme switcher ---------- */

type ThemePreset = {
  key: string;
  name: string;
  primary: string;
  accent: string;
  bg: string;
};

const themePresets: ThemePreset[] = [
  { key: "amber", name: "琥珀", primary: "#ffd75e", accent: "#ff5a2b", bg: "#17131d" },
  { key: "ocean", name: "深海", primary: "#7aa5ff", accent: "#8af0b0", bg: "#0c1526" },
  { key: "mint", name: "薄荷", primary: "#8af0b0", accent: "#ffd75e", bg: "#0d2019" },
  { key: "paper", name: "纸墨", primary: "#f3eee3", accent: "#ff6a35", bg: "#1c1a20" },
];

function DesignSystemVisual() {
  const [theme, setTheme] = useState(themePresets[0]);

  return (
    <div
      className="bento-visual ds-board"
      style={
        {
          "--ds-primary": theme.primary,
          "--ds-accent": theme.accent,
          "--ds-bg": theme.bg,
        } as CSSProperties
      }
    >
      <div className="ds-picker" role="group" aria-label="切换品牌配色主题">
        {themePresets.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`ds-swatch-btn ${theme.key === item.key ? "is-on" : ""}`}
            aria-pressed={theme.key === item.key}
            onClick={() => setTheme(item)}
          >
            <span className="ds-swatch-pair" aria-hidden="true">
              <i style={{ background: item.primary }} />
              <b style={{ background: item.accent }} />
            </span>
            {item.name}
          </button>
        ))}
      </div>

      <div className="ds-screen" aria-hidden="true">
        <div className="ds-screen-grid" />
        <div className="ds-logo-mark">
          <span />
        </div>
        <div className="ds-screen-type">
          <small>BRAND FILM · v4</small>
          <strong>品牌视觉组件库</strong>
          <span className="ds-lower-third">
            <i />
            <em>Parametrized by inputProps</em>
          </span>
        </div>
        <span className="ds-token-pill">{theme.primary}</span>
      </div>

      <div className="ds-tags" aria-hidden="true">
        <span>&lt;Title /&gt;</span>
        <span>&lt;LowerThird /&gt;</span>
        <span>&lt;Badge /&gt;</span>
        <span>&lt;Transition /&gt;</span>
      </div>
    </div>
  );
}

/* ---------- 02 · Render queue ---------- */

const jobs = [
  { id: "#4101", locale: "zh-CN", format: "16:9", offset: 0 },
  { id: "#4102", locale: "en-US", format: "16:9", offset: 11 },
  { id: "#4103", locale: "ja-JP", format: "9:16", offset: 24 },
  { id: "#4104", locale: "ko-KR", format: "1:1", offset: 36 },
];

function RenderQueueVisual() {
  const reduced = useReducedMotion();
  const queueRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(queueRef, { once: true, threshold: 0.25 });
  const [tick, setTick] = useState(() => (reduced ? 100 : 0));
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (reduced) {
      setTick(100);
      setRunning(false);
      return;
    }
    if (inView) {
      setRunning(true);
    }
  }, [inView, reduced]);

  useEffect(() => {
    if (!running || reduced) return;
    const timer = window.setInterval(() => {
      setTick((t) => Math.min(100, t + 2.4));
    }, 60);
    return () => window.clearInterval(timer);
  }, [running, reduced]);

  useEffect(() => {
    if (running && tick >= 100) {
      setRunning(false);
    }
  }, [tick, running]);

  return (
    <div ref={queueRef} className="bento-visual queue-board">
      <div className="queue-meta">
        <span className="queue-lambda">renderMedia · 并发 8</span>
        <span className="queue-sum">{running ? "渲染中" : "全部完成"}</span>
      </div>

      <div className="queue-list">
        {jobs.map((job) => {
          const pct = clamp(((tick - job.offset) / (100 - job.offset)) * 100, 0, 100);
          const done = pct >= 99.5;
          return (
            <div className={`queue-item ${done ? "is-done" : ""}`} key={job.id}>
              <span className="queue-id">{job.id}</span>
              <span className="queue-locale">
                {job.locale} · {job.format}
              </span>
              <span className="queue-track" aria-hidden="true">
                <i style={{ width: `${pct.toFixed(1)}%` }} />
              </span>
              <span className="queue-val">
                {done ? (
                  <>
                    <CheckIcon size={12} />
                    完成
                  </>
                ) : (
                  `${Math.round(pct)}%`
                )}
              </span>
            </div>
          );
        })}
      </div>

      <div className="queue-foot">
        <span>同一模板，多语言多比例并行产出</span>
        <button
          type="button"
          className="queue-run"
          onClick={() => {
            if (reduced) {
              setTick(100);
              setRunning(false);
              return;
            }
            setTick(0);
            setRunning(true);
          }}
        >
          <PlayIcon size={12} />
          重新渲染
        </button>
      </div>
    </div>
  );
}

/* ---------- 03 · Embedded mini Player ---------- */

function PlayerAppVisual() {
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const boardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(boardRef, { threshold: 0.05 });
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(() => !reduced);
  const DUR = 4;
  const FPS = 30;

  useEffect(() => {
    if (reduced) {
      setPlaying(false);
    }
  }, [reduced]);

  useEffect(() => {
    if (!playing || !inView || !pageVisible) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt) % DUR);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [playing, inView, pageVisible]);

  // Periodic values (0 at t=0 and t=4) so the loop has no seam.
  const phase = (t / DUR) * Math.PI * 2;
  const bob = Math.sin(phase) * 7;
  const spin = Math.sin(phase) * 12;
  const cardScale = 1 + Math.sin(phase) * 0.035;
  const wave = Array.from({ length: 28 }, (_, i) => {
    const h =
      30 + 60 * Math.abs(Math.sin(phase + i * 0.55) * 0.7 + Math.cos(phase * 2 + i * 0.3) * 0.3);
    return Math.min(96, h);
  });

  const frameNow = Math.min(DUR * FPS, Math.round(t * FPS));
  const sec = Math.floor(frameNow / FPS);
  const ff = String(frameNow % FPS).padStart(2, "0");

  return (
    <div ref={boardRef} className="bento-visual player-board">
      <button
        type="button"
        className="player-stage-btn"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "暂停嵌入播放器" : "播放嵌入播放器"}
      >
        <div className="player-stage" aria-hidden="true">
          <div className="player-orb" style={{ transform: `translateY(${bob.toFixed(2)}px)` }} />
          <div
            className="player-card"
            style={{
              transform: `translateY(${(-bob * 0.6).toFixed(2)}px) rotate(${spin.toFixed(2)}deg) scale(${cardScale.toFixed(3)})`,
            }}
          >
            <span className="player-card-tag">@remotion/player</span>
            <strong>Video as a Component</strong>
            <div className="player-wave">
              {wave.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <span className={`player-status-pill ${playing ? "is-playing" : ""}`}>
            <i />
            {playing ? "PLAYING" : "PAUSED"}
          </span>
        </div>
      </button>

      <div className="player-transport">
        <button
          type="button"
          className="player-mini-play"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "暂停" : "播放"}
        >
          {playing ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
        </button>
        <input
          type="range"
          min={0}
          max={DUR}
          step={0.02}
          value={t}
          aria-label="播放器进度（秒）"
          onChange={(e) => setT(Number(e.target.value))}
        />
        <span className="player-time">
          00:0{sec}:{ff} / 00:0{DUR}:00
        </span>
      </div>
    </div>
  );
}

export function Automation() {
  return (
    <section className="section section-paper automation" id="automation">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">
              <em>02</em>视频自动化
            </span>
            <h2 className="section-title">让视频生产自动运转</h2>
            <p className="section-lead">
              一条视频靠手工，一万条只能靠系统。把参数、模板和渲染管线搭好，Remotion
              就能嵌进你已有的整个工作流。
            </p>
          </div>
        </Reveal>

        <div className="bento">
          <Reveal className="bento-reveal">
            <article className="bento-card">
              <div className="bento-top">
                <span className="bento-icon">
                  <GridIcon size={22} />
                </span>
                <span className="card-no" aria-hidden="true">
                  01
                </span>
              </div>
              <h3 className="bento-title">设计系统</h3>
              <p className="bento-body">
                把品牌色、字体、转场和动画封装成组件库，数据通过参数传进来。点击切换主题，看整套组件同步换肤。
              </p>
              <DesignSystemVisual />
              <span className="bento-tag">参数化 · 动效组件库 · 品牌一致性</span>
            </article>
          </Reveal>

          <Reveal className="bento-reveal" delay={60}>
            <article className="bento-card">
              <div className="bento-top">
                <span className="bento-icon bento-icon-warm">
                  <ServerIcon size={22} />
                </span>
                <span className="card-no" aria-hidden="true">
                  02
                </span>
              </div>
              <h3 className="bento-title">批量渲染</h3>
              <p className="bento-body">
                在自有基础设施上渲染百万级视频，或用 Lambda、Vercel
                按需并发扩展。数据一变，视频跟着重出。
              </p>
              <RenderQueueVisual />
              <span className="bento-tag">Node.js · Lambda · Vercel</span>
            </article>
          </Reveal>

          <Reveal className="bento-reveal" delay={120}>
            <article className="bento-card">
              <div className="bento-top">
                <span className="bento-icon bento-icon-mint">
                  <MonitorIcon size={22} />
                </span>
                <span className="card-no" aria-hidden="true">
                  03
                </span>
              </div>
              <h3 className="bento-title">应用程序</h3>
              <p className="bento-body">
                用 Player 把视频嵌进网页，用 Editor Starter
                搭出时间线编辑器，小工具到完整编辑器皆用同一套 API。
              </p>
              <PlayerAppVisual />
              <span className="bento-tag">Player · Editor Starter · SDK</span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
