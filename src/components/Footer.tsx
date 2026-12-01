import { ArrowRightIcon } from "./Icons";

const columns = [
  {
    title: "资源",
    links: [
      { label: "文档", href: "https://www.remotion.dev/docs" },
      { label: "API 参考", href: "https://www.remotion.dev/api" },
      { label: "展示", href: "https://remotion.dev/showcase" },
      { label: "模板", href: "https://remotion.dev/templates" },
    ],
  },
  {
    title: "社区",
    links: [
      { label: "GitHub", href: "https://github.com/remotion-dev/remotion" },
      { label: "Discord", href: "https://remotion.dev/discord" },
      { label: "X / Twitter", href: "https://x.com/remotion" },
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
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <span className="brand-mark" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="8" fill="#7f74ff" />
                  <path d="M8 9h4.2l4 5-4 5H8l4-5-4-5z" fill="white" />
                  <path d="M14 9h4.2l4 5-4 5H14l4-5-4-5z" fill="white" opacity="0.55" />
                </svg>
              </span>
              <span className="brand-text">Remotion</span>
            </a>
            <p className="footer-text">
              用 React 制作视频的框架。视频即代码：可复用、可自动化、可 review。
            </p>
            <p className="footer-source">
              本站内容跟随{" "}
              <a href="https://github.com/remotion-dev/remotion" target="_blank" rel="noreferrer">
                remotion-dev/remotion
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
            <p className="footer-copy">© 2026 Remotion</p>
          </div>
          <a href="#top" className="back-top">
            回到顶部
            <ArrowRightIcon size={14} />
          </a>
        </div>

        <div className="footer-word" aria-hidden="true">
          REMOTION
        </div>
      </div>
    </footer>
  );
}
