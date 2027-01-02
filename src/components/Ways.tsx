import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { highlight } from "../lib/highlight";
import { useInView, useReducedMotion } from "../lib/hooks";
import { clamp, interpolate, spring } from "../lib/motion";
import { CodeIcon, LayersIcon, ResetIcon, SlidersIcon, SparklesIcon } from "./Icons";
import { Reveal } from "./Reveal";

/* ---------- 01 · Agent presets & live pipeline ---------- */

const agentPresets = [
  {
    key: "launch",
    chip: "发布片头",
    prompt: "做 15 秒产品发布片头，深色科技风，标题逐字弹入",
  },
  {
    key: "wrapped",
    chip: "年度回顾",
    prompt: "把我的 GitHub 提交与仓库数据生成 30 秒年度回顾",
  },
  {
    key: "report",
    chip: "数据周报",
    prompt: "每周一读取 CSV 指标，自动产出带图表的周报短视频",
  },
];

const agentSteps = [
  "读取项目依赖与 Remotion 版本",
  "编写 Composition 与 spring 关键帧",
  "在 Studio 预览并微调节奏",
  "渲染 MP4 到 out/ 目录",
];

function AgentWayVisual() {
  const reduced = useReducedMotion();
  const visualRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(visualRef, { once: true, threshold: 0.25 });
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState(() => (reduced ? agentSteps.length : 0));
  const preset = agentPresets[presetIdx];

  useEffect(() => {
    if (reduced) {
      setStep(agentSteps.length);
      return;
    }
    if (!inView || step >= agentSteps.length) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), 650);
    return () => window.clearTimeout(timer);
  }, [step, reduced, inView]);

  const selectPreset = (index: number) => {
    setPresetIdx(index);
    setStep(reduced ? agentSteps.length : 0);
  };

  return (
    <div ref={visualRef} className="way-visual way-agent">
      <div className="agent-chips" role="group" aria-label="切换提示词示例">
        {agentPresets.map((item, index) => (
          <button
            key={item.key}
            type="button"
            className={`agent-chip ${presetIdx === index ? "is-on" : ""}`}
            aria-pressed={presetIdx === index}
            onClick={() => selectPreset(index)}
          >
            {item.chip}
          </button>
        ))}
      </div>
      <p className="agent-prompt" aria-live="polite">
        {preset.prompt}
      </p>
      <ol className="agent-list">
        {agentSteps.map((label, index) => {
          const state = index < step ? "is-done" : index === step ? "is-live" : "is-wait";
          const statusText = index < step ? "完成" : index === step ? "执行中" : "等待";
          return (
            <li className={state} key={label}>
              <span className="agent-dot" aria-hidden="true" />
              <span className="agent-label">{label}</span>
              <span className="agent-status">{statusText}</span>
            </li>
          );
        })}
      </ol>
      <div className="agent-foot">
        <span className="agent-bar" aria-hidden="true">
          <i style={{ width: `${(step / agentSteps.length) * 100}%` }} />
        </span>
        <button
          type="button"
          className="agent-replay"
          onClick={() => setStep(reduced ? agentSteps.length : 0)}
        >
          重跑
        </button>
      </div>
    </div>
  );
}

/* ---------- 02 · Real Studio sliders ---------- */

function InteractiveWayVisual() {
  const [opacity, setOpacity] = useState(92);
  const [scale, setScale] = useState(108);
  const [rotate, setRotate] = useState(-8);

  return (
    <div className="way-visual way-interactive">
      <div className="props-head">
        <span className="props-schema">props 实时参数</span>
        <button
          type="button"
          className="props-reset"
          onClick={() => {
            setOpacity(92);
            setScale(108);
            setRotate(-8);
          }}
        >
          <ResetIcon size={13} />
          重置
        </button>
      </div>

      <div className="props-stage" aria-hidden="true">
        <div className="props-grid" />
        <div
          className="props-badge"
          style={{
            opacity: opacity / 100,
            transform: `scale(${scale / 100}) rotate(${rotate}deg)`,
          }}
        >
          <span className="props-badge-star">
            <SparklesIcon size={16} />
          </span>
          <span className="props-badge-text">Remotion</span>
        </div>
        <span className="props-stage-meta">1920×1080</span>
      </div>

      <div className="props-sliders">
        <label className="props-row">
          <span className="props-name">opacity</span>
          <input
            type="range"
            min={20}
            max={100}
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
          />
          <output>{(opacity / 100).toFixed(2)}</output>
        </label>
        <label className="props-row">
          <span className="props-name">scale</span>
          <input
            type="range"
            min={65}
            max={135}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
          />
          <output>{(scale / 100).toFixed(2)}</output>
        </label>
        <label className="props-row">
          <span className="props-name">rotate</span>
          <input
            type="range"
            min={-35}
            max={35}
            value={rotate}
            onChange={(e) => setRotate(Number(e.target.value))}
          />
          <output>{rotate}°</output>
        </label>
      </div>
    </div>
  );
}

