import { CopyButton } from "./CopyButton";
import { ExternalIcon, GitHubIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function GetStarted() {
  return (
    <section className="section" id="start">
      <div className="container">
        <Reveal>
          <div className="cta">
            <div className="cta-glow" aria-hidden="true" />
            <span className="eyebrow">
              <span className="eyebrow-num">05</span>
              快速开始
            </span>
            <h2 className="cta-title">一行命令，开启创作</h2>
            <p className="cta-lead">
              确认已安装 Node.js，然后在终端里运行下面的命令。剩下的交给脚手架和你的第一个
              Composition。
            </p>

            <div className="cta-terminal">
              <div className="cta-terminal-bar" aria-hidden="true">
                <span className="dot dot-red" />
                <span className="dot dot-amber" />
                <span className="dot dot-green" />
                <span className="cta-terminal-name">zsh — remotion</span>
              </div>
              <div className="cta-command">
                <span className="hero-prompt" aria-hidden="true">
                  $
                </span>
                <code>npx create-video@latest</code>
                <CopyButton value="npx create-video@latest" />
              </div>
            </div>

            <div className="cta-links">
              <a href="https://www.remotion.dev/docs" target="_blank" rel="noreferrer">
                安装文档
                <ExternalIcon size={14} />
              </a>
              <a href="https://www.remotion.dev/api" target="_blank" rel="noreferrer">
                API 参考
                <ExternalIcon size={14} />
              </a>
              <a href="https://remotion.dev/discord" target="_blank" rel="noreferrer">
                Discord 社区
                <ExternalIcon size={14} />
              </a>
              <a href="https://github.com/remotion-dev/remotion" target="_blank" rel="noreferrer">
                <GitHubIcon size={14} />
                GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
