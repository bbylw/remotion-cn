import { CopyButton } from "./CopyButton";
import { StudioPreview } from "./StudioPreview";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <a
            href="https://github.com/remotion-dev/remotion/releases"
            target="_blank"
            rel="noreferrer"
            className="hero-release"
          >
            <span className="hero-release-ver">v4.0.553</span>
            <span className="hero-release-divider" aria-hidden="true" />
            <span>当前稳定版</span>
            <span className="sr-only">（新标签页打开）</span>
          </a>

          <p className="hero-kicker">Make videos programmatically.</p>

          <h1>
            <span className="hero-line">把想法，</span>
            <span className="hero-line hero-line-serif">
              <span className="grad-text">写成视频。</span>
            </span>
          </h1>

          <p className="hero-lead">
            Remotion 让你用 React 组件制作视频：交给智能体生成、在 Studio
            里像编辑器一样实时调整，或以代码精确计算每一帧。ChatGPT、Claude、Grok
            都能直接上手，CSS、Canvas、SVG、WebGL 全部可用。
          </p>

          <div className="hero-actions">
            <a href="#start" className="btn btn-primary">
              立即开始
            </a>
            <a
              href="https://www.remotion.dev/docs"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              阅读文档
              <span className="sr-only">（新标签页打开）</span>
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
              <dt>82.5K</dt>
              <dd>GitHub Stars</dd>
            </div>
            <div>
              <dt>18.9M</dt>
              <dd>npm 月下载量</dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage">
          <StudioPreview />
        </div>
      </div>
    </section>
  );
}
