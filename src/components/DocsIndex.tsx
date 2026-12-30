import { ArrowRightIcon, ExternalIcon } from "./Icons";
import { Reveal } from "./Reveal";

const groups = [
  {
    title: "快速上手",
    links: [
      { label: "安装", href: "https://remotion.dev/docs" },
      { label: "你的第一个视频", href: "https://remotion.dev/docs/your-first-video" },
      { label: "Agent Skills", href: "https://www.remotion.dev/docs/agents/skills" },
      { label: "模板", href: "https://remotion.dev/templates" },
    ],
  },
  {
    title: "制作视频",
    links: [
      { label: "元素", href: "https://remotion.dev/elements" },
      { label: "特效", href: "https://remotion.dev/effects" },
      { label: "转场", href: "https://remotion.dev/transitions" },
      { label: "音效", href: "https://remotion.dev/docs/sfx" },
      { label: "字幕", href: "https://remotion.dev/docs/captions" },
      { label: "字体", href: "https://remotion.dev/docs/fonts" },
      { label: "调色", href: "https://remotion.dev/docs/color-correction" },
      { label: "形状", href: "https://remotion.dev/docs/shapes" },
    ],
  },
  {
    title: "渲染",
    links: [
      { label: "Node.js API", href: "https://www.remotion.dev/docs/ssr" },
      { label: "Lambda", href: "https://www.remotion.dev/docs/lambda" },
      { label: "Vercel", href: "https://www.remotion.dev/docs/vercel-sandbox" },
      { label: "客户端渲染", href: "https://www.remotion.dev/docs/client-side-rendering/" },
      { label: "方案对比", href: "https://remotion.dev/docs/compare-ssr" },
    ],
  },
  {
    title: "构建应用",
    links: [
      { label: "Player", href: "https://remotion.dev/docs/player" },
      { label: "编辑器模板", href: "https://remotion.dev/editor-starter" },
      { label: "Mediabunny", href: "https://remotion.dev/docs/mediabunny" },
      { label: "SDK（即将推出）", href: "https://remotion.dev/docs/sdk" },
    ],
  },
  {
    title: "社区",
    links: [
      { label: "Discord", href: "https://remotion.dev/discord" },
      { label: "专家", href: "https://remotion.dev/experts" },
      { label: "资源", href: "https://remotion.dev/resources" },
      { label: "参与贡献", href: "https://remotion.dev/contributing" },
    ],
  },
  {
    title: "商业与帮助",
    links: [
      { label: "许可证", href: "https://remotion.dev/license" },
      { label: "商店", href: "https://www.remotion.dev/store" },
      { label: "展示", href: "https://remotion.dev/showcase" },
      { label: "关于 Remotion", href: "https://remotion.dev/about" },
      { label: "支持", href: "https://remotion.dev/support" },
      { label: "搜索", href: "https://remotion.dev/search" },
      { label: "问 AI", href: "https://remotion.dev/ai" },
      { label: "GitHub Issues", href: "https://github.com/remotion-dev/remotion/issues" },
    ],
  },
];

const socials = [
  { label: "X", href: "https://x.com/remotion" },
  { label: "YouTube", href: "https://youtube.com/@remotion_dev" },
  { label: "Instagram", href: "https://instagram.com/remotion" },
  { label: "LinkedIn", href: "https://linkedin.com/company/remotion" },
];

export function DocsIndex() {
  return (
    <section className="section section-paper docs" id="docs">
      <div className="container docs-layout">
        <Reveal className="docs-intro">
          <span className="eyebrow">
            <em>04</em>文档索引
          </span>
          <h2 className="section-title">
            1,200 页文档，
            <br />
            从这里进去
          </h2>
          <p className="section-lead">官方文档按主题分成几条主线，挑你当前要做的事往下看就行。</p>

          <div className="docs-social">
            <span>关注 Remotion</span>
            {socials.map((social) => (
              <a key={social.href} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
                <ExternalIcon size={12} />
              </a>
            ))}
          </div>

          <p className="docs-stamp" aria-hidden="true">
            INDEX · 1200+ PAGES
          </p>
        </Reveal>

        <div className="docs-groups">
          {groups.map((group, index) => (
            <Reveal key={group.title} className="docs-row" delay={index * 60}>
              <section className="docs-group" aria-labelledby={`docs-title-${index}`}>
                <header className="docs-group-head">
                  <span className="docs-group-no">{String(index + 1).padStart(2, "0")}</span>
                  <h3 id={`docs-title-${index}`} className="docs-group-title">
                    {group.title}
                  </h3>
                  <span className="docs-count" aria-label={`${group.links.length} 个条目`}>
                    {String(group.links.length).padStart(2, "0")}
                  </span>
                </header>
                <ul className="docs-list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a className="docs-link" href={link.href} target="_blank" rel="noreferrer">
                        <span>{link.label}</span>
                        <ArrowRightIcon size={13} className="docs-arrow" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
