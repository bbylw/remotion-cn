import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark";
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
  const headerRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setScrolled(y > 10);

      const activationLine = window.innerHeight * 0.34;
      const startSection = document.getElementById("start");
      if (y < 180 || (startSection && startSection.getBoundingClientRect().top <= activationLine)) {
        setActive("");
        return;
      }

      let current = "";
      for (const link of links) {
        const section = document.getElementById(link.href.slice(1));
        if (section && section.getBoundingClientRect().top <= activationLine) {
          current = link.href;
        }
      }
      setActive(current);
    };

    const onScrollOrResize = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onHashChange = () => setOpen(false);

    const desktop = window.matchMedia("(min-width: 860px)");
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("hashchange", onHashChange);
    desktop.addEventListener("change", onViewportChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("hashchange", onHashChange);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="brand-text">Remotion</span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${active === link.href ? "is-active" : ""}`}
              aria-current={active === link.href ? "location" : undefined}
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
            className="icon-btn nav-gh-btn"
            aria-label="GitHub（新标签页打开）"
          >
            <GitHubIcon size={18} />
          </a>
          <a href="#start" className="btn btn-primary btn-sm">
            开始使用
          </a>
          <button
            ref={toggleRef}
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
          <div className="mobile-menu-grid">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={`mobile-link ${active === link.href ? "is-active" : ""}`}
                aria-current={active === link.href ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-link-no" aria-hidden="true">
                  0{i + 1}
                </span>
                {link.label}
              </a>
            ))}
          </div>
          <div className="mobile-menu-foot">
            <a
              href="https://github.com/remotion-dev/remotion"
              target="_blank"
              rel="noreferrer"
              className="mobile-menu-gh"
            >
              <GitHubIcon size={15} />
              GitHub
              <span className="sr-only">（新标签页打开）</span>
            </a>
            <a
              href="https://www.remotion.dev/docs"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm mobile-menu-docs"
              onClick={() => setOpen(false)}
            >
              官方文档
              <span className="sr-only">（新标签页打开）</span>
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
