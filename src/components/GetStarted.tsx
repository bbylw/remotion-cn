import { useRef, useState, type KeyboardEvent } from "react";
import { CopyButton } from "./CopyButton";
import { GitHubIcon } from "./Icons";
import { Reveal } from "./Reveal";

const packageManagers = [
  { key: "npm", label: "npm", command: "npx create-video@latest" },
  { key: "pnpm", label: "pnpm", command: "pnpm dlx create-video@latest" },
  { key: "bun", label: "bun", command: "bunx create-video@latest" },
] as const;

function QuickStartArt() {
  const waveform =
    "M84 350v6M91 345v12M98 348v7M105 342v15M112 346v9M119 340v16M126 347v8M133 343v13M140 350v6M147 344v12M154 347v9M161 341v15M168 346v10M175 350v7M182 343v14M189 347v9M196 341v15M203 346v10M210 351v6M217 344v12M224 348v8M231 342v14M238 347v10M245 351v6M252 344v13M259 348v9M266 342v15M273 346v10M280 351v7M287 344v14M294 349v9M301 345v11M308 350v7M315 343v14M322 348v10M329 352v5";

  return (
    <div className="cta-art" aria-hidden="true">
      <svg viewBox="0 0 560 460" fill="none">
        <defs>
          <linearGradient
            id="qs-panel"
            x1="0"
            y1="0"
            x2="0"
            y2="460"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#181824" />
            <stop offset="1" stopColor="#0b0b12" />
          </linearGradient>
          <linearGradient id="qs-blue" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#b9c7ff" />
            <stop offset="1" stopColor="#7f74ff" />
          </linearGradient>
          <linearGradient id="qs-lilac" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#c3a6ff" />
            <stop offset="1" stopColor="#8b9dff" />
          </linearGradient>
          <linearGradient id="qs-warm" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffc19e" />
            <stop offset="1" stopColor="#ff7a59" />
          </linearGradient>
          <radialGradient id="qs-glow-blue">
            <stop stopColor="#7f95ff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#7f95ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="qs-glow-warm">
            <stop stopColor="#ff9568" stopOpacity="0.42" />
            <stop offset="1" stopColor="#ff9568" stopOpacity="0" />
          </radialGradient>
          <pattern id="qs-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" stroke="#ffffff" strokeOpacity="0.06" />
          </pattern>
          <clipPath id="qs-frame-clip">
            <rect x="42" y="80" width="300" height="122" rx="10" />
          </clipPath>
        </defs>

        <circle cx="108" cy="72" r="170" fill="url(#qs-glow-blue)" />
        <circle cx="486" cy="152" r="150" fill="url(#qs-glow-warm)" />

        <circle cx="436" cy="128" r="116" stroke="rgba(255,255,255,0.07)" strokeDasharray="5 9" />
        <circle cx="436" cy="12" r="2.5" fill="#c3a6ff" opacity="0.8" />

        {/* studio canvas */}
        <rect
          x="26"
          y="30"
          width="332"
          height="210"
          rx="16"
          fill="url(#qs-panel)"
          stroke="rgba(255,255,255,0.12)"
        />
        <circle cx="46" cy="48" r="3.2" fill="#ff5f57" />
        <circle cx="58" cy="48" r="3.2" fill="#febc2e" />
        <circle cx="70" cy="48" r="3.2" fill="#28c840" />
        <text x="86" y="53" fill="#a8adc4" fontFamily="JetBrains Mono, monospace" fontSize="11">
          Title.tsx
        </text>
        <text
          x="340"
          y="53"
          fill="#a8adc4"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          textAnchor="end"
        >
          150f
        </text>
        <line x1="26" y1="66" x2="358" y2="66" stroke="rgba(255,255,255,0.08)" />

        <g clipPath="url(#qs-frame-clip)">
          <rect x="42" y="80" width="300" height="122" fill="#0f0f18" />
          <rect x="42" y="80" width="300" height="122" fill="url(#qs-grid)" opacity="0.6" />
          <circle cx="244" cy="120" r="72" fill="url(#qs-glow-blue)" opacity="0.7" />
          <circle cx="118" cy="190" r="66" fill="url(#qs-glow-warm)" opacity="0.32" />
          <path
            d="M42 152C82 122 112 180 152 150S222 122 262 152 322 182 342 150"
            stroke="rgba(255,255,255,0.08)"
          />
          <text x="54" y="100" fill="#a8adc4" fontFamily="JetBrains Mono, monospace" fontSize="10">
            1920 × 1080
          </text>
          <circle cx="290" cy="96" r="2.5" fill="#ff7a59" />
          <text
            x="330"
            y="100"
            fill="#a8adc4"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            textAnchor="end"
          >
            30FPS
          </text>
          <text
            x="192"
            y="130"
            fill="#f2f2f7"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="-0.6"
            textAnchor="middle"
          >
            Hello,
          </text>
          <text
            x="192"
            y="157"
            fill="url(#qs-blue)"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="-0.6"
            textAnchor="middle"
          >
            Remotion.
          </text>
          <line x1="54" y1="188" x2="330" y2="188" stroke="rgba(255,255,255,0.12)" />
          <line
            x1="54"
            y1="188"
            x2="206"
            y2="188"
            stroke="url(#qs-blue)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="206" cy="188" r="3" fill="#ffffff" />
        </g>
        <rect x="42" y="80" width="300" height="122" rx="10" stroke="rgba(255,255,255,0.1)" />

        <text x="42" y="230" fill="#a8adc4" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
          Composition · Title
        </text>

        {/* timeline */}
        <rect
          x="26"
          y="258"
          width="332"
          height="156"
          rx="16"
          fill="url(#qs-panel)"
          stroke="rgba(255,255,255,0.12)"
        />
        <text
          x="42"
          y="282"
          fill="#c9cde0"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11.5"
          fontWeight="500"
        >
          Timeline
        </text>
        <text
          x="342"
          y="282"
          fill="#a8adc4"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          textAnchor="end"
        >
          00:02:12
        </text>
        <line x1="26" y1="294" x2="358" y2="294" stroke="rgba(255,255,255,0.06)" />

        <text x="42" y="318" fill="#a8adc4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          V1
        </text>
        <text x="42" y="340" fill="#a8adc4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          V2
        </text>
        <text x="42" y="364" fill="#a8adc4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          A1
        </text>

        <rect x="76" y="305" width="112" height="17" rx="5" fill="url(#qs-blue)" opacity="0.9" />
        <rect x="194" y="305" width="60" height="17" rx="5" fill="url(#qs-lilac)" opacity="0.6" />
        <rect x="260" y="305" width="70" height="17" rx="5" fill="rgba(255,255,255,0.16)" />
        <rect x="76" y="327" width="62" height="15" rx="4" fill="url(#qs-warm)" opacity="0.7" />
        <rect x="144" y="327" width="96" height="15" rx="4" fill="rgba(255,255,255,0.13)" />

        <g transform="translate(-6, -2)">
          <path
            d={waveform}
            stroke="#8b9dff"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        <line x1="76" y1="374" x2="330" y2="374" stroke="rgba(255,255,255,0.08)" />
        <line x1="76" y1="374" x2="76" y2="379" stroke="rgba(255,255,255,0.22)" />
        <line x1="163" y1="374" x2="163" y2="379" stroke="rgba(255,255,255,0.22)" />
        <line x1="250" y1="374" x2="250" y2="379" stroke="rgba(255,255,255,0.22)" />
        <text
          x="76"
          y="395"
          fill="#a8adc4"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          0s
        </text>
        <text
          x="163"
          y="395"
          fill="#a8adc4"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          1.5s
        </text>
        <text
          x="250"
          y="395"
          fill="#a8adc4"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          3s
        </text>

        <g className="art-playhead">
          <line x1="238" y1="296" x2="238" y2="372" stroke="#ff5a2b" strokeWidth="1.8" />
          <rect x="232" y="290" width="12" height="9" rx="2" fill="#ff5a2b" />
        </g>

        {/* film strip */}
        <g className="art-float-slow">
          <rect
            x="392"
            y="30"
            width="86"
            height="196"
            rx="12"
            fill="#0f0f17"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect x="399" y="42" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="64" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="86" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="108" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="130" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="152" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="174" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="399" y="196" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="42" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="64" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="86" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="108" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="130" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="152" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="174" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="467" y="196" width="4" height="10" rx="2" fill="rgba(255,255,255,0.12)" />

          <rect x="411" y="46" width="48" height="36" rx="4" fill="url(#qs-blue)" opacity="0.85" />
          <path d="M431 56.5 444 64 431 71.5z" fill="#0d0d14" opacity="0.75" />
          <rect
            x="411"
            y="90"
            width="48"
            height="36"
            rx="4"
            fill="rgba(255,255,255,0.07)"
            stroke="rgba(255,255,255,0.08)"
          />
          <rect x="411" y="134" width="48" height="36" rx="4" fill="url(#qs-warm)" opacity="0.55" />
          <rect
            x="411"
            y="178"
            width="48"
            height="36"
            rx="4"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.08)"
          />
        </g>

        <path
          className="art-dash"
          d="M358 128C372 128 378 118 392 118"
          stroke="rgba(255,255,255,0.24)"
          strokeDasharray="4 6"
        />

        {/* floating status chips */}
        <g className="art-float">
          <rect
            x="384"
            y="250"
            width="152"
            height="32"
            rx="10"
            fill="#12121c"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle cx="400" cy="266" r="3.5" fill="#4ade9d" />
          <text x="411" y="270" fill="#e3e6f5" fontFamily="JetBrains Mono, monospace" fontSize="11">
            30 fps · 1080p
          </text>
        </g>

        <g className="art-float-slow">
          <rect
            x="384"
            y="292"
            width="166"
            height="46"
            rx="10"
            fill="#12121c"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="398"
            y="311"
            fill="#e3e6f5"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
          >
            render(&lt;Title /&gt;)
          </text>
          <text
            x="398"
            y="328"
            fill="#a8adc4"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
          >
            out/video.mp4
          </text>
        </g>

        <g className="art-float">
          <rect
            x="384"
            y="348"
            width="150"
            height="48"
            rx="10"
            fill="#12121c"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="398"
            y="367"
            fill="#cfd3e6"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
          >
            Rendering · 72%
          </text>
          <rect x="398" y="376" width="122" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />
          <rect x="398" y="376" width="88" height="5" rx="2.5" fill="url(#qs-warm)" />
        </g>

        <path
          className="art-spark"
          d="M0 -7 1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z"
          fill="#c3a6ff"
          transform="translate(374 18)"
        />
        <path
          className="art-spark"
          d="M0 -7 1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z"
          fill="#ffb08a"
          transform="translate(536 246) scale(0.7)"
        />
        <path
          className="art-spark"
          d="M0 -7 1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z"
          fill="#a9c0ff"
          transform="translate(14 244) scale(0.6)"
        />
      </svg>
    </div>
  );
}

