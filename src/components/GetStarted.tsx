import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CopyButton } from "./CopyButton";
import { GitHubIcon } from "./Icons";
import { Reveal } from "./Reveal";

const packageManagers = [
  { key: "npm", label: "npm", command: "npx create-video@latest" },
  { key: "pnpm", label: "pnpm", command: "pnpm dlx create-video@latest" },
  { key: "bun", label: "bun", command: "bunx create-video@latest" },
] as const;

function QuickStartArt({ pmLabel }: { pmLabel: string }) {
  const uid = useId().replace(/:/g, "");
  const ids = {
    panel: `qs-panel-${uid}`,
    amber: `qs-amber-${uid}`,
    blue: `qs-blue-${uid}`,
    warm: `qs-warm-${uid}`,
    glowBlue: `qs-glow-blue-${uid}`,
    glowWarm: `qs-glow-warm-${uid}`,
    grid: `qs-grid-${uid}`,
    frameClip: `qs-frame-clip-${uid}`,
  };

  const waveform =
    "M84 350v6M91 345v12M98 348v7M105 342v15M112 346v9M119 340v16M126 347v8M133 343v13M140 350v6M147 344v12M154 347v9M161 341v15M168 346v10M175 350v7M182 343v14M189 347v9M196 341v15M203 346v10M210 351v6M217 344v12M224 348v8M231 342v14M238 347v10M245 351v6M252 344v13M259 348v9M266 342v15M273 346v10M280 351v7M287 344v14M294 349v9M301 345v11M308 350v7M315 343v14M322 348v10M329 352v5";

  return (
    <div className="cta-art" aria-hidden="true">
      <svg viewBox="0 0 560 460" fill="none">
        <defs>
          <linearGradient
            id={ids.panel}
            x1="0"
            y1="0"
            x2="0"
            y2="460"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#181722" />
            <stop offset="1" stopColor="#0c0b12" />
          </linearGradient>
          <linearGradient id={ids.amber} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffd75e" />
            <stop offset="1" stopColor="#ff9163" />
          </linearGradient>
          <linearGradient id={ids.blue} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#a5b0ff" />
            <stop offset="1" stopColor="#8af0b0" />
          </linearGradient>
          <linearGradient id={ids.warm} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ff9163" />
            <stop offset="1" stopColor="#ff5a2b" />
          </linearGradient>
          <radialGradient id={ids.glowBlue}>
            <stop stopColor="#a5b0ff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#a5b0ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={ids.glowWarm}>
            <stop stopColor="#ff9163" stopOpacity="0.42" />
            <stop offset="1" stopColor="#ff9163" stopOpacity="0" />
          </radialGradient>
          <pattern id={ids.grid} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" stroke="#f5f2ea" strokeOpacity="0.06" />
          </pattern>
          <clipPath id={ids.frameClip}>
            <rect x="42" y="80" width="300" height="122" rx="10" />
          </clipPath>
        </defs>

        <circle cx="108" cy="72" r="170" fill={`url(#${ids.glowBlue})`} />
        <circle cx="486" cy="152" r="150" fill={`url(#${ids.glowWarm})`} />

        <circle cx="436" cy="128" r="116" stroke="rgba(245,242,234,0.1)" strokeDasharray="5 9" />
        <circle cx="436" cy="12" r="2.5" fill="#ffd75e" opacity="0.85" />

        {/* studio canvas */}
        <rect
          x="26"
          y="30"
          width="332"
          height="210"
          rx="16"
          fill={`url(#${ids.panel})`}
          stroke="rgba(245,242,234,0.14)"
        />
        <circle cx="46" cy="48" r="3.2" fill="#ff6b4a" />
        <circle cx="58" cy="48" r="3.2" fill="#ffd75e" />
        <circle cx="70" cy="48" r="3.2" fill="#8af0b0" />
        <text x="86" y="53" fill="#c4beb2" fontFamily="JetBrains Mono, monospace" fontSize="11">
          Title.tsx
        </text>
        <text
          x="340"
          y="53"
          fill="#c4beb2"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          textAnchor="end"
        >
          150f
        </text>
        <line x1="26" y1="66" x2="358" y2="66" stroke="rgba(245,242,234,0.08)" />

        <g clipPath={`url(#${ids.frameClip})`}>
          <rect x="42" y="80" width="300" height="122" fill="#0d0c13" />
          <rect x="42" y="80" width="300" height="122" fill={`url(#${ids.grid})`} opacity="0.6" />
          <circle cx="244" cy="120" r="72" fill={`url(#${ids.glowBlue})`} opacity="0.55" />
          <circle cx="118" cy="190" r="66" fill={`url(#${ids.glowWarm})`} opacity="0.34" />
          <path
            d="M42 152C82 122 112 180 152 150S222 122 262 152 322 182 342 150"
            stroke="rgba(245,242,234,0.1)"
          />
          <text x="54" y="100" fill="#c4beb2" fontFamily="JetBrains Mono, monospace" fontSize="10">
            1920 × 1080
          </text>
          <circle cx="290" cy="96" r="2.5" fill="#ff5a2b" />
          <text
            x="330"
            y="100"
            fill="#c4beb2"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            textAnchor="end"
          >
            30FPS
          </text>
          <text
            x="192"
            y="130"
            fill="#f5f2ea"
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
            fill={`url(#${ids.amber})`}
            fontFamily="Space Grotesk, sans-serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="-0.6"
            textAnchor="middle"
          >
            Remotion.
          </text>
          <line x1="54" y1="188" x2="330" y2="188" stroke="rgba(245,242,234,0.14)" />
          <line
            x1="54"
            y1="188"
            x2="206"
            y2="188"
            stroke={`url(#${ids.amber})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="206" cy="188" r="3" fill="#ffd75e" />
        </g>
        <rect x="42" y="80" width="300" height="122" rx="10" stroke="rgba(245,242,234,0.12)" />

        <text x="42" y="230" fill="#c4beb2" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
          Composition · Title
        </text>

        {/* timeline */}
        <rect
          x="26"
          y="258"
          width="332"
          height="156"
          rx="16"
          fill={`url(#${ids.panel})`}
          stroke="rgba(245,242,234,0.14)"
        />
        <text
          x="42"
          y="282"
          fill="#ece7dc"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11.5"
          fontWeight="500"
        >
          Timeline
        </text>
        <text
          x="342"
          y="282"
          fill="#c4beb2"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          textAnchor="end"
        >
          00:02:12
        </text>
        <line x1="26" y1="294" x2="358" y2="294" stroke="rgba(245,242,234,0.08)" />

        <text x="42" y="318" fill="#c4beb2" fontSize="11" fontFamily="JetBrains Mono, monospace">
          V1
        </text>
        <text x="42" y="340" fill="#c4beb2" fontSize="11" fontFamily="JetBrains Mono, monospace">
          V2
        </text>
        <text x="42" y="364" fill="#c4beb2" fontSize="11" fontFamily="JetBrains Mono, monospace">
          A1
        </text>

        <rect
          x="76"
          y="305"
          width="112"
          height="17"
          rx="5"
          fill={`url(#${ids.amber})`}
          opacity="0.92"
        />
        <rect
          x="194"
          y="305"
          width="60"
          height="17"
          rx="5"
          fill={`url(#${ids.blue})`}
          opacity="0.72"
        />
        <rect x="260" y="305" width="70" height="17" rx="5" fill="rgba(245,242,234,0.18)" />
        <rect
          x="76"
          y="327"
          width="62"
          height="15"
          rx="4"
          fill={`url(#${ids.warm})`}
          opacity="0.78"
        />
        <rect x="144" y="327" width="96" height="15" rx="4" fill="rgba(245,242,234,0.14)" />

        <g transform="translate(-6, -2)">
          <path
            d={waveform}
            stroke="#8af0b0"
            strokeOpacity="0.68"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        <line x1="76" y1="374" x2="330" y2="374" stroke="rgba(245,242,234,0.1)" />
        <line x1="76" y1="374" x2="76" y2="379" stroke="rgba(245,242,234,0.26)" />
        <line x1="163" y1="374" x2="163" y2="379" stroke="rgba(245,242,234,0.26)" />
        <line x1="250" y1="374" x2="250" y2="379" stroke="rgba(245,242,234,0.26)" />
        <text
          x="76"
          y="395"
          fill="#c4beb2"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          0s
        </text>
        <text
          x="163"
          y="395"
          fill="#c4beb2"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          1.5s
        </text>
        <text
          x="250"
          y="395"
          fill="#c4beb2"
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
            fill="#0d0c13"
            stroke="rgba(245,242,234,0.14)"
          />
          {[42, 64, 86, 108, 130, 152, 174, 196].map((y) => (
            <g key={y}>
              <rect x="399" y={y} width="4" height="10" rx="2" fill="rgba(245,242,234,0.14)" />
              <rect x="467" y={y} width="4" height="10" rx="2" fill="rgba(245,242,234,0.14)" />
            </g>
          ))}

          <rect
            x="411"
            y="46"
            width="48"
            height="36"
            rx="4"
            fill={`url(#${ids.amber})`}
            opacity="0.9"
          />
          <path d="M431 56.5 444 64 431 71.5z" fill="#17130f" opacity="0.82" />
          <rect
            x="411"
            y="90"
            width="48"
            height="36"
            rx="4"
            fill="rgba(245,242,234,0.07)"
            stroke="rgba(245,242,234,0.1)"
          />
          <rect
            x="411"
            y="134"
            width="48"
            height="36"
            rx="4"
            fill={`url(#${ids.warm})`}
            opacity="0.7"
          />
          <rect
            x="411"
            y="178"
            width="48"
            height="36"
            rx="4"
            fill="rgba(245,242,234,0.06)"
            stroke="rgba(245,242,234,0.1)"
          />
        </g>

        <path
          className="art-dash"
          d="M358 128C372 128 378 118 392 118"
          stroke="rgba(245,242,234,0.28)"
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
            fill="#14131c"
            stroke="rgba(245,242,234,0.16)"
          />
          <circle cx="400" cy="266" r="3.5" fill="#8af0b0" />
          <text x="411" y="270" fill="#f5f2ea" fontFamily="JetBrains Mono, monospace" fontSize="11">
            {pmLabel} · 30 fps
          </text>
        </g>

        <g className="art-float-slow">
          <rect
            x="384"
            y="292"
            width="166"
            height="46"
            rx="10"
            fill="#14131c"
            stroke="rgba(245,242,234,0.16)"
          />
          <text
            x="398"
            y="311"
            fill="#f5f2ea"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
          >
            render(&lt;Title /&gt;)
          </text>
          <text
            x="398"
            y="328"
            fill="#c4beb2"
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
            fill="#14131c"
            stroke="rgba(245,242,234,0.16)"
          />
          <text
            x="398"
            y="367"
            fill="#ece7dc"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
          >
            Rendering · 72%
          </text>
          <rect x="398" y="376" width="122" height="5" rx="2.5" fill="rgba(245,242,234,0.12)" />
          <rect x="398" y="376" width="88" height="5" rx="2.5" fill={`url(#${ids.amber})`} />
        </g>

        <path
          className="art-spark"
          d="M0 -7 1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z"
          fill="#ffd75e"
          transform="translate(374 18)"
        />
        <path
          className="art-spark"
          d="M0 -7 1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z"
          fill="#ff9163"
          transform="translate(536 246) scale(0.7)"
        />
        <path
          className="art-spark"
          d="M0 -7 1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z"
          fill="#8af0b0"
          transform="translate(14 244) scale(0.6)"
        />
      </svg>
    </div>
  );
}

export function GetStarted() {
  const [pm, setPm] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activePm = packageManagers[pm];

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
                  <div
                    id={`pm-panel-${activePm.key}`}
                    role="tabpanel"
                    aria-labelledby={`pm-tab-${activePm.key}`}
                  >
                    <div className="cta-command">
                      <span className="hero-prompt" aria-hidden="true">
                        $
                      </span>
                      <code>{activePm.command}</code>
                      <CopyButton key={activePm.key} value={activePm.command} />
                    </div>
                  </div>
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
                  <a href="https://www.remotion.dev/discord" target="_blank" rel="noreferrer">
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

              <QuickStartArt pmLabel={activePm.label} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
