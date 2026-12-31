import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useId,
} from "react";
import { Easing, clamp, interpolate, spring } from "../lib/motion";
import { highlight } from "../lib/highlight";
import { CopyButton } from "./CopyButton";
import { CodeIcon, PauseIcon, PlayIcon, SlidersIcon, SparklesIcon } from "./Icons";

const FPS = 30;
const DURATION = 150; // 5s at 30fps

const tabs = [
  { key: "preview", label: "实时预览", file: "Title · Composition" },
  { key: "code", label: "Title.tsx", file: "src/Title.tsx" },
  { key: "agent", label: "智能体", file: "agent.session" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

type CodeRow = {
  text: string;
  scene?: 1 | 2 | 3;
};

const codeRows: CodeRow[] = [
  { text: "import { AbsoluteFill, spring, useCurrentFrame } from 'remotion';" },
  { text: "" },
  { text: "export const Title = () => {" },
  { text: "  const frame = useCurrentFrame();" },
  { text: "  const fps = 30;" },
  { text: "" },
  { text: "  // 片头 Sequence：品牌弹簧入场，标题逐字升起", scene: 1 },
  { text: "  const logo = spring({ frame, fps, config: { damping: 11 } });", scene: 1 },
  {
    text: "  const charY = (i) => spring({ frame: frame - 6 - i * 1.5, fps });",
    scene: 1,
  },
  { text: "" },
  { text: "  // 三模式 Sequence：卡片按序错峰上浮", scene: 2 },
  { text: "  const cardY = (i) => spring({ frame: frame - 54 - i * 6, fps });", scene: 2 },
  { text: "  const active = Math.floor((frame - 50) / 14) % 3;", scene: 2 },
  { text: "" },
  { text: "  // 结尾 Sequence：命令行滑入与光标闪烁", scene: 3 },
  { text: "  const ctaIn = spring({ frame: frame - 114, fps, damping: 14 });", scene: 3 },
  { text: "  const blink = Math.floor(frame / 7) % 2 === 0;", scene: 3 },
  { text: "" },
  { text: "  return (" },
  { text: "    <AbsoluteFill style={{ background: '#0a0910' }}>" },
  { text: "      {/* 三个 Sequence 共享同一个 frame */}" },
  { text: "    </AbsoluteFill>" },
  { text: "  );" },
  { text: "};" },
];

const codeText = codeRows.map((row) => row.text).join("\n");

const agentPrompt = "做一个 5 秒产品片头：品牌弹簧字入场、三模式卡片轮次高亮、结尾给出安装命令。";

const modeCards = [
  { title: "智能体", sub: "Agent Skills", tint: "#ffd75e", Icon: SparklesIcon },
  { title: "交互式", sub: "Studio", tint: "#a5b0ff", Icon: SlidersIcon },
  { title: "编程式", sub: "React Code", tint: "#ff9163", Icon: CodeIcon },
];

const waveBars = Array.from({ length: 96 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.47) * 0.6 + Math.sin(i * 1.31) * 0.4);
  return 18 + Math.round(v * 82);
});

function BrandGlyph({ className = "", size = "16cqw" }: { className?: string; size?: string }) {
  const gid = useId();
  return (
    <svg
      className={className}
      style={{ width: size, height: size }}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffd75e" />
          <stop offset="1" stopColor="#ff5a2b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${gid})`} />
      <path d="M17 19h9.5l9 13-9 13H17l9-13-9-13z" fill="#17130f" />
      <path d="M30.5 19H40l9 13-9 13h-9.5l9-13-9-13z" fill="#17130f" opacity="0.58" />
    </svg>
  );
}

function maskedChars(text: string, progress: (index: number) => number, gradient = false) {
  return text.split("").map((ch, i) => {
    const p = progress(i);
    const style: CSSProperties = {
      opacity: clamp(p, 0, 1),
      transform: `translateY(${((1 - p) * 105).toFixed(2)}%)`,
    };
    return (
      <span className={`sc-char-mask ${gradient ? "is-grad" : ""}`} key={`${ch}-${i}`}>
        <span className="sc-char" style={style}>
          {ch === " " ? " " : ch}
        </span>
      </span>
    );
  });
}

