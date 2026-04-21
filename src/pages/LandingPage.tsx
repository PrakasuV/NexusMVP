import { useNavigate } from 'react-router-dom';
import {
  Zap,
  Target,
  Layers,
  BarChart3,
  ArrowRight,
  Lightbulb,
  Shield,
  Rocket,
  CheckCircle2,
  Sparkles,
  GitBranch,
  TrendingUp,
} from 'lucide-react';
import styles from './LandingPage.module.css';

const STAGES = [
  { icon: <Lightbulb size={22} />, title: 'Idea', desc: 'Define your product concept & target users' },
  { icon: <Target size={22} />, title: 'Problem', desc: 'Validate the core problem you solve' },
  { icon: <Shield size={22} />, title: 'Assumptions', desc: 'Map and test critical assumptions' },
  { icon: <Layers size={22} />, title: 'Features', desc: 'Build & manage your feature backlog' },
  { icon: <BarChart3 size={22} />, title: 'Prioritize', desc: 'Score & rank features by impact' },
  { icon: <Sparkles size={22} />, title: 'MVP Scope', desc: 'Generate your minimum viable product' },
  { icon: <GitBranch size={22} />, title: 'Sprint Plan', desc: 'Organize work into actionable sprints' },
  { icon: <TrendingUp size={22} />, title: 'Feedback', desc: 'Measure adoption & satisfaction' },
  { icon: <Rocket size={22} />, title: 'Decision', desc: 'Scale, pivot, iterate or stop' },
];

const BENEFITS = [
  { title: 'Structured Workflow', desc: 'Move from idea to decision through a proven 9-stage framework.' },
  { title: 'Data-Driven Decisions', desc: 'Prioritize features with quantifiable scoring, not gut feeling.' },
  { title: 'Team Alignment', desc: 'Keep stakeholders aligned with shared boards and real-time progress.' },
  { title: 'Ship Faster', desc: 'Reduce time-to-MVP by eliminating scope creep and analysis paralysis.' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      {/* ── NAV ── */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <Zap size={20} />
            </div>
            <span className={styles.logoText}>Nexus</span>
          </div>
          <div className={styles.navLinks}>
            <button className={styles.navBtn} onClick={() => navigate('/login')}>
              Log in
            </button>
            <button className={styles.navBtnPrimary} onClick={() => navigate('/register')}>
              Start Free Project
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} />
            <span>MVP Framework for Product Teams</span>
          </div>
          <h1 className={styles.heroTitle}>
            From <span className={styles.heroAccent}>Idea</span> to{' '}
            <span className={styles.heroAccent}>Product</span>
            <br />
            in Record Time
          </h1>
          <p className={styles.heroSub}>
            Nexus is the structured product development workspace that guides your team
            from initial concept through MVP launch to data-driven product decisions.
          </p>
          <div className={styles.heroCtas}>
            <button className={styles.ctaPrimary} onClick={() => navigate('/register')}>
              Start Free Project
              <ArrowRight size={18} />
            </button>
            <button className={styles.ctaSecondary} onClick={() => navigate('/login')}>
              Log in
            </button>
          </div>
        </div>

        {/* Floating UI Preview */}
        <div className={styles.heroPreview}>
          <div className={styles.previewWindow}>
            <div className={styles.previewTitlebar}>
              <div className={styles.previewDots}>
                <span /><span /><span />
              </div>
              <span className={styles.previewLabel}>Nexus Workspace</span>
            </div>
            <div className={styles.previewBody}>
              <div className={styles.previewSidebar}>
                {['Projects', 'Boards', 'Framework', 'Feedback'].map((item) => (
                  <div key={item} className={styles.previewSideItem}>{item}</div>
                ))}
              </div>
              <div className={styles.previewMain}>
                <div className={styles.previewCards}>
                  {['Must Have', 'Should Have', 'Could Have'].map((col, i) => (
                    <div key={col} className={styles.previewCol}>
                      <div className={styles.previewColHeader}>{col}</div>
                      {Array.from({ length: 3 - i }).map((_, j) => (
                        <div key={j} className={styles.previewCard} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS NEXUS ── */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>What is Nexus?</div>
          <h2 className={styles.sectionTitle}>
            A Jira-style workspace<br />built for product discovery
          </h2>
          <p className={styles.sectionDesc}>
            Nexus combines structured product frameworks with the board-based workflow
            you already know. Create projects, manage features as issues, plan sprints,
            and make data-driven product decisions — all in one workspace.
          </p>
        </div>
      </section>

      {/* ── FRAMEWORK STAGES ── */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>The 9-Stage Framework</div>
          <h2 className={styles.sectionTitle}>
            A proven path from idea to product
          </h2>
          <div className={styles.stagesGrid}>
            {STAGES.map((stage, i) => (
              <div
                key={stage.title}
                className={styles.stageCard}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className={styles.stageNumber}>{String(i + 1).padStart(2, '0')}</div>
                <div className={styles.stageIcon}>{stage.icon}</div>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageDesc}>{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>Why Nexus?</div>
          <h2 className={styles.sectionTitle}>
            Ship the right product,<br />not just any product
          </h2>
          <div className={styles.benefitsGrid}>
            {BENEFITS.map((b, i) => (
              <div key={i} className={styles.benefitCard}>
                <CheckCircle2 size={20} className={styles.benefitIcon} />
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitDesc}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaGlow} />
        <h2 className={styles.ctaTitle}>
          Ready to build your MVP?
        </h2>
        <p className={styles.ctaSub}>
          Start your first project in minutes. No credit card required.
        </p>
        <button className={styles.ctaPrimary} onClick={() => navigate('/register')}>
          Start Free Project
          <ArrowRight size={18} />
        </button>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <Zap size={16} />
            </div>
            <span className={styles.logoText}>Nexus</span>
          </div>
          <span className={styles.footerCopy}>
            © 2026 Nexus MVP Framework. Built for product teams.
          </span>
        </div>
      </footer>
    </div>
  );
}
