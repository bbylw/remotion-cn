import { useEffect, useRef, useState } from "react";
import { usePageVisible, useReducedMotion } from "../lib/hooks";
import { GitHubIcon, PauseIcon, PlayIcon, SparklesIcon } from "./Icons";
import { Reveal } from "./Reveal";

const baseUrl = import.meta.env.BASE_URL;

type Project = {
  id: string;
  video: string;
  poster: string;
  alt: string;
  square?: boolean;
  loopLabel: string;
  title: string;
  subtitle: string;
  tags: string[];
  snippetLabel: string;
  snippet: string;
  actions: {
    label: string;
    href: string;
    kind: "play" | "sparkles" | "github";
  }[];
};

const projects: Project[] = [
  {
    id: "fireship",
    video: `${baseUrl}showcase/fireship.mp4`,
    poster: `${baseUrl}showcase/fireship.webp`,
    alt: "Fireship 用 Remotion 制作的动画视频片段",
    loopLabel: "片段 5.5s",
    title: "“这个视频是用代码制作的”",
    subtitle: "Fireship · 百万订阅技术频道",
    tags: ["Remotion", "React", "程序化动画"],
    snippetLabel: "服务端渲染",
    snippet: "renderMedia({ composition: 'Fireship', codec: 'h264' })",
    actions: [
      { label: "观看完整视频", href: "https://youtu.be/deg8bOoziaE", kind: "play" },
      {
        label: "源码",
        href: "https://github.com/wcandillon/remotion-fireship",
        kind: "github",
      },
    ],
  },
  {
    id: "unwrapped",
    video: `${baseUrl}showcase/unwrapped.mp4`,
    poster: `${baseUrl}showcase/unwrapped.webp`,
    alt: "GitHub Unwrapped 根据开发者数据生成的年度回顾视频",
    square: true,
    loopLabel: "片段 6.0s",
    title: "GitHub Unwrapped",
    subtitle: "为每一位开发者生成的个性化年度回顾",
    tags: ["Remotion Lambda", "inputProps", "批量渲染"],
    snippetLabel: "参数驱动",
    snippet: "defaultProps: { username: 'octocat', year: 2026 }",
    actions: [
      { label: "在线试用", href: "https://www.githubunwrapped.com", kind: "sparkles" },
      {
        label: "源码",
        href: "https://github.com/remotion-dev/github-unwrapped",
        kind: "github",
      },
    ],
  },
];

function ShowCard({ project, index }: { project: Project; index: number }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaBoxRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = mediaBoxRef.current;
    const video = videoRef.current;
    if (!node || !video || videoError || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !userPaused && !reduced && pageVisible) {
            video.play().catch(() => {
              setPlaying(false);
            });
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [userPaused, reduced, pageVisible, videoError]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced || userPaused || !pageVisible || videoError) {
      video.pause();
    }
  }, [reduced, userPaused, pageVisible, videoError]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || videoError) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {
        setPlaying(false);
      });
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <article className="show-card" data-glow>
      <div className="show-media" ref={mediaBoxRef}>
        {project.square ? (
          <img
            src={project.poster}
            alt=""
            aria-hidden="true"
            className="show-media-blur"
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <video
          ref={videoRef}
          className={`show-video ${project.square ? "is-contain" : "is-cover"}`}
          src={project.video}
          poster={project.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={project.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setVideoError(true);
            setPlaying(false);
          }}
          onTimeUpdate={(event) => {
            const el = event.currentTarget;
            if (el.duration > 0) {
              setProgress((el.currentTime / el.duration) * 100);
            }
          }}
        />
        <span className="show-badge">REEL {String(index + 1).padStart(2, "0")}</span>
        <span className="show-time">{videoError ? "封面预览" : project.loopLabel}</span>

        {!videoError ? (
          <>
            <button
              type="button"
              className={`show-media-toggle ${playing ? "is-playing" : ""}`}
              onClick={togglePlay}
              aria-label={playing ? `暂停 ${project.title} 预览` : `播放 ${project.title} 预览`}
              title={playing ? "暂停预览" : "播放预览"}
            >
              <span className="show-toggle-icon" aria-hidden="true">
                {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
              </span>
            </button>
            <span
              className={`show-progress ${playing || progress > 0 ? "is-visible" : ""}`}
              aria-hidden="true"
            >
              <i style={{ width: `${Math.min(100, Math.max(0, progress)).toFixed(1)}%` }} />
            </span>
          </>
        ) : null}
      </div>

      <div className="show-body">
        <h3 className="show-title">{project.title}</h3>
        <p className="show-sub">{project.subtitle}</p>

        <div className="show-tags" aria-label="使用的技术">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="show-snippet">
          <small>{project.snippetLabel}</small>
          <code>{project.snippet}</code>
        </div>

        <div className="show-links">
          {project.actions.map((action) => (
            <a
              key={action.href}
              href={action.href}
              target="_blank"
              rel="noreferrer"
              className={`show-link ${action.kind !== "github" ? "is-primary" : ""}`}
            >
              {action.kind === "github" ? <GitHubIcon size={14} /> : null}
              {action.kind === "play" ? <PlayIcon size={13} /> : null}
              {action.kind === "sparkles" ? <SparklesIcon size={14} /> : null}
              {action.label}
              <span className="sr-only">（新标签页打开）</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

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
            <p className="section-lead">
              从百万订阅技术频道到开发者年度回顾，每一支视频都由组件与数据生成。预览片段可点击播放或暂停。
            </p>
          </div>
        </Reveal>

        <div className="showcase-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <ShowCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={90}>
          <div className="show-more-row">
            <a
              href="https://www.remotion.dev/showcase"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost show-more-btn"
            >
              在展示画廊查看更多
              <span className="sr-only">（新标签页打开）</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
