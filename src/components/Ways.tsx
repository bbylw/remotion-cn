import type { ComponentType } from "react";
import { CodeIcon, LayersIcon, SlidersIcon, SparklesIcon } from "./Icons";
import { Reveal } from "./Reveal";

type Way = {
  no: string;
  title: string;
  subtitle: string;
  body: string;
  tag: string;
  Icon: ComponentType<{ size?: number }>;
};

const ways: Way[] = [
  {
    no: "01",
    title: "智能体",
    subtitle: "把想法交给 AI",
    body: "用自然语言描述画面，智能体读取项目、生成 Remotion 组件、跑预览并自己迭代，直到节奏和细节都对。",
    tag: "Agent Skills",
    Icon: SparklesIcon,
  },
  {
    no: "02",
    title: "交互式",
    subtitle: "像编辑器一样调整",
    body: "在 Remotion Studio 里拖拽时间线、实时改参数，所见即所得。不是渲染黑盒，改完立刻看到下一帧。",
    tag: "Remotion Studio",
    Icon: SlidersIcon,
  },
  {
    no: "03",
    title: "编程式",
    subtitle: "每一帧都在你手里",
    body: "组件、函数、数据驱动动画全部可用。视频就是代码，可以 review、可以复用、可以接进任何流水线。",
    tag: "React + TypeScript",
    Icon: CodeIcon,
  },
];

export function Ways() {
  return (
    <section className="section" id="ways">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">三种方式</span>
            <h2 className="section-title">同一个终点，三种走法</h2>
            <p className="section-lead">
              上游把定位改成了这三件事——智能体、交互式、编程式。选哪条都通向同一条视频。
            </p>
          </div>
        </Reveal>

        <div className="ways-grid">
          {ways.map((way, index) => {
            const WayIcon = way.Icon;
            return (
              <Reveal key={way.no} delay={index * 90}>
                <article className="way-card">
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
