import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "../lib/hooks";
import { CloseIcon, SearchIcon } from "./Icons";
import { Reveal } from "./Reveal";

type DocLink = {
  label: string;
  href: string;
  keywords: string;
};

const groups: { title: string; links: DocLink[] }[] = [
  {
    title: "快速上手",
    links: [
      {
        label: "安装",
        href: "https://www.remotion.dev/docs",
        keywords: "install 安装 入门 环境 node",
      },
      {
        label: "你的第一个视频",
        href: "https://www.remotion.dev/docs/your-first-video",
        keywords: "first video tutorial 教程 新手 composition",
      },
      {
        label: "Agent Skills",
        href: "https://www.remotion.dev/docs/agents/skills",
        keywords: "ai agent skill claude chatgpt 智能体 技能",
      },
      {
        label: "模板",
        href: "https://www.remotion.dev/templates",
        keywords: "template 模板 脚手架 起步",
      },
    ],
  },
  {
    title: "制作视频",
    links: [
      {
        label: "元素",
        href: "https://www.remotion.dev/elements",
        keywords: "elements 元素 素材 组件",
      },
      {
        label: "特效",
        href: "https://www.remotion.dev/effects",
        keywords: "effects 特效 shader 着色器 滤镜",
      },
      {
        label: "转场",
        href: "https://www.remotion.dev/transitions",
        keywords: "transition 转场 切换 过渡",
      },
      {
        label: "音效",
        href: "https://www.remotion.dev/docs/sfx",
        keywords: "sfx audio sound 音效 声音 音频",
      },
      {
        label: "字幕",
        href: "https://www.remotion.dev/docs/captions",
        keywords: "caption subtitle srt 字幕",
      },
      {
        label: "字体",
        href: "https://www.remotion.dev/docs/fonts",
        keywords: "font 字体 文字 typography",
      },
      {
        label: "调色",
        href: "https://www.remotion.dev/docs/color-correction",
        keywords: "color 调色 色彩 饱和度 亮度",
      },
      {
        label: "形状",
        href: "https://www.remotion.dev/docs/shapes",
        keywords: "shape svg 形状 矢量 图形",
      },
    ],
  },
  {
    title: "渲染",
    links: [
      {
        label: "Node.js API",
        href: "https://www.remotion.dev/docs/ssr",
        keywords: "node renderMedia ssr 服务端 渲染 api",
      },
      {
        label: "Lambda",
        href: "https://www.remotion.dev/docs/lambda",
        keywords: "aws lambda serverless 云函数 并发",
      },
      {
        label: "Vercel",
        href: "https://www.remotion.dev/docs/vercel-sandbox",
        keywords: "vercel sandbox 部署 托管",
      },
      {
        label: "客户端渲染",
        href: "https://www.remotion.dev/docs/client-side-rendering/",
        keywords: "client browser 浏览器 前端 渲染",
      },
      {
        label: "方案对比",
        href: "https://www.remotion.dev/docs/compare-ssr",
        keywords: "compare 对比 选型 渲染方案",
      },
    ],
  },
  {
    title: "构建应用",
    links: [
      {
        label: "Player",
        href: "https://www.remotion.dev/docs/player",
        keywords: "player 播放器 嵌入 预览",
      },
      {
        label: "编辑器模板",
        href: "https://www.remotion.dev/editor-starter",
        keywords: "editor starter 编辑器 时间线 模板",
      },
      {
        label: "Mediabunny",
        href: "https://www.remotion.dev/docs/mediabunny",
        keywords: "mediabunny 编解码 封装 webcodecs 视频处理",
      },
      {
        label: "SDK（即将推出）",
        href: "https://www.remotion.dev/docs/sdk",
        keywords: "sdk 开发包 客户端 api",
      },
    ],
  },
  {
    title: "社区",
    links: [
      {
        label: "Discord",
        href: "https://www.remotion.dev/discord",
        keywords: "discord 社区 聊天 群",
      },
      {
        label: "专家",
        href: "https://www.remotion.dev/experts",
        keywords: "experts 专家 顾问 外包",
      },
      {
        label: "资源",
        href: "https://www.remotion.dev/resources",
        keywords: "resources 资源 学习",
      },
      {
        label: "参与贡献",
        href: "https://www.remotion.dev/contributing",
        keywords: "contributing 贡献 开源 pr",
      },
    ],
  },
  {
    title: "商业与帮助",
    links: [
      {
        label: "许可证",
        href: "https://www.remotion.dev/license",
        keywords: "license 许可证 授权 商业",
      },
      {
        label: "商店",
        href: "https://www.remotion.dev/store",
        keywords: "store 商店 购买 许可",
      },
      {
        label: "展示",
        href: "https://www.remotion.dev/showcase",
        keywords: "showcase 展示 案例 作品",
      },
      {
        label: "关于 Remotion",
        href: "https://www.remotion.dev/about",
        keywords: "about 关于 团队 公司",
      },
      {
        label: "支持",
        href: "https://www.remotion.dev/support",
        keywords: "support 支持 帮助 工单",
      },
      {
        label: "搜索",
        href: "https://www.remotion.dev/search",
        keywords: "search 搜索 查找",
      },
      {
        label: "问 AI",
        href: "https://www.remotion.dev/ai",
        keywords: "ai 问答 llm 智能问答 问",
      },
      {
        label: "GitHub Issues",
        href: "https://github.com/remotion-dev/remotion/issues",
        keywords: "github issue bug 问题 反馈",
      },
    ],
  },
];