export function GetStarted() {
  const [pm, setPm] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onPmKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = pm;
    switch (event.key) {
      case "ArrowRight":
        next = (pm + 1) % packageManagers.length;
        break;
      case "ArrowLeft":
        next = (pm - 1 + packageManagers.length) % packageManagers.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = packageManagers.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setPm(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section start-section" id="start">
      <div className="container">
        <Reveal>
          <div className="cta">
            <div className="cta-glow" aria-hidden="true" />
            <div className="cta-inner">
              <div className="cta-copy">
                <span className="eyebrow">
                  <em>05</em>快速开始
                </span>
                <h2 className="cta-title">一行命令，开启创作</h2>
                <p className="cta-lead">
                  确认已安装 Node.js（建议
                  20+），选择你常用的包管理器，在终端运行下面的命令即可创建第一个 Composition。
                </p>

                <div className="cta-terminal">
                  <div className="cta-terminal-bar">
                    <div
                      className="pm-tabs"
                      role="tablist"
                      aria-label="选择包管理器"
                      onKeyDown={onPmKeyDown}
                    >
                      {packageManagers.map((item, index) => (
                        <button
                          key={item.key}
                          ref={(node) => {
                            tabRefs.current[index] = node;
                          }}
                          type="button"
                          role="tab"
                          id={`pm-tab-${item.key}`}
                          aria-selected={pm === index}
                          aria-controls={`pm-panel-${item.key}`}
                          tabIndex={pm === index ? 0 : -1}
                          className={`pm-tab ${pm === index ? "is-active" : ""}`}
                          onClick={() => setPm(index)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <span className="cta-terminal-meta">create-video</span>
                  </div>
                  {packageManagers.map((item, index) => (
                    <div
                      key={item.key}
                      id={`pm-panel-${item.key}`}
                      role="tabpanel"
                      aria-labelledby={`pm-tab-${item.key}`}
                      hidden={pm !== index}
                    >
                      <div className="cta-command">
                        <span className="hero-prompt" aria-hidden="true">
                          $
                        </span>
                        <code>{item.command}</code>
                        <CopyButton value={item.command} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cta-links">
                  <a href="https://www.remotion.dev/docs" target="_blank" rel="noreferrer">
                    安装文档
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://www.remotion.dev/api" target="_blank" rel="noreferrer">
                    API 参考
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://www.remotion.dev/docs/studio" target="_blank" rel="noreferrer">
                    Studio 文档
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://remotion.media" target="_blank" rel="noreferrer">
                    素材库 remotion.media
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://remotion.dev/discord" target="_blank" rel="noreferrer">
                    Discord 社区
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a
                    href="https://github.com/remotion-dev/remotion"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubIcon size={14} />
                    GitHub
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                </div>
              </div>

              <QuickStartArt />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
