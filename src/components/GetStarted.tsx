import { CopyButton } from "./CopyButton";
import { GitHubIcon } from "./Icons";
import { Reveal } from "./Reveal";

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
        <text
          x="86"
          y="52"
          fill="#8f93a8"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="9"
        >
          Title.tsx
        </text>
        <text
          x="340"
          y="52"
          fill="#61657a"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="9"
          textAnchor="end"
        >
          30f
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
          <text
            x="54"
            y="98"
            fill="#6f748a"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="7"
            letterSpacing="0.5"
          >
            1920 × 1080
          </text>
          <circle cx="306" cy="94" r="2" fill="#ff7a59" />
          <text
            x="312"
            y="97"
            fill="#6f748a"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="6.5"
          >
            60FPS
          </text>
          <text
            x="192"
            y="126"
            fill="#f2f2f7"
            fontFamily="Space Grotesk, Noto Sans SC, sans-serif"
            fontSize="22"
            fontWeight="700"
            letterSpacing="-0.6"
            textAnchor="middle"
          >
            Hello,
          </text>
          <text
            x="192"
            y="150"
            fill="url(#qs-blue)"
            fontFamily="Space Grotesk, Noto Sans SC, sans-serif"
            fontSize="22"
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
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="206" cy="188" r="2.6" fill="#ffffff" />
        </g>
        <rect x="42" y="80" width="300" height="122" rx="10" stroke="rgba(255,255,255,0.1)" />

        <text
          x="42"
          y="230"
          fill="#61657a"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="7.5"
        >
          Composition · 30 frames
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
          y="280"
          fill="#9aa0b8"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="9"
        >
          Timeline
        </text>
        <text
          x="342"
          y="280"
          fill="#61657a"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="8"
          textAnchor="end"
        >
          00:12 / 00:30
        </text>
        <line x1="26" y1="292" x2="358" y2="292" stroke="rgba(255,255,255,0.06)" />

        <text x="44" y="313" fill="#6f748a" fontSize="8" fontFamily="ui-monospace, monospace">
          V1
        </text>
        <text x="44" y="333" fill="#6f748a" fontSize="8" fontFamily="ui-monospace, monospace">
          V2
        </text>
        <text x="44" y="353" fill="#6f748a" fontSize="8" fontFamily="ui-monospace, monospace">
          A1
        </text>

        <rect x="82" y="302" width="106" height="16" rx="5" fill="url(#qs-blue)" opacity="0.85" />
        <rect x="194" y="302" width="58" height="16" rx="5" fill="url(#qs-lilac)" opacity="0.45" />
        <rect x="258" y="302" width="18" height="16" rx="5" fill="rgba(255,255,255,0.12)" />
        <rect x="82" y="322" width="62" height="16" rx="5" fill="url(#qs-warm)" opacity="0.6" />
        <rect x="150" y="322" width="88" height="16" rx="5" fill="rgba(255,255,255,0.1)" />

        <path
          d={waveform}
          stroke="#8b9dff"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <line x1="82" y1="372" x2="330" y2="372" stroke="rgba(255,255,255,0.06)" />
        <line x1="82" y1="372" x2="82" y2="377" stroke="rgba(255,255,255,0.16)" />
        <line x1="164" y1="372" x2="164" y2="377" stroke="rgba(255,255,255,0.16)" />
        <line x1="246" y1="372" x2="246" y2="377" stroke="rgba(255,255,255,0.16)" />
        <line x1="328" y1="372" x2="328" y2="377" stroke="rgba(255,255,255,0.16)" />
        <text x="82" y="390" fill="#5f6478" fontSize="7" textAnchor="middle">
          0s
        </text>
        <text x="164" y="390" fill="#5f6478" fontSize="7" textAnchor="middle">
          10s
        </text>
        <text x="246" y="390" fill="#5f6478" fontSize="7" textAnchor="middle">
          20s
        </text>
        <text x="328" y="390" fill="#5f6478" fontSize="7" textAnchor="middle">
          30s
        </text>

        <g className="art-playhead">
          <circle cx="238" cy="294" r="8" fill="rgba(255,255,255,0.12)" />
          <circle cx="238" cy="294" r="3.5" fill="#ffffff" />
          <line x1="238" y1="298" x2="238" y2="364" stroke="rgba(255,255,255,0.85)" />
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
          <rect x="399" y="42" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="64" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="86" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="108" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="130" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="152" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="174" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="399" y="196" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="42" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="64" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="86" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="108" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="130" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="152" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="174" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="467" y="196" width="4" height="10" rx="2" fill="rgba(255,255,255,0.1)" />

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
          stroke="rgba(255,255,255,0.2)"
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
          <circle cx="400" cy="266" r="3" fill="#4ade9d" />
          <text
            x="410"
            y="269"
            fill="#cfd5ea"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="8"
          >
            60 fps · 1080p
          </text>
        </g>

        <g className="art-float-slow">
          <rect
            x="384"
            y="292"
            width="166"
            height="44"
            rx="10"
            fill="#12121c"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="398"
            y="311"
            fill="#cfd5ea"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="8.5"
          >
            render( &lt;Title /&gt; )
          </text>
          <text
            x="398"
            y="326"
            fill="#6f748a"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="8"
          >
            → out/video.mp4
          </text>
        </g>

        <g className="art-float">
          <rect
            x="384"
            y="346"
            width="150"
            height="48"
            rx="10"
            fill="#12121c"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="398"
            y="365"
            fill="#8f93a8"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="8"
          >
            Rendering · 72%
          </text>
          <rect x="398" y="374" width="122" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
          <rect x="398" y="374" width="88" height="4" rx="2" fill="url(#qs-warm)" />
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
  return (
    <section className="section" id="start">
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
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://www.remotion.dev/api" target="_blank" rel="noreferrer">
                    API 参考
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://www.remotion.dev/" target="_blank" rel="noreferrer">
                    在线试用 Studio
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                  <a href="https://remotion.media" target="_blank" rel="noreferrer">
                    免费素材 remotion.media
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
