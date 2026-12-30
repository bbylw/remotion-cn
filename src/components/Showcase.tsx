import { ArrowRightIcon, ExternalIcon, GitHubIcon, PlayIcon } from "./Icons";
import { Reveal } from "./Reveal";

const projects = [
  {
    image: "https://pub-646d808d9cb240cea53bedc76dd3cd0c.r2.dev/fireship-quick.gif",
    alt: "Fireship 用 Remotion 制作的视频",
    title: "“这个视频是用代码制作的”",
    subtitle: "Fireship · 百万订阅技术频道",
    time: "02:14",
    actions: [
      { label: "观看视频", href: "https://youtu.be/deg8bOoziaE", icon: "play" as const },
      {
        label: "源代码",
        href: "https://github.com/wcandillon/remotion-fireship",
        icon: "github" as const,
      },
    ],
  },
  {
    image: "https://pub-646d808d9cb240cea53bedc76dd3cd0c.r2.dev/unwrapped-2023.gif",
    alt: "GitHub Unwrapped 个性化年度回顾",
    title: "GitHub Unwrapped",
    subtitle: "为每一位开发者生成的年度回顾",
    time: "01:30",
    actions: [
      { label: "在线试用", href: "https://www.githubunwrapped.com", icon: "external" as const },
      {
        label: "源代码",
        href: "https://github.com/remotion-dev/github-unwrapped",
        icon: "github" as const,
      },
    ],
  },
];

export function Showcase() {
  return (
    <section className="section showcase" id="showcase">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">
              <em>03</em>案例
            </span>
            <h2 className="section-title">
              <span className="title-chunk">用 Remotion</span>{" "}
              <span className="title-chunk">做出来的东西</span>
            </h2>
            <p className="section-lead">从个人项目到知名科技频道，代码生成的视频已经上线。</p>
          </div>
        </Reveal>

        <div className="showcase-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 100}>
              <article className="show-card">
                <div className="show-media">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="show-badge">REEL {String(index + 1).padStart(2, "0")}</span>
                  <span className="show-time">{project.time}</span>
                  <span className="show-play" aria-hidden="true">
                    <PlayIcon size={18} />
                  </span>
                </div>
                <div className="show-body">
                  <h3 className="show-title">{project.title}</h3>
                  <p className="show-sub">{project.subtitle}</p>
                  <div className="show-links">
                    {project.actions.map((action) => (
                      <a
                        key={action.href}
                        href={action.href}
                        target="_blank"
                        rel="noreferrer"
                        className="show-link"
                      >
                        {action.icon === "github" ? <GitHubIcon size={14} /> : null}
                        {action.icon === "play" ? <PlayIcon size={13} /> : null}
                        {action.icon === "external" ? <ExternalIcon size={14} /> : null}
                        {action.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <a
            href="https://remotion.dev/showcase"
            target="_blank"
            rel="noreferrer"
            className="show-more"
          >
            在 Remotion 展示中查看更多
            <ArrowRightIcon size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