function StudioCanvas({ frame, guides }: { frame: number; guides: boolean }) {
  // Shared ambient light motion, all pure functions of frame.
  const orbX = Math.sin(frame / 32) * 7;
  const orbY = Math.cos(frame / 38) * 5;
  const scene1Exit = interpolate(frame, [43, 50], [1, 0]);
  const scene1Enter = interpolate(frame, [0, 4], [0, 1]);
  const scene1Opacity = Math.min(scene1Exit, scene1Enter);

  const scene2Opacity = interpolate(frame, [50, 55, 94, 100], [0, 1, 1, 0]);
  const scene3Opacity = interpolate(frame, [100, 106], [0, 1]);

  const logoSpring = spring({ frame, fps: FPS, damping: 11, stiffness: 110 });
  const logoRot = interpolate(frame, [0, 24], [-16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeCard = ((Math.floor((frame - 50) / 14) % 3) + 3) % 3;
  const endMark = spring({ frame: frame - 101, fps: FPS, damping: 12, stiffness: 115 });
  const endTitle = spring({ frame: frame - 105, fps: FPS, damping: 14, stiffness: 120 });
  const endTag = interpolate(frame, [110, 122], [0, 1], { easing: Easing.out(Easing.cubic) });
  const endCta = spring({ frame: frame - 114, fps: FPS, damping: 14, stiffness: 130 });
  const blinkOn = Math.floor(frame / 7) % 2 === 0;

  return (
    <div className="studio-canvas">
      <div
        className="sc-orb sc-orb-a"
        style={{ transform: `translate3d(${orbX.toFixed(2)}cqw, ${orbY.toFixed(2)}cqw, 0)` }}
        aria-hidden="true"
      />
      <div
        className="sc-orb sc-orb-b"
        style={{ transform: `translate3d(${(-orbX).toFixed(2)}cqw, ${(-orbY).toFixed(2)}cqw, 0)` }}
        aria-hidden="true"
      />
      <div className="sc-grid" aria-hidden="true" />

      {/* Scene 01 · Intro kinetic type */}
      <div className="sc-layer" style={{ opacity: scene1Opacity }} aria-hidden="true">
        <div
          className="sc-chip"
          style={{
            opacity: interpolate(frame, [0, 10], [0, 1]),
            transform: `translateY(${((1 - interpolate(frame, [0, 10], [0, 1])) * 10).toFixed(2)}px)`,
          }}
        >
          SPRING · INTERPOLATE · SEQUENCE
        </div>
        <div
          style={{
            transform: `scale(${logoSpring.toFixed(4)}) rotate(${logoRot.toFixed(2)}deg)`,
            margin: "1.6cqw 0",
          }}
        >
          <BrandGlyph />
        </div>
        <div className="sc-h1">
          <div className="sc-h1-line">
            {maskedChars("Hello,", (i) =>
              spring({ frame: frame - 3 - i * 1.5, fps: FPS, damping: 13, stiffness: 130 }),
            )}
          </div>
          <div className="sc-h1-line is-grad-line">
            {maskedChars(
              "Remotion.",
              (i) => spring({ frame: frame - 7 - i * 1.4, fps: FPS, damping: 13, stiffness: 130 }),
              true,
            )}
          </div>
        </div>
        <p
          className="sc-sub"
          style={{
            opacity: interpolate(frame, [20, 31], [0, 1]),
            transform: `translateY(${interpolate(frame, [20, 31], [12, 0]).toFixed(2)}px)`,
          }}
        >
          代码即画面 · 每一帧皆可计算
        </p>
      </div>

      {/* Scene 02 · Three ways */}
      <div className="sc-layer" style={{ opacity: scene2Opacity }} aria-hidden="true">
        <div
          className="sc-s2-label"
          style={{
            transform: `translateY(${((1 - interpolate(frame, [50, 58], [0, 1])) * 14).toFixed(2)}px)`,
          }}
        >
          三种方式 · 同一个终点
        </div>
        <div className="sc-cards">
          {modeCards.map((item, i) => {
            const s = spring({ frame: frame - 54 - i * 6, fps: FPS, damping: 13, stiffness: 120 });
            const Icon = item.Icon;
            const isActive = i === activeCard;
            return (
              <div
                className={`sc-mode-card ${isActive ? "is-active" : ""}`}
                key={item.title}
                style={
                  {
                    transform: `translateY(${((1 - s) * 80).toFixed(2)}px) scale(${(0.86 + 0.14 * s).toFixed(4)})`,
                    opacity: clamp(s * 1.5, 0, 1),
                    "--card-tint": item.tint,
                  } as CSSProperties
                }
              >
                <span className="sc-mode-icon">
                  <Icon size={18} />
                </span>
                <strong>{item.title}</strong>
                <small>{item.sub}</small>
                <span className="sc-mode-bar">
                  <i
                    style={{
                      width: `${interpolate(frame, [54 + i * 6, 90], [8, 100]).toFixed(1)}%`,
                    }}
                  />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scene 03 · Outro lockup */}
      <div className="sc-layer" style={{ opacity: scene3Opacity }} aria-hidden="true">
        <div
          className="sc-orbit-wrap"
          style={{ transform: `rotate(${(frame * 1.8).toFixed(1)}deg)` }}
        >
          <svg viewBox="0 0 200 200" fill="none">
            <circle
              cx="100"
              cy="100"
              r="86"
              stroke="rgba(255, 215, 94, 0.35)"
              strokeWidth="1.2"
              strokeDasharray="4 8"
            />
            <circle cx="100" cy="14" r="4" fill="#ffd75e" />
            <circle cx="186" cy="100" r="3" fill="#ff9163" />
          </svg>
        </div>
        <div className="sc-end-lockup">
          <div style={{ transform: `scale(${endMark.toFixed(4)})`, opacity: clamp(endMark, 0, 1) }}>
            <BrandGlyph size="10.5cqw" />
          </div>
          <div
            className="sc-end-title"
            style={{
              transform: `translateY(${((1 - endTitle) * 36).toFixed(2)}px)`,
              opacity: clamp(endTitle * 1.6, 0, 1),
            }}
          >
            Remotion
          </div>
          <p className="sc-end-tag" style={{ opacity: endTag }}>
            Make videos programmatically.
          </p>
          <div
            className="sc-end-cmd"
            style={{
              transform: `translateY(${((1 - endCta) * 44).toFixed(2)}px)`,
              opacity: clamp(endCta * 1.5, 0, 1),
            }}
          >
            <span className="sc-cmd-prompt">$</span>
            <span>npx create-video@latest</span>
            <span className="sc-cursor" style={{ opacity: blinkOn ? 1 : 0 }} />
          </div>
        </div>
      </div>

      {guides ? (
        <div className="sc-guides" aria-hidden="true">
          <span className="sc-guide-thirds-h1" />
          <span className="sc-guide-thirds-h2" />
          <span className="sc-guide-thirds-v1" />
          <span className="sc-guide-thirds-v2" />
          <span className="sc-safe-box" />
        </div>
      ) : null}
    </div>
  );
}

export function StudioPreview() {
  const prefersReduced = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [tab, setTab] = useState<TabKey>("preview");
  const [frame, setFrame] = useState(() => (prefersReduced() ? 24 : 0));
  const [playing, setPlaying] = useState(() => !prefersReduced());
  const [loop, setLoop] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [guides, setGuides] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [dragging, setDragging] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lanesRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const frameRef = useRef(frame);
  const loopRef = useRef(loop);
  loopRef.current = loop;

  useEffect(() => {
    frameRef.current = frame;
  }, [frame]);

  const seek = useCallback((next: number) => {
    const clamped = clamp(next, 0, DURATION);
    frameRef.current = clamped;
    setFrame(clamped);
  }, []);

  // Track whether the studio is visible on screen or tab is focused so we only
  // run rAF when the user can actually see it.
  useEffect(() => {
    const node = rootRef.current;
    let observer: IntersectionObserver | undefined;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInView(entry.isIntersecting);
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(node);
    }
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Frame-accurate playback clock.
  useEffect(() => {
    if (!playing || !inView || !pageVisible) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      let next = frameRef.current + dt * FPS * speed;
      if (next >= DURATION) {
        if (loopRef.current) {
          next = next % DURATION;
        } else {
          next = DURATION;
          frameRef.current = next;
          setFrame(next);
          setPlaying(false);
          return;
        }
      }
      frameRef.current = next;
      setFrame(next);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [playing, inView, pageVisible, speed]);

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const lanes = lanesRef.current;
      if (!lanes) return;
      const rect = lanes.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      seek(Math.round(ratio * DURATION));
    },
    [seek],
  );

  const onLanesPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    seekFromClientX(event.clientX);
  };

  const onLanesPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    seekFromClientX(event.clientX);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onLanesKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    const step = event.shiftKey ? 10 : 1;
    switch (event.key) {
      case "ArrowRight":
        next = Math.floor(frameRef.current) + step;
        break;
      case "ArrowLeft":
        next = Math.floor(frameRef.current) - step;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = DURATION;
        break;
      case " ":
        event.preventDefault();
        setPlaying((p) => !p);
        return;
      default:
        return;
    }
    if (next !== null) {
      event.preventDefault();
      seek(next);
    }
  };

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((t) => t.key === tab);
    let next = index;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setTab(tabs[next].key);
    tabRefs.current[next]?.focus();
  };

  const displayFrame = Math.min(DURATION, Math.floor(frame + 0.001));
  const seconds = Math.floor(displayFrame / FPS);
  const ff = String(displayFrame % FPS).padStart(2, "0");
  const sceneNo = frame < 50 ? 1 : frame < 100 ? 2 : 3;
  const sceneNames = ["", "片头 Intro", "三模式 Modes", "结尾 Outro"];
  const sceneRanges: Record<1 | 2 | 3, string> = {
    1: "L7–9",
    2: "L11–13",
    3: "L15–16",
  };

  const renderProgress = interpolate(frame, [96, 148], [0, 100]);
  const ratioPct = (frame / DURATION) * 100;

  return (
    <div className="studio-wrap" ref={rootRef}>
      <div className="studio-backdrop" aria-hidden="true" />
      <div className="studio-window">
        {/* Window chrome + tabs */}
        <div className="st-bar">
          <div className="st-dots" aria-hidden="true">
            <span className="st-dot st-dot-r" />
            <span className="st-dot st-dot-y" />
            <span className="st-dot st-dot-g" />
          </div>
          <span className="st-crumb">Studio · {tabs.find((t) => t.key === tab)?.file}</span>
          <div
            className="st-tabs"
            role="tablist"
            aria-label="Studio 视图切换"
            onKeyDown={onTabKeyDown}
          >
            {tabs.map((item, index) => (
              <button
                key={item.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`st-tab-${item.key}`}
                aria-selected={tab === item.key}
                aria-controls={`st-panel-${item.key}`}
                tabIndex={tab === item.key ? 0 : -1}
                className={`st-tab ${tab === item.key ? "is-active" : ""}`}
                onClick={() => setTab(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main viewport panels */}
        <div
          id="st-panel-preview"
          role="tabpanel"
          aria-labelledby="st-tab-preview"
          hidden={tab !== "preview"}
          className="st-viewport"
        >
          <StudioCanvas frame={frame} guides={guides} />
        </div>

        <div
          id="st-panel-code"
          role="tabpanel"
          aria-labelledby="st-tab-code"
          hidden={tab !== "code"}
          className="st-viewport"
        >
          <div className="st-code-head">
            <span className="st-code-live">
              <i aria-hidden="true" />
              {frame < 50
                ? "正在渲染片头场景"
                : frame < 100
                  ? "正在渲染三模式场景"
                  : "正在渲染结尾场景"}
            </span>
            <span className="st-code-lines">{sceneRanges[sceneNo]} 执行中</span>
          </div>
          <pre className="st-code" tabIndex={0} aria-label="Title.tsx 代码示例">
            {codeRows.map((row, index) => {
              const isActive = row.scene !== undefined && row.scene === sceneNo;
              const isRoot = index === 3 || index === 4;
              return (
                <div
                  className={`st-code-row ${isActive ? "is-active" : ""} ${isRoot ? "is-root" : ""}`}
                  key={`code-${index}`}
                >
                  <span className="st-code-no" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span
                    className="st-code-txt"
                    dangerouslySetInnerHTML={{
                      __html: row.text.length > 0 ? highlight(row.text) : "&#8203;",
                    }}
                  />
                </div>
              );
            })}
          </pre>
        </div>

        <div
          id="st-panel-agent"
          role="tabpanel"
          aria-labelledby="st-tab-agent"
          hidden={tab !== "agent"}
          className="st-viewport"
        >
          <div className="st-agent">
            <div className="st-agent-prompt">
              <span className="st-agent-arrow" aria-hidden="true">
                &gt;
              </span>
              <p>{agentPrompt}</p>
            </div>
            <div className="st-agent-file">
              <span>Composition</span>
              <code>src/Title.tsx · 1920×1080 · 30fps</code>
            </div>
            <ol className="st-agent-steps">
              <li className="is-done">
                <span className="st-step-mark" aria-hidden="true" />
                <span>读取项目结构，注册 Title Composition</span>
                <em>完成</em>
              </li>
              <li className={frame >= 30 ? "is-done" : "is-doing"}>
                <span className="st-step-mark" aria-hidden="true" />
                <span>编写 spring 字效与三个 Sequence 轨道</span>
                <em>{frame >= 30 ? "完成" : "进行中"}</em>
              </li>
              <li className={frame >= 100 ? "is-done" : frame >= 30 ? "is-doing" : "is-pending"}>
                <span className="st-step-mark" aria-hidden="true" />
                <span>在 Studio 中校准转场节奏与音效波形</span>
                <em>{frame >= 100 ? "完成" : frame >= 30 ? "进行中" : "排队中"}</em>
              </li>
              <li
                className={
                  renderProgress >= 99.5 ? "is-done" : frame >= 100 ? "is-doing" : "is-pending"
                }
              >
                <span className="st-step-mark" aria-hidden="true" />
                <span>渲染预览 out/title.mp4</span>
                <em>{renderProgress >= 99.5 ? "完成" : `${Math.round(renderProgress)}%`}</em>
              </li>
            </ol>
            <div className="st-agent-progress">
              <span className="st-agent-bar">
                <i style={{ width: `${renderProgress.toFixed(1)}%` }} />
              </span>
              <span className="st-agent-meta">
                {frame < 100 ? "拖动下方时间轴可推进渲染预览" : "正在输出 H.264 视频帧"}
              </span>
            </div>
          </div>
        </div>

        {/* Info strip */}
        <div className="st-infobar">
          <span className="st-scene-tag">SCENE 0{sceneNo}</span>
          <span className="st-scene-name">{sceneNames[sceneNo]}</span>
          <span className="st-infobar-right">
            <span className="st-dim">1920 × 1080 · 30fps</span>
          </span>
        </div>

        {/* Transport */}
        <div className="st-transport">
          <div className="st-transport-left">
            <button
              type="button"
              className="st-play-btn"
              onClick={() => {
                if (!playing && frameRef.current >= DURATION) {
                  seek(0);
                }
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "暂停预览" : "播放预览"}
              title={playing ? "暂停（空格）" : "播放（空格）"}
            >
              {playing ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
            </button>
            <div className="st-timecode" aria-label={`时间码 ${seconds} 秒 ${Number(ff)} 帧`}>
              <span>
                00:0{seconds}:{ff}
              </span>
              <small>
                f {String(displayFrame).padStart(3, "0")}/{DURATION}
              </small>
            </div>
          </div>

          <div className="st-transport-right">
            <div className="st-speed-group" role="group" aria-label="播放倍速">
              {[0.5, 1].map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`st-chip-btn ${speed === s ? "is-on" : ""}`}
                  aria-pressed={speed === s}
                  onClick={() => setSpeed(s)}
                >
                  {s}×
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`st-chip-btn ${loop ? "is-on" : ""}`}
              aria-pressed={loop}
              onClick={() => setLoop((v) => !v)}
            >
              循环
            </button>
            <button
              type="button"
              className={`st-chip-btn ${guides ? "is-on" : ""}`}
              aria-pressed={guides}
              onClick={() => setGuides((v) => !v)}
            >
              安全框
            </button>
          </div>
        </div>

        {/* Tracks */}
        <div className="st-timeline">
          <div className="st-gutter" aria-hidden="true">
            <span className="st-gutter-ruler">TRK</span>
            <span className="st-gutter-v1">V1</span>
            <span className="st-gutter-v2">V2</span>
            <span className="st-gutter-a1">A1</span>
          </div>

          <div
            ref={lanesRef}
            className={`st-lanes ${dragging ? "is-dragging" : ""}`}
            role="slider"
            tabIndex={0}
            aria-label="时间轴帧位置（方向键逐帧移动，空格播放暂停）"
            aria-valuemin={0}
            aria-valuemax={DURATION}
            aria-valuenow={displayFrame}
            aria-valuetext={`第 ${displayFrame} 帧，共 ${DURATION} 帧`}
            onKeyDown={onLanesKeyDown}
            onPointerDown={onLanesPointerDown}
            onPointerMove={onLanesPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div className="st-ruler" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((sec) => (
                <span
                  className="st-tick"
                  key={sec}
                  style={{
                    left: sec === 5 ? "auto" : `${sec * 20}%`,
                    right: sec === 5 ? 0 : "auto",
                  }}
                >
                  {sec}s
                </span>
              ))}
              {Array.from({ length: 10 }, (_, i) => (
                <i
                  className="st-tick-mark"
                  key={`m-${i}`}
                  style={{ left: `${(i * 10 + 5).toFixed(1)}%` }}
                />
              ))}
            </div>

            <div className="st-lane st-lane-v1" aria-hidden="true">
              <span
                className={`st-clip st-clip-1 ${sceneNo === 1 ? "is-current" : ""}`}
                style={{ width: `${(50 / DURATION) * 100}%` }}
                title="片头 Intro"
              >
                片头
              </span>
              <span
                className={`st-clip st-clip-2 ${sceneNo === 2 ? "is-current" : ""}`}
                style={{ width: `${(50 / DURATION) * 100}%` }}
                title="三模式 Modes"
              >
                三模式
              </span>
              <span
                className={`st-clip st-clip-3 ${sceneNo === 3 ? "is-current" : ""}`}
                style={{ width: `${(50 / DURATION) * 100}%` }}
                title="结尾 Outro"
              >
                结尾
              </span>
            </div>

            <div className="st-lane st-lane-v2" aria-hidden="true">
              <span className="st-sub-clip" style={{ left: "2%", width: "26%" }}>
                Hello, Remotion.
              </span>
              <span className="st-sub-clip" style={{ left: "35%", width: "28%" }}>
                三种方式
              </span>
              <span className="st-sub-clip" style={{ left: "73%", width: "25%" }}>
                create-video
              </span>
            </div>

            <div className="st-lane st-lane-a1" aria-hidden="true">
              {waveBars.map((h, i) => (
                <i
                  key={i}
                  className={(i / waveBars.length) * 100 <= ratioPct ? "is-played" : ""}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="st-playhead-layer" aria-hidden="true">
              <div
                className="st-playhead"
                style={{ left: `${clamp(ratioPct, 0, 100).toFixed(3)}%` }}
              >
                <span className="st-playhead-cap" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="st-foot">
          <span className="st-foot-file">
            <i className="st-rec-dot" aria-hidden="true" />
            每个像素都是 frame 的函数
          </span>
          <div className="st-foot-actions">
            <span className="st-foot-hint">点击或拖动轨道跳转</span>
            <CopyButton value={codeText} label="复制代码" />
          </div>
        </div>
      </div>
      <span className="sr-only">实时预览窗口展示由 React 代码按当前帧计算生成的动画画面。</span>
    </div>
  );
}