const totalCount = groups.reduce((sum, g) => sum + g.links.length, 0);
const quickTerms = ["字幕", "Lambda", "Player", "转场"];

const socials = [
  { label: "X", href: "https://x.com/remotion" },
  { label: "YouTube", href: "https://youtube.com/@remotion_dev" },
  { label: "Instagram", href: "https://instagram.com/remotion" },
  { label: "LinkedIn", href: "https://linkedin.com/company/remotion" },
];

function HighlightedLabel({ label, terms }: { label: string; terms: string[] }) {
  if (terms.length === 0) return <span>{label}</span>;

  const lower = label.toLowerCase();
  const ranges: [number, number][] = [];
  for (const term of terms) {
    if (!term) continue;
    let from = 0;
    while (from < lower.length) {
      const idx = lower.indexOf(term, from);
      if (idx === -1) break;
      ranges.push([idx, idx + term.length]);
      from = idx + term.length;
    }
  }
  if (ranges.length === 0) return <span>{label}</span>;

  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged: [number, number][] = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const last = merged[merged.length - 1];
    const curr = ranges[i];
    if (curr[0] <= last[1]) {
      last[1] = Math.max(last[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }

  const out: ReactNode[] = [];
  let cursor = 0;
  merged.forEach(([start, end], i) => {
    if (start > cursor) {
      out.push(<span key={`t-${i}`}>{label.slice(cursor, start)}</span>);
    }
    out.push(
      <mark key={`m-${i}`} className="docs-mark">
        {label.slice(start, end)}
      </mark>,
    );
    cursor = end;
  });
  if (cursor < label.length) {
    out.push(<span key="tail">{label.slice(cursor)}</span>);
  }
  return <span>{out}</span>;
}

export function DocsIndex() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const reduced = useReducedMotion();

  const isApple = useMemo(() => {
    if (typeof navigator === "undefined") return true;
    const ua = `${navigator.platform ?? ""} ${navigator.userAgent ?? ""}`;
    return /mac|iphone|ipad|ipod/i.test(ua);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "center",
        });
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reduced]);

  const q = query.trim().toLowerCase();
  const terms = useMemo(() => (q ? q.split(/\s+/).filter(Boolean) : []), [q]);

  const filtered = useMemo(() => {
    return groups
      .map((group, gi) => ({
        title: group.title,
        gi,
        originalCount: group.links.length,
        links:
          terms.length > 0
            ? group.links.filter((link) => {
                const haystack = `${link.label} ${link.keywords}`.toLowerCase();
                return terms.every((term) => haystack.includes(term));
              })
            : group.links,
      }))
      .filter((group) => group.links.length > 0);
  }, [terms]);

  const visibleCount = filtered.reduce((sum, g) => sum + g.links.length, 0);

  return (
    <section className="section section-paper docs" id="docs">
      <div className="container docs-layout">
        <div className="docs-intro">
          <Reveal>
            <span className="eyebrow">
              <em>04</em>文档索引
            </span>
            <h2 className="section-title">
              1,200 页文档，
              <br />
              从这里进去
            </h2>
            <p className="section-lead">
              官方文档按主题分成几条主线；输入关键词快速筛选，或直接前往完整文档库检索。
            </p>

            <div className="docs-search" role="search">
              <SearchIcon size={16} className="docs-search-icon" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setQuery("");
                  }
                }}
                placeholder="搜索：字幕、Lambda、转场…"
                aria-label="搜索文档索引"
              />
              {query ? (
                <button
                  type="button"
                  className="docs-search-clear"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="清空搜索"
                >
                  <CloseIcon size={14} />
                </button>
              ) : (
                <kbd className="docs-search-kbd" aria-hidden="true">
                  {isApple ? "⌘K" : "Ctrl K"}
                </kbd>
              )}
            </div>

            <p className="docs-status" role="status" aria-live="polite">
              {q ? (
                <>
                  匹配 <strong>{visibleCount}</strong> 个条目
                  <span>（共 {totalCount} 个精选入口）</span>
                </>
              ) : (
                <>
                  共 <strong>{totalCount}</strong> 个精选入口
                  <span>· 支持按功能别名检索</span>
                </>
              )}
            </p>

            <div className="docs-social">
              <span>关注 Remotion</span>
              <div className="docs-social-links">
                {socials.map((social) => (
                  <a key={social.href} href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                    <span className="sr-only">（新标签页打开）</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="docs-help-card">
              <p className="docs-help-title">找不到答案？</p>
              <p className="docs-help-text">
                让文档 AI 直接回答代码问题，或到 Issues 查看已知缺陷。
              </p>
              <div className="docs-help-links">
                <a href="https://www.remotion.dev/ai" target="_blank" rel="noreferrer">
                  问 AI 助手
                  <span className="sr-only">（新标签页打开）</span>
                </a>
                <a
                  href="https://github.com/remotion-dev/remotion/issues"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Issues
                  <span className="sr-only">（新标签页打开）</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="docs-groups">
          {filtered.length > 0 ? (
            filtered.map((group) => (
              <section
                className="docs-group"
                key={group.title}
                aria-labelledby={`docs-title-${group.gi}`}
              >
                <header className="docs-group-head">
                  <span className="docs-group-no">{String(group.gi + 1).padStart(2, "0")}</span>
                  <h3 id={`docs-title-${group.gi}`} className="docs-group-title">
                    {group.title}
                  </h3>
                  <span className="docs-count" aria-label={`${group.links.length} 个条目`}>
                    {String(group.links.length).padStart(2, "0")}
                    {q && group.links.length !== group.originalCount
                      ? ` / ${group.originalCount}`
                      : ""}
                  </span>
                </header>
                <ul className="docs-list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a className="docs-link" href={link.href} target="_blank" rel="noreferrer">
                        <HighlightedLabel label={link.label} terms={terms} />
                        <span className="sr-only">（新标签页打开）</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))
          ) : (
            <div className="docs-empty">
              <p className="docs-empty-title">索引里没有直接匹配「{query}」的条目</p>
              <p className="docs-empty-body">
                1,200 多页文档包含大量细分 API，可换更短关键词，或前往官方全文搜索。
              </p>
              <div className="docs-empty-chips" role="group" aria-label="常用关键词">
                {quickTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="docs-empty-chip"
                    onClick={() => {
                      setQuery(term);
                      inputRef.current?.focus();
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
              <a
                href="https://www.remotion.dev/search"
                target="_blank"
                rel="noreferrer"
                className="docs-empty-link"
              >
                前往官方文档搜索
                <span className="sr-only">（新标签页打开）</span>
              </a>
            </div>
          )}
          {filtered.length > 0 ? <span className="sr-only">{visibleCount} 个可见条目</span> : null}
        </div>
      </div>
    </section>
  );
}