/* ---------- 03 · API switcher + interactive math curve ---------- */

type ApiKey = "spring" | "interpolate" | "Sequence";

const apiDocs: Record<ApiKey, { code: string; note: string }> = {
  spring: {
    code: "const s = spring({ frame, fps: 30 });\n// damping: 10 带来真实的物理回弹",
    note: "纯物理模型，无固定时长上限，自动收敛到 1",
  },
  interpolate: {
    code: "const o = interpolate(frame, [0, 30], [0, 1], {\n  extrapolateRight: 'clamp',\n});",
    note: "把帧区间映射到数值区间，默认边界外截断",
  },
  Sequence: {
    code: "<Sequence from={45} durationInFrames={60}>\n  <Title />\n</Sequence>",
    note: "子组件内部 useCurrentFrame() 从 0 重新计数",
  },
};

function evalCurve(mode: "spring" | "interpolate", frame: number): number {
  if (mode === "spring") {
    return spring({ frame, fps: 30, damping: 10, stiffness: 100 });
  }
  return interpolate(frame, [10, 42], [0, 1]);
}

function CurvePlot({ mode }: { mode: ApiKey }) {
  const uid = useId().replace(/:/g, "");
  const [hoverT, setHoverT] = useState<number | null>(null);
  const w = 300;
  const h = 66;
  const maxFrame = 65;

  useEffect(() => {
    setHoverT(null);
  }, [mode]);

  if (mode === "Sequence") {
    return (
      <div className="seq-plot" aria-hidden="true">
        <div className="seq-row">
          <span>父级</span>
          <div className="seq-track">
            <i className="seq-parent" />
          </div>
        </div>
        <div className="seq-row">
          <span>子级</span>
          <div className="seq-track">
            <i className="seq-child" style={{ left: "30%", width: "40%" }} />
          </div>
        </div>
        <div className="seq-axis">
          <span>0f</span>
          <span>45f 起算</span>
          <span>150f</span>
        </div>
      </div>
    );
  }

  const pts: string[] = [];
  const n = 120;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const val = evalCurve(mode, t * maxFrame);
    const x = 8 + t * (w - 16);
    const y = h - 10 - val * (h - 26);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  const onPointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const t = clamp(
      (event.clientX - rect.left - (8 / w) * rect.width) / ((1 - 16 / w) * rect.width),
      0,
      1,
    );
    setHoverT(t);
  };

  const hoverFrame = hoverT !== null ? Math.round(hoverT * maxFrame) : null;
  const hoverVal = hoverFrame !== null ? evalCurve(mode, hoverFrame) : null;
  const hoverX = hoverT !== null ? 8 + hoverT * (w - 16) : 0;
  const hoverY = hoverVal !== null ? h - 10 - hoverVal * (h - 26) : 0;
  const accent = mode === "spring" ? "#ffd75e" : "#ff9163";

  return (
    <div className="curve-plot" aria-hidden="true">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHoverT(null)}
      >
        <defs>
          <linearGradient id={`curve-fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={accent} stopOpacity="0.34" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* baseline 0 and target 1 */}
        <line x1="8" y1={h - 10} x2={w - 8} y2={h - 10} stroke="rgba(244,241,234,0.18)" />
        <line
          x1="8"
          y1="16"
          x2={w - 8}
          y2="16"
          stroke="rgba(255,215,94,0.42)"
          strokeDasharray="4 4"
        />
        {mode === "interpolate" ? (
          <>
            <line
              x1="52"
              y1="6"
              x2="52"
              y2={h - 6}
              stroke="rgba(244,241,234,0.25)"
              strokeDasharray="2 3"
            />
            <line
              x1="192"
              y1="6"
              x2="192"
              y2={h - 6}
              stroke="rgba(244,241,234,0.25)"
              strokeDasharray="2 3"
            />
          </>
        ) : null}
        <path
          d={`${pts.join(" ")} L${w - 8} ${h - 10} L8 ${h - 10} Z`}
          fill={`url(#curve-fill-${uid})`}
        />
        <path
          d={pts.join(" ")}
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {hoverT !== null ? (
          <>
            <line
              x1={hoverX}
              y1="4"
              x2={hoverX}
              y2={h - 6}
              stroke="rgba(244,241,234,0.4)"
              strokeDasharray="2 2"
            />
            <circle
              cx={hoverX}
              cy={hoverY}
              r="3.6"
              fill={accent}
              stroke="#14131c"
              strokeWidth="1.5"
            />
          </>
        ) : null}
      </svg>
      <span className="curve-y">
        {hoverFrame !== null && hoverVal !== null
          ? `f ${String(hoverFrame).padStart(2, "0")} → ${hoverVal.toFixed(2)}`
          : "1.0"}
      </span>
    </div>
  );
}

