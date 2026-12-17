import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Check,
  ExternalLink,
  Menu,
  Moon,
  Search,
  Sun,
  X
} from 'lucide-react';
import {
  CERTIFICATIONS,
  COURSEWORK,
  CP_STATS,
  EDUCATION,
  EXTRACURRICULAR,
  FEATURED_PROJECTS,
  MORE_REPOS,
  PROFILE,
  ProjectCategory,
  ProjectItem,
  RANKS,
  STACK_GROUPS
} from './data/portfolio';

type FilterOption = 'all' | ProjectCategory;

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'algorithms', label: 'Algorithms' },
  { id: 'coursework', label: 'Coursework' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' }
];

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [filter, setFilter] = useState<FilterOption>('all');
  const [showMoreRepos, setShowMoreRepos] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cmdIndex, setCmdIndex] = useState(0);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [activeSection, setActiveSection] = useState('experience');

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 780) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 780) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) {
          setActiveSection(item.id);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category.includes(filter));
  }, [filter]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    }
  };

  const commandActions = useMemo(
    () => [
      ...NAV_ITEMS.map((n) => ({
        label: `Go to ${n.label}`,
        group: 'Section',
        run: () => {
          document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' });
        }
      })),
      {
        label: 'Experience: Synopsys Bengaluru (Summer 2027)',
        group: 'Experience',
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      ...FEATURED_PROJECTS.map((p) => ({
        label: `Project: ${p.title}`,
        group: 'Project',
        run: () => setSelectedProject(p)
      })),
      {
        label: theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme',
        group: 'Appearance',
        run: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
      },
      {
        label: `Copy Phone (${PROFILE.phone})`,
        group: 'Contact',
        run: handleCopyPhone
      },
      {
        label: 'Open GitHub Profile',
        group: 'External',
        run: () => window.open(PROFILE.links.github, '_blank', 'noopener')
      },
      {
        label: 'Open Codeforces (Peak 1653 Expert)',
        group: 'External',
        run: () => window.open(PROFILE.links.codeforces, '_blank', 'noopener')
      },
      {
        label: 'Open LeetCode (DangerousThunder)',
        group: 'External',
        run: () => window.open(PROFILE.links.leetcode, '_blank', 'noopener')
      }
    ],
    [theme]
  );

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return commandActions;
    return commandActions.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [cmdQuery, commandActions]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 780) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        setCmdQuery('');
        setCmdIndex(0);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setSelectedProject(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const onCmdKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCmdIndex((i) => (i + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCmdIndex((i) => (i - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter' && filteredCommands[cmdIndex]) {
      e.preventDefault();
      filteredCommands[cmdIndex].run();
      setCmdOpen(false);
    }
  };

  const lcTotal = CP_STATS.leetcode.total;
  const easyPct = (CP_STATS.leetcode.easy / lcTotal) * 100;
  const medPct = (CP_STATS.leetcode.medium / lcTotal) * 100;
  const hardPct = (CP_STATS.leetcode.hard / lcTotal) * 100;

  return (
    <>
      <header className="header">
        <nav className="navbar" aria-label="Primary navigation">
          <a href="#top" className="brand">
            <span className="brand-mark">{PROFILE.initials}</span>
            <span className="brand-text">
              <span className="brand-name">{PROFILE.shortName}</span>
              <span className="brand-meta mono">
                {PROFILE.institute} · {PROFILE.rollNo}
              </span>
            </span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-controls">
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setCmdOpen(true);
                setCmdQuery('');
                setCmdIndex(0);
              }}
              aria-label="Quick search"
            >
              <Search size={14} />
              <span className="cmd-kbd-label">Jump</span>
              <kbd className="kbd cmd-kbd-badge">Ctrl K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="drawer-link"
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      )}

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>
                    {PROFILE.incoming.role} · {PROFILE.incoming.company} {PROFILE.incoming.location} ({PROFILE.incoming.term})
                  </span>
                </div>

                <h1 className="hero-title">
                  Pithani Mohith <span className="hero-title-accent">Sai Satya</span>
                </h1>

                <p className="hero-lead">
                  Dual Degree (B.Tech + M.Tech) student in Electronics &amp; Electrical Communication Engineering at{' '}
                  <strong>{PROFILE.institute}</strong>, specializing in <strong>{PROFILE.specialization}</strong>.
                  Building distributed systems, full-stack products, and machine intelligence backed by strong
                  algorithmic rigor.
                </p>

                <div className="hero-ledger" aria-label="Key academic and engineering highlights">
                  <div className="ledger-cell">
                    <div className="ledger-val">{PROFILE.cgpa}</div>
                    <div className="ledger-lbl">CGPA / 10</div>
                  </div>
                  <div className="ledger-cell">
                    <div className="ledger-val">{PROFILE.problemsSolved}</div>
                    <div className="ledger-lbl">Problems Solved</div>
                  </div>
                  <div className="ledger-cell">
                    <div className="ledger-val ledger-val--accent">{CP_STATS.codeforces.peakRating}</div>
                    <div className="ledger-lbl">CF Peak (Expert)</div>
                  </div>
                  <div className="ledger-cell">
                    <div className="ledger-val">Synopsys</div>
                    <div className="ledger-lbl">Intern · Summer '27</div>
                  </div>
                </div>

                <div className="hero-actions">
                  <a href="#projects" className="btn btn-primary">
                    <span>Explore Projects</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <a href="#contact" className="btn btn-secondary">
                    Contact
                  </a>
                  <div className="social-inline">
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-chip"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.links.codeforces}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-chip"
                    >
                      Codeforces
                    </a>
                    <a
                      href={PROFILE.links.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-chip"
                    >
                      LeetCode
                    </a>
                  </div>
                </div>
              </div>

              {/* Clean Architectural Dossier */}
              <aside className="dossier-card" aria-label="Engineering dossier">
                <div className="dossier-head">
                  <span>Profile Dossier</span>
                  <span>{PROFILE.rollNo}</span>
                </div>
                <div className="dossier-rows">
                  <div className="dossier-row">
                    <span className="dossier-k">Institute</span>
                    <span className="dossier-v">IIT Kharagpur · E&amp;ECE</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">Incoming</span>
                    <span className="dossier-v">Synopsys, Bengaluru (2027)</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">CGPA</span>
                    <span className="dossier-v mono">{PROFILE.cgpa} / 10.00</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">Codeforces</span>
                    <span className="dossier-v dossier-v--cf">
                      Expert · 1653 Peak (271 Solved)
                    </span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">LeetCode</span>
                    <span className="dossier-v">127 Solved · 44 Hard</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">Core Focus</span>
                    <span className="dossier-v">Systems, Full-Stack, ML/IR, RTL</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">01 · Experience &amp; Education</p>
                <h2 className="section-title">Background &amp; Academic Track</h2>
              </div>
            </div>

            <div className="exp-edu-grid">
              <div className="card">
                <p className="card-label">Industry &amp; Campus Leadership</p>

                <div className="exp-featured">
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-role">{PROFILE.incoming.role}</h3>
                      <p className="exp-org">
                        {PROFILE.incoming.company} · {PROFILE.incoming.location}
                      </p>
                    </div>
                    <span className="exp-term">{PROFILE.incoming.term}</span>
                  </div>
                  <p className="exp-desc">{PROFILE.incoming.description}</p>
                </div>

                <div className="sub-list">
                  <div className="sub-item">
                    <p className="sub-item-title">S&amp;P Global &amp; CRISIL Campus Hackathon 2026</p>
                    <p className="sub-item-meta mono">IIT Kharagpur · 2026</p>
                    <p className="sub-item-desc">
                      Built an automated AI/NLP Financial Risk Engine to extract and score credit and market risk
                      indicators from financial disclosures.
                    </p>
                  </div>
                  <div className="sub-item">
                    <p className="sub-item-title">NCC Air Wing 'B' Certificate</p>
                    <p className="sub-item-meta mono">3 Bengal Tech Air Squadron · IIT Kharagpur · 2025</p>
                    <p className="sub-item-desc">
                      Completed multi-day military training camps, parade protocol, arms handling, and team coordination.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <p className="card-label">Education Ledger</p>
                <div className="edu-stack">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="edu-item">
                      <div className="edu-head">
                        <span className="edu-period">{edu.period}</span>
                        <span className="edu-badge">{edu.badge}</span>
                      </div>
                      <h3 className="edu-deg">{edu.degree}</h3>
                      <p className="edu-inst">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">02 · Selected Work</p>
                <h2 className="section-title">Engineering Projects</h2>
                <p className="section-subtitle">
                  Systems software, distributed platforms, AI/computer-vision engines, and Verilog RTL pulled directly
                  from my GitHub repositories.
                </p>
              </div>

              <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
                {[
                  { key: 'all', label: `All (${FEATURED_PROJECTS.length})` },
                  { key: 'systems', label: 'Systems & C++' },
                  { key: 'fullstack', label: 'Full-Stack' },
                  { key: 'ai', label: 'AI & Vision' },
                  { key: 'hardware', label: 'Hardware / RTL' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.key}
                    className={`filter-btn${filter === tab.key ? ' is-active' : ''}`}
                    onClick={() => setFilter(tab.key as FilterOption)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="proj-card">
                  <div className="proj-top">
                    <span className="proj-index">
                      {project.index} / {project.year}
                    </span>
                    <div className="proj-cats">
                      {project.categoryLabels.map((cat) => (
                        <span key={cat} className="proj-cat">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="proj-title">{project.title}</h3>
                    <p className="proj-tagline">{project.tagline}</p>
                  </div>

                  <p className="proj-summary">{project.summary}</p>

                  <div className="proj-stack">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="proj-footer">
                    <button
                      type="button"
                      className="detail-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      Architecture Details
                    </button>

                    <div className="proj-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          <span>Live</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        <Code2 size={14} />
                        <span>GitHub</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="more-repos-box">
              <button
                type="button"
                className="more-repos-toggle"
                onClick={() => setShowMoreRepos((s) => !s)}
                aria-expanded={showMoreRepos}
              >
                <span>More Repositories &amp; Experiments ({MORE_REPOS.length})</span>
                {showMoreRepos ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
              </button>

              {showMoreRepos && (
                <div className="repo-table">
                  {MORE_REPOS.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-row"
                    >
                      <div className="repo-row-top">
                        <span className="repo-name">{repo.name}</span>
                        <span className="repo-lang">{repo.lang}</span>
                      </div>
                      <p className="repo-desc">{repo.summary}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ALGORITHMIC & COMPETITIVE PROGRAMMING */}
        <section id="algorithms" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">03 · Algorithmic Problem Solving</p>
                <h2 className="section-title">Competitive Programming ({CP_STATS.totalLabel} Solved)</h2>
              </div>
            </div>

            <div className="cp-layout">
              <div className="card">
                <div className="cp-card-top">
                  <h3 className="cp-platform-title">Codeforces</h3>
                  <a
                    href={CP_STATS.codeforces.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cp-handle"
                  >
                    @{CP_STATS.codeforces.handle} ↗
                  </a>
                </div>

                <div className="cp-big-row">
                  <span className="cp-big-num">{CP_STATS.codeforces.peakRating}</span>
                  <span className="cp-rank-pill">Peak · {CP_STATS.codeforces.peakRank}</span>
                </div>

                <p className="exp-desc">
                  Consistent contest participation in C++17 across Div. 2/Div. 3 rounds, reaching Expert with 271+
                  unique accepted problems.
                </p>

                <div className="cp-sub-grid">
                  <div className="cp-mini">
                    <div className="cp-mini-v">{CP_STATS.codeforces.peakRating}</div>
                    <div className="cp-mini-k">Max Rating</div>
                  </div>
                  <div className="cp-mini">
                    <div className="cp-mini-v">{CP_STATS.codeforces.currentRating}</div>
                    <div className="cp-mini-k">Current ({CP_STATS.codeforces.currentRank})</div>
                  </div>
                  <div className="cp-mini">
                    <div className="cp-mini-v">{CP_STATS.codeforces.solved}+</div>
                    <div className="cp-mini-k">Unique Solved</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="cp-card-top">
                  <h3 className="cp-platform-title">LeetCode</h3>
                  <a
                    href={CP_STATS.leetcode.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cp-handle"
                  >
                    @{CP_STATS.leetcode.handle} ↗
                  </a>
                </div>

                <div className="cp-big-row">
                  <span className="cp-big-num" style={{ color: 'var(--ink)' }}>
                    {CP_STATS.leetcode.total}
                  </span>
                  <span
                    className="cp-rank-pill"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    94.5% Medium &amp; Hard
                  </span>
                </div>

                <p className="exp-desc">
                  Focused heavily on Medium and Hard algorithmic problems covering dynamic programming, graphs, and
                  combinatorial search.
                </p>

                <div className="lc-bar" role="img" aria-label="LeetCode solved: 7 Easy, 76 Medium, 44 Hard">
                  <span className="lc-easy" style={{ width: `${easyPct}%` }} />
                  <span className="lc-med" style={{ width: `${medPct}%` }} />
                  <span className="lc-hard" style={{ width: `${hardPct}%` }} />
                </div>

                <div className="lc-legend">
                  <span>
                    <i className="lc-dot lc-easy" />
                    Easy {CP_STATS.leetcode.easy}
                  </span>
                  <span>
                    <i className="lc-dot lc-med" />
                    Medium {CP_STATS.leetcode.medium}
                  </span>
                  <span>
                    <i className="lc-dot lc-hard" />
                    Hard {CP_STATS.leetcode.hard}
                  </span>
                </div>
              </div>

              <div className="card topics-card">
                <p className="card-label">Core Algorithmic Patterns</p>
                <div className="topics-list">
                  {CP_STATS.topics.map((topic) => (
                    <span key={topic} className="topic-tag">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COURSEWORK & TECH STACK */}
        <section id="coursework" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">04 · Academic &amp; Technical Arsenal</p>
                <h2 className="section-title">Coursework &amp; Tech Stack</h2>
              </div>
            </div>

            <div className="cw-grid">
              {COURSEWORK.map((group) => (
                <div key={group.title} className="card">
                  <h3 className="cw-title">{group.title}</h3>
                  <p className="cw-sub">{group.subtitle}</p>
                  <ul className="cw-list">
                    {group.items.map((item) => (
                      <li key={item.name} className="cw-item">
                        <span>{item.name}</span>
                        {item.lab && <span className="cw-badge cw-badge--lab">Lab</span>}
                        {item.isNew && <span className="cw-badge cw-badge--core">Spec</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="stack-grid">
              {STACK_GROUPS.map((group) => (
                <div key={group.title} className="card stack-card">
                  <p className="stack-card-title">{group.title}</p>
                  <div className="stack-pills">
                    {group.items.map((item) => (
                      <span key={item} className="stack-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS & CERTIFICATIONS */}
        <section id="achievements" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">05 · Recognition</p>
                <h2 className="section-title">Ranks, Certifications &amp; Campus Life</h2>
              </div>
            </div>

            <div className="ach-grid">
              <div className="card">
                <p className="card-label">National &amp; State Entrance Ranks</p>
                {RANKS.map((r) => (
                  <div key={r.exam} className="rank-row">
                    <span className="rank-val">{r.metric}</span>
                    <div style={{ flex: 1 }}>
                      <p className="rank-exam">{r.exam}</p>
                      <p className="rank-detail">{r.detail}</p>
                    </div>
                    {r.tag && <span className="edu-badge">{r.tag}</span>}
                  </div>
                ))}
              </div>

              <div className="card">
                <p className="card-label">Certifications &amp; Extra-Curricular</p>
                {CERTIFICATIONS.map((c) => (
                  <div key={c.title} className="cert-block">
                    <h3 className="cert-title">{c.title}</h3>
                    <p className="cert-issuer">{c.issuer}</p>
                    <p className="cert-desc">{c.description}</p>
                  </div>
                ))}

                <p className="card-label" style={{ marginBottom: 10 }}>
                  Hall &amp; Athletics — IIT Kharagpur
                </p>
                <div className="sub-list">
                  {EXTRACURRICULAR.map((item) => (
                    <p key={item} className="sub-item-desc">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">06 · Connect</p>
                <h2 className="section-title">Get in Touch</h2>
              </div>
            </div>

            <div className="contact-grid">
              <div>
                <p className="contact-lead">
                  Dual Degree E&amp;ECE student at IIT Kharagpur and incoming Software Engineering Intern at Synopsys
                  Bengaluru (Summer 2027). Always happy to talk about distributed systems, algorithms, computer vision,
                  or engineering collaborations.
                </p>

                <div className="contact-cards">
                  <div className="contact-card">
                    <div>
                      <p className="contact-k">Phone</p>
                      <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-v mono">
                        {PROFILE.phone}
                      </a>
                    </div>
                    <button type="button" className="copy-btn" onClick={handleCopyPhone} aria-label="Copy phone number">
                      {copiedPhone ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>

                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card"
                  >
                    <div>
                      <p className="contact-k">GitHub</p>
                      <p className="contact-v">Mohith-Techie</p>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>

                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card"
                  >
                    <div>
                      <p className="contact-k">LinkedIn</p>
                      <p className="contact-v">Mohith Sai Satya</p>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>

                  <a
                    href={PROFILE.links.codeforces}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card"
                  >
                    <div>
                      <p className="contact-k">Codeforces</p>
                      <p className="contact-v">mohithsaisatya · 1653</p>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              <div className="card">
                <p className="card-label">Quick Reference</p>
                <div className="dossier-rows">
                  <div className="dossier-row">
                    <span className="dossier-k">Name</span>
                    <span className="dossier-v">{PROFILE.name}</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">Roll Number</span>
                    <span className="dossier-v mono">{PROFILE.rollNo}</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">CGPA</span>
                    <span className="dossier-v mono">{PROFILE.cgpa} / 10</span>
                  </div>
                  <div className="dossier-row">
                    <span className="dossier-k">Summer 2027</span>
                    <span className="dossier-v">Synopsys · Bengaluru</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>{PROFILE.name} · {PROFILE.institute}</span>
          <span>Built with React, TypeScript &amp; Vite · Press Ctrl K to navigate</span>
        </div>
      </footer>

      {/* PROJECT ARCHITECTURE MODAL */}
      {selectedProject && (
        <div
          className="backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-proj-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal">
            <div className="modal-head">
              <div>
                <p className="section-kicker" style={{ marginBottom: 4 }}>
                  {selectedProject.index} · {selectedProject.year}
                </p>
                <h3 id="modal-proj-title" className="proj-title">
                  {selectedProject.title}
                </h3>
                <p className="proj-tagline" style={{ marginTop: 2 }}>
                  {selectedProject.tagline}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <p className="proj-summary" style={{ marginBottom: 14 }}>
              {selectedProject.summary}
            </p>

            <p className="card-label" style={{ marginBottom: 6 }}>
              Engineering Highlights
            </p>
            <ul className="modal-list">
              {selectedProject.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <p className="card-label" style={{ marginBottom: 8 }}>
              Tech Stack
            </p>
            <div className="proj-stack" style={{ marginBottom: 20 }}>
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="stack-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="hero-actions" style={{ justifyContent: 'flex-end' }}>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Live App
                  <ExternalLink size={14} />
                </a>
              )}
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View Repository
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* COMMAND PALETTE */}
      {cmdOpen && (
        <div
          className="backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdOpen(false);
          }}
        >
          <div className="cmd-modal">
            <div className="cmd-input-row">
              <Search size={16} />
              <input
                type="text"
                className="cmd-input"
                placeholder="Jump to section, project, or action..."
                value={cmdQuery}
                onChange={(e) => {
                  setCmdQuery(e.target.value);
                  setCmdIndex(0);
                }}
                onKeyDown={onCmdKeyDown}
                autoFocus
              />
              <kbd className="kbd">ESC</kbd>
            </div>

            <div className="cmd-results">
              {filteredCommands.length === 0 ? (
                <div className="cmd-row">No matching commands.</div>
              ) : (
                filteredCommands.map((cmd, idx) => (
                  <button
                    key={cmd.label}
                    type="button"
                    className={`cmd-row${idx === cmdIndex ? ' is-selected' : ''}`}
                    onClick={() => {
                      cmd.run();
                      setCmdOpen(false);
                    }}
                  >
                    <span>{cmd.label}</span>
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                      {cmd.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
