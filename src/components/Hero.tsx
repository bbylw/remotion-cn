import { useState } from "react";
import { highlight } from "../lib/highlight";
import { CopyButton } from "./CopyButton";
import { ArrowRightIcon } from "./Icons";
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
  const active = tabs.find((item) => item.key === tab) ?? tabs[0];
  const lines = snippets[tab].split("\n");

  return (
    <section className="hero" id="top">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <span className="pill-dot" aria-hidden="true" />
            中文文档 · 已同步上游 README
          </span>

          <h1>
            把想法，
            <br />
            <span className="grad-text">写成视频。</span>
          </h1>

          <p className="hero-lead">
            Remotion 让你用 React 组件制作视频：把想法交给智能体生成，像编辑器一样交互式调整，
            或者以代码掌控每一帧。CSS、Canvas、SVG、WebGL，你熟悉的都能用。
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
              <dt>React 19</dt>
              <dd>组件即画面</dd>
            </div>
            <div>
              <dt>4 种</dt>
              <dd>渲染方式</dd>
            </div>
          </dl>
        </div>

        <Reveal className="hero-stage" delay={120}>
          <div className="window">
            <div className="window-bar">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
              <div className="window-tabs" role="tablist" aria-label="代码示例">
                {tabs.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.key}
                    className={`window-tab ${tab === item.key ? "is-active" : ""}`}
                    onClick={() => setTab(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <pre
              className={`code ${tab === "agent" ? "is-prose" : ""}`}
              aria-label={`${active.label}示例`}
            >
              {lines.map((line, index) => (
                <div className="code-line" key={`${tab}-${index}`}>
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
            <div className="window-foot">
              <span>{active.file}</span>
              <div className="window-actions">
                <span className="window-meta">Remotion Studio 实时预览</span>
                <CopyButton value={snippets[tab]} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
