import type { ComponentType, CSSProperties, ReactNode } from "react";
import { CodeIcon, LayersIcon, SlidersIcon, SparklesIcon } from "./Icons";
import { Reveal } from "./Reveal";

type Way = {
  no: string;
  title: string;
  subtitle: string;
  body: string;
  tag: string;
  tint: string;
  Icon: ComponentType<{ size?: number }>;
  visual: ReactNode;
};

const ways: Way[] = [
  {
    no: "01",
    title: "智能体",
    subtitle: "把想法交给 AI",
    tag: "Agent Skills · Agent Plugins",
    tint: "#ffd75e",
    Icon: SparklesIcon,
    body: "在 ChatGPT、Claude 或 Grok 里用自然语言描述画面，智能体读取项目、生成 Remotion 组件、跑预览并自己迭代，直到节奏和细节都对。",
    visual: (
      <div className="way-visual" aria-hidden="true">
        <p className="mock-prompt">
          <span>&gt;</span>做一个 15 秒产品发布视频
        </p>
        <div className="mock-steps">
          <span className="is-done">生成 Title.tsx</span>
          <span className="is-done">注册 Composition</span>
          <span className="is-live">微调关键帧…</span>
        </div>
      </div>
    ),
  },
  {
    no: "02",
    title: "交互式",
    subtitle: "像编辑器一样调整",
    tag: "Remotion Studio · Elements",
    tint: "#a5b0ff",
    Icon: SlidersIcon,
    body: "在 Remotion Studio 里拖拽时间线、实时改参数，所见即所得。不是渲染黑盒，改完立刻看到下一帧。",
    visual: (
      <div className="way-visual" aria-hidden="true">
        <div className="mock-sliders">
          <span className="mock-slider">
            <span>opacity</span>
            <span className="mock-track">
              <i style={{ width: "64%" }} />
              <b style={{ left: "64%" }} />
            </span>
            <em>0.64</em>
          </span>
          <span className="mock-slider">
            <span>scale</span>
            <span className="mock-track">
              <i style={{ width: "82%" }} />
              <b style={{ left: "82%" }} />
            </span>
            <em>1.24</em>
          </span>
          <span className="mock-slider">
            <span>rotate</span>
            <span className="mock-track">
              <i style={{ width: "38%" }} />
              <b style={{ left: "38%" }} />
            </span>
            <em>12°</em>
          </span>
        </div>
      </div>
    ),
  },
  {
    no: "03",
    title: "编程式",
    subtitle: "每一帧都在你手里",
    tag: "React + TypeScript",
    tint: "#ff9163",
    Icon: CodeIcon,
    body: "组件、函数、数据驱动动画全部可用。视频就是代码，可以 review、可以复用、可以接进任何流水线。",
    visual: (
      <div className="way-visual" aria-hidden="true">
        <div className="mock-code">
          <span>
            <i className="tok-keyword">const</i> frame = useCurrentFrame();
          </span>
          <span>
            <i className="tok-keyword">const</i> opacity = interpolate(
          </span>
          <span>{"  "}frame, [0, 30], [0, 1]</span>
          <span>);</span>
        </div>
      </div>
    ),
  },
];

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
              上游把定位归纳成这三件事——智能体、交互式、编程式。选哪条都通向同一条视频。
            </p>
          </div>
        </Reveal>

        <div className="ways-grid">
          {ways.map((way, index) => {
            const WayIcon = way.Icon;
            return (
              <Reveal key={way.no} delay={index * 90}>
                <article
                  className="way-card"
                  data-glow
                  style={{ "--tint": way.tint } as CSSProperties}
                >
                  <div className="way-top">
                    <span className="way-icon">
                      <WayIcon size={20} />
                    </span>
                    <span className="way-no">{way.no}</span>
                  </div>
                  <h3 className="way-title">
                    {way.title}
                    <span>{way.subtitle}</span>
                  </h3>
                  <p className="way-body">{way.body}</p>
                  {way.visual}
                  <span className="way-tag">
                    <LayersIcon size={13} />
                    {way.tag}
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
