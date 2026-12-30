import { useRef, useState, type KeyboardEvent } from "react";
import { highlight } from "../lib/highlight";
import { CopyButton } from "./CopyButton";
import { ArrowRightIcon, ExternalIcon, PlayIcon } from "./Icons";
import { Reveal } from "./Reveal";

const snippets = {
  component: `// 一个 React 组件，就是一个视频场景
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const Title = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <AbsoluteFill style={{ justifyContent: 'center', background: '#08080a' }}>
      <h1 style={{ opacity, color: 'white', fontSize: 120 }}>
        Hello, Remotion!
      </h1>
    </AbsoluteFill>
  );
};`,
  agent: `// 把想法交给智能体，它负责写组件、跑预览、调细节
> 做一个 15 秒的产品发布视频，深色科技风
  标题逐字淡入，背景有缓慢流动的光晕
  最后 3 秒显示 remotion.dev

• 读取项目结构与 Remotion 版本
• 生成 Title.tsx 并注册 Composition
• 在 Studio 中预览，按节奏微调关键帧
• 渲染 mp4 并输出到 out/`,
} as const;

type TabKey = keyof typeof snippets;

const tabs: { key: TabKey; label: string; file: string }[] = [
  { key: "component", label: "组件", file: "Title.tsx" },
  { key: "agent", label: "智能体", file: "agent.session" },
];

export function Hero() {
  const [tab, setTab] = useState<TabKey>("component");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = tabs.find((item) => item.key === tab) ?? tabs[0];

  // Selection follows focus: arrows, Home and End both move focus and select.
  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((item) => item.key === tab);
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

  return (
    <section className="hero" id="top">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-word" aria-hidden="true">
        REMOTION
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <span className="pill-dot" aria-hidden="true" />
            已同步上游 v4.0.553
          </span>

          <p className="hero-kicker">Make videos programmatically.</p>

          <h1>
            <span className="hero-line">把想法，</span>
            <span className="hero-line">
              <span className="grad-text">写成视频。</span>
            </span>
          </h1>

          <p className="hero-lead">
            Remotion 让你用 React 组件制作视频：把想法交给智能体生成，像编辑器一样交互式调整，
            或者以代码掌控每一帧。ChatGPT、Claude、Grok 都能直接上手，CSS、Canvas、SVG、WebGL
            也全都能用。
          </p>

          <div className="hero-actions">
            <a href="#start" className="btn btn-primary">
              立即开始
              <ArrowRightIcon />
            </a>
            <a
              href="https://www.remotion.dev/docs"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              阅读文档
              <ExternalIcon size={14} />
            </a>
          </div>

          <div className="hero-command">
            <span className="hero-prompt" aria-hidden="true">
              $
            </span>
            <code>npx create-video@latest</code>
            <CopyButton value="npx create-video@latest" />
          </div>

          <dl className="hero-facts">
            <div>
              <dt>1,200+</dt>
              <dd>页官方文档</dd>
            </div>
            <div>
              <dt>82K</dt>
              <dd>GitHub Stars</dd>
            </div>
            <div>
              <dt>10M+</dt>
              <dd>每月安装量</dd>
            </div>
          </dl>
        </div>

        <Reveal className="hero-stage" delay={120}>
          <div className="stage-glow" aria-hidden="true" />
          <div className="stage-frame" aria-hidden="true" />
          <div className="stage-chip stage-chip-top" aria-hidden="true">
            SCENE 01 · 1920 × 1080
          </div>

          <div className="window">
            <div className="window-bar">
              <span className="dot dot-red" aria-hidden="true" />
              <span className="dot dot-amber" aria-hidden="true" />
              <span className="dot dot-green" aria-hidden="true" />
              <span className="window-path">remotion-studio / {active.file}</span>
              <div
                className="window-tabs"
                role="tablist"
                aria-label="代码示例"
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
                    id={`hero-tab-${item.key}`}
                    aria-selected={tab === item.key}
                    aria-controls={`hero-panel-${item.key}`}
                    tabIndex={tab === item.key ? 0 : -1}
                    className={`window-tab ${tab === item.key ? "is-active" : ""}`}
                    onClick={() => setTab(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {tabs.map((item) => {
              const lines = snippets[item.key].split("\n");

              return (
                <div
                  key={item.key}
                  id={`hero-panel-${item.key}`}
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${item.key}`}
                  hidden={tab !== item.key}
                >
                  <pre className={`code ${item.key === "agent" ? "is-prose" : ""}`} tabIndex={0}>
                    {lines.map((line, index) => (
                      <div className="code-line" key={`${item.key}-${index}`}>
                        <span className="code-no" aria-hidden="true">
                          {index + 1}
                        </span>
                        <span
                          className="code-text"
                          dangerouslySetInnerHTML={{
                            __html: line.length > 0 ? highlight(line) : "&#8203;",
                          }}
                        />
                      </div>
                    ))}
                  </pre>
                </div>
              );
            })}

            <div className="timeline" aria-hidden="true">
              <span className="timeline-play">
                <PlayIcon size={10} />
              </span>
              <span className="timeline-track">
                <span className="timeline-progress" />
                <span className="timeline-head" />
              </span>
              <span className="timeline-time">00:12 / 00:30</span>
            </div>

            <div className="window-foot">
              <span>{active.file}</span>
              <div className="window-actions">
                <span className="window-meta">Remotion Studio 实时预览</span>
                <CopyButton value={snippets[tab]} />
              </div>
            </div>
          </div>

          <div className="stage-chip stage-chip-bottom" aria-hidden="true">
            60 FPS · LIVE
          </div>
        </Reveal>
      </div>
    </section>
  );
}
