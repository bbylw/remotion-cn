import { GridIcon, MonitorIcon, PlayIcon, ServerIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Automation() {
  return (
    <section className="section section-alt" id="automation">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow eyebrow-warm">视频自动化</span>
            <h2 className="section-title">让视频生产自动运转</h2>
            <p className="section-lead">
              一条视频可以手工做，一万条只能靠系统。把参数、模板和渲染管线搭好，Remotion
              能嵌进你已有的整个工作流。
            </p>
          </div>
        </Reveal>

        <div className="bento">
          <Reveal className="bento-reveal bento-wide">
            <article className="bento-card is-featured">
              <span className="bento-icon">
                <GridIcon size={22} />
              </span>
              <h3 className="bento-title">设计系统</h3>
              <p className="bento-body">
                把品牌色、字体、转场和动画封装成组件库，数据通过参数传进来。团队里任何人拼装几个组件，就能批量产出风格统一的视频。
              </p>

              <div className="bento-visual ds" aria-hidden="true">
                <div className="ds-swatches">
                  <span style={{ background: "#a9c0ff" }} />
                  <span style={{ background: "#c3a6ff" }} />
                  <span style={{ background: "#ff9568" }} />
                  <span style={{ background: "#4ade9d" }} />
                  <span style={{ background: "#14141d" }} />
                </div>
                <div className="ds-type">
                  <strong>Aa</strong>
                  <small>Space Grotesk · Noto Sans SC</small>
                </div>
                <div className="ds-components">
                  <span>Title</span>
                  <span>LowerThird</span>
                  <span>Transition</span>
                  <span>Background</span>
                </div>
              </div>

              <span className="bento-tag">参数化 · 动效组件库 · 品牌一致性</span>
            </article>
          </Reveal>

          <Reveal className="bento-reveal" delay={90}>
            <article className="bento-card">
              <span className="bento-icon bento-icon-warm">
                <ServerIcon size={22} />
              </span>
              <h3 className="bento-title">批量渲染</h3>
              <p className="bento-body">
                在自有基础设施上渲染百万级视频，或用 Lambda、Vercel
                按需扩展。数据一变，视频跟着重出。
              </p>

              <div className="bento-visual queue" aria-hidden="true">
                <div className="queue-row is-done">
                  <span>#2839</span>
                  <span className="queue-bar">
                    <i style={{ width: "100%" }} />
                  </span>
                  <b>完成</b>
                </div>
                <div className="queue-row is-done">
                  <span>#2840</span>
                  <span className="queue-bar">
                    <i style={{ width: "100%" }} />
                  </span>
                  <b>完成</b>
                </div>
                <div className="queue-row">
                  <span>#2841</span>
                  <span className="queue-bar">
                    <i style={{ width: "72%" }} />
                  </span>
                  <b>72%</b>
                </div>
              </div>

              <span className="bento-tag">Node.js · Lambda · Vercel</span>
            </article>
          </Reveal>

          <Reveal className="bento-reveal" delay={180}>
            <article className="bento-card">
              <span className="bento-icon bento-icon-mint">
                <MonitorIcon size={22} />
              </span>
              <h3 className="bento-title">应用程序</h3>
              <p className="bento-body">
                用 Player 把视频嵌进网页，用 Editor Starter 搭出完整的时间线编辑器，SDK
                也在路上。从一个小工具到复杂的视频编辑器，都是同一套 API。
              </p>

              <div className="bento-visual player" aria-hidden="true">
                <div className="player-screen">
                  <span>
                    <PlayIcon size={12} />
                  </span>
                </div>
                <div className="player-controls">
                  <span className="player-bar">
                    <i />
                  </span>
                  <small>00:12</small>
                </div>
              </div>

              <span className="bento-tag">Player · Editor Starter · SDK</span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