function CodeWayVisual() {
  const [mode, setMode] = useState<ApiKey>("spring");
  const info = apiDocs[mode];
  const highlightedLines = useMemo(
    () => info.code.split("\n").map((line) => highlight(line) || "&#8203;"),
    [info.code],
  );

  return (
    <div className="way-visual way-code">
      <div className="api-tabs" role="group" aria-label="切换 Remotion API 示例">
        {(["spring", "interpolate", "Sequence"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className={`api-tab ${mode === key ? "is-on" : ""}`}
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <pre className="api-code" tabIndex={0}>
        {highlightedLines.map((html, i) => (
          <div key={`${mode}-${i}`} className="api-code-line">
            <span dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        ))}
      </pre>
      <CurvePlot mode={mode} />
      <p className="api-note">{info.note}</p>
    </div>
  );
}

export function Ways() {
  return (
    <section className="section ways" id="ways">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">
              <em>01</em>三种方式
            </span>
            <h2 className="section-title">同一个终点，三种走法</h2>
            <p className="section-lead">
              描述画面、拖动参数、编写组件——三条路径殊途同归，产出同一支可交付的视频。
            </p>
          </div>
        </Reveal>

        <div className="ways-grid">
          <Reveal>
            <article
              className="way-card"
              data-glow
              style={{ "--tint": "#ffd75e" } as CSSProperties}
            >
              <div className="way-top">
                <span className="way-icon">
                  <SparklesIcon size={20} />
                </span>
                <span className="way-no" aria-hidden="true">
                  01
                </span>
              </div>
              <h3 className="way-title">
                智能体
                <span>把想法交给 AI</span>
              </h3>
              <p className="way-body">
                在 ChatGPT、Claude 或 Grok
                里用自然语言描述画面，智能体读取项目、生成组件、跑预览并自己迭代细节。
              </p>
              <AgentWayVisual />
              <span className="way-tag">
                <LayersIcon size={13} />
                Agent Skills · Plugins
              </span>
            </article>
          </Reveal>

          <Reveal delay={60}>
            <article
              className="way-card"
              data-glow
              style={{ "--tint": "#a5b0ff" } as CSSProperties}
            >
              <div className="way-top">
                <span className="way-icon">
                  <SlidersIcon size={20} />
                </span>
                <span className="way-no" aria-hidden="true">
                  02
                </span>
              </div>
              <h3 className="way-title">
                交互式
                <span>像编辑器一样调整</span>
              </h3>
              <p className="way-body">
                在 Remotion Studio 里拖动时间线、实时改参数，所见即所得。拖动下面滑块，直接体验
                Props 实时驱动画面。
              </p>
              <InteractiveWayVisual />
              <span className="way-tag">
                <LayersIcon size={13} />
                Studio · Elements
              </span>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article
              className="way-card"
              data-glow
              style={{ "--tint": "#ff9163" } as CSSProperties}
            >
              <div className="way-top">
                <span className="way-icon">
                  <CodeIcon size={20} />
                </span>
                <span className="way-no" aria-hidden="true">
                  03
                </span>
              </div>
              <h3 className="way-title">
                编程式
                <span>每一帧都在你手里</span>
              </h3>
              <p className="way-body">
                组件、函数、数据驱动动画全部可用。视频就是代码，可以
                review、可以复用、可以接进任何流水线。
              </p>
              <CodeWayVisual />
              <span className="way-tag">
                <LayersIcon size={13} />
                React + TypeScript
              </span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
