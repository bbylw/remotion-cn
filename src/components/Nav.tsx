import { useEffect, useState } from "react";
import { CloseIcon, GitHubIcon, MenuIcon } from "./Icons";

const links = [
  { href: "#ways", label: "三种方式" },
  { href: "#automation", label: "视频自动化" },
  { href: "#showcase", label: "案例" },
  { href: "#docs", label: "文档索引" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="url(#brand-grad)" />
              <path d="M8 9h4.2l4 5-4 5H8l4-5-4-5z" fill="white" />
              <path d="M14 9h4.2l4 5-4 5H14l4-5-4-5z" fill="white" opacity="0.55" />
              <defs>
                <linearGradient id="brand-grad" x1="0" y1="0" x2="28" y2="28">
                  <stop stopColor="#5b8cff" />
                  <stop offset="1" stopColor="#2557e0" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="brand-text">Remotion</span>
          <span className="brand-badge">中文</span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="https://github.com/remotion-dev/remotion"
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub 仓库"
          >
            <GitHubIcon size={18} />
          </a>
          <a href="#start" className="btn btn-primary btn-sm">
            开始使用
          </a>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "关闭菜单" : "打开菜单"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-menu">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#start" className="mobile-link" onClick={() => setOpen(false)}>
            开始使用
          </a>
        </div>
      ) : null}
    </header>
  );
}
