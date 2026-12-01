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
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  // Only read scroll position once per frame, and stop tracking the active
  // section with layout reads: an IntersectionObserver handles that instead.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 10);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      if (y < 200) {
        setActive("");
      }
    };

    const onScroll = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="url(#brand-grad)" />
              <path d="M8 9h4.2l4 5-4 5H8l4-5-4-5z" fill="white" />
              <path d="M14 9h4.2l4 5-4 5H14l4-5-4-5z" fill="white" opacity="0.55" />
              <defs>
                <linearGradient id="brand-grad" x1="0" y1="0" x2="28" y2="28">
                  <stop stopColor="#a9c0ff" />
                  <stop offset="1" stopColor="#7f74ff" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="brand-text">Remotion</span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${active === link.href ? "is-active" : ""}`}
              aria-current={active === link.href ? "true" : undefined}
            >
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
            aria-controls="mobile-menu"
            aria-label={open ? "关闭菜单" : "打开菜单"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="mobile-menu" id="mobile-menu" aria-label="移动端导航">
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
        </nav>
      ) : null}
    </header>
  );
}
