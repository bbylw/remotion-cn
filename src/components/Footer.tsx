import { BrandMark } from "./BrandMark";

const columns = [
  {
    title: "资源",
    links: [
      { label: "文档", href: "https://www.remotion.dev/docs" },
      { label: "API 参考", href: "https://www.remotion.dev/api" },
      { label: "展示", href: "https://remotion.dev/showcase" },
      { label: "模板", href: "https://remotion.dev/templates" },
      { label: "元素", href: "https://remotion.dev/elements" },
      { label: "特效", href: "https://remotion.dev/effects" },
    ],
  },
  {
    title: "社区",
    links: [
      { label: "GitHub", href: "https://github.com/remotion-dev/remotion" },
      { label: "Discord", href: "https://remotion.dev/discord" },
      { label: "X / Twitter", href: "https://x.com/remotion" },
      { label: "YouTube", href: "https://youtube.com/@remotion_dev" },
      { label: "参与贡献", href: "https://remotion.dev/contributing" },
    ],
  },
  {
    title: "关于",
    links: [
      { label: "许可证", href: "https://remotion.dev/license" },
      { label: "商店", href: "https://www.remotion.dev/store" },
      { label: "支持", href: "https://remotion.dev/support" },
      { label: "问 AI", href: "https://remotion.dev/ai" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <BrandMark />
              <span className="brand-text">Remotion</span>
            </a>
            <p className="footer-text">
              用 React 制作视频的框架。视频即代码：可复用、可自动化、可 review。
            </p>
            <p className="footer-source">
              本站内容跟随{" "}
              <a href="https://github.com/remotion-dev/remotion" target="_blank" rel="noreferrer">
                remotion-dev/remotion
                <span className="sr-only">（新标签页打开）</span>
              </a>{" "}
              更新。
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="footer-col">
              <h3 className="footer-title">{column.title}</h3>
              <ul className="footer-links">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                      <span className="sr-only">（新标签页打开）</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div className="footer-meta">
            <p className="footer-note">Remotion 采用特殊许可证，部分商业场景需要购买公司许可。</p>
            <p className="footer-copy">© {year} Remotion</p>
          </div>
          <a href="#top" className="back-top">
            回到顶部
          </a>
        </div>

        <div className="footer-word" aria-hidden="true">
          REMOTION
        </div>
      </div>
    </footer>
  );
}
