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
      if (y < 200) {
        setActive("");
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        const first = links.find((link) => visible.has(link.href.slice(1)));
        setActive(first ? first.href : "");
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onHashChange = () => setOpen(false);

    const desktop = window.matchMedia("(min-width: 900px)");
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
            className="icon-btn"
            aria-label="GitHub（新标签页打开）"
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
          <div className="mobile-menu-grid">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={`mobile-link ${active === link.href ? "is-active" : ""}`}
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
              href="#start"
              className="btn btn-primary btn-sm mobile-menu-cta"
              onClick={() => setOpen(false)}
            >
              立即开始
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
