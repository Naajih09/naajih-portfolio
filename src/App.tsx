import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from 'motion/react'
import NumberFlow from '@number-flow/react'
import { BorderBeam, Marquee, ShimmerButton } from './components/magic'
import { SplitText } from './components/react-bits'
import { MotionToggle } from './components/animate-ui'
import { curves, durations, ease, springs } from './motion-tokens'

// Heavy, below-the-fold / decorative pieces load after first paint.
const SkillsDnd = lazy(() => import('./components/skills-dnd'))
const LiquidGlass = lazy(() => import('liquid-glass-react'))

const stats: Array<[number, string]> = [
  [22, 'Drips Wave issues solved & submitted'],
  [595, 'YouTube views in week one @naajihbiz'],
  [14, 'registered Biyani sellers at launch check'],
  [124, "passing tests in Biyani's suite"],
  [5, 'languages in Biyani (EN · Pidgin · Hausa · Yoruba · Igbo)'],
]

type Project = {
  tag: string; tagClass?: string; title: string; body: React.ReactNode
  chips: string[]; links: Array<[string, string]>; flagship?: boolean
}
const projects: Project[] = [
  {
    tag: 'FLAGSHIP · LIVE', title: 'Biyani', flagship: true,
    body: <><b>Run your business. Know your money.</b> Invoices, payment links, receipts, books, stock and profit for small businesses — part-payment tracking, debt reminders in 5 languages, reorder alerts and a receipt-approval queue. KYB verification gates public sharing; Biyani never holds sellers' money.</>,
    chips: ['TypeScript', 'Supabase/Postgres', 'PWA', 'Resend + Zoho'],
    links: [['biyani.com.ng ↗', 'https://biyani.com.ng'], ['GitHub ↗', 'https://github.com/Naajih09/biyani'], ['Product Hunt ↗', 'https://www.producthunt.com/products/biyani?launch=biyani']],
  },
  {
    tag: 'CLIENT SYSTEM · PRODUCTION', tagClass: 'navy', title: 'Al-Irshaad Academy',
    body: <>Complete school management system holding real student data: students, guardians, staff, classes, timetable, attendance, scores, QR-verified report cards, fees/invoices/receipts, admissions, messaging, MFA, Arabic/RTL and a public website. Role-based access for six roles, audit trail, encrypted restricted fields, verified backup + restore drill.</>,
    chips: ['React/Vite', 'Node/Express', 'Prisma', 'RBAC', 'NDPA 2023'],
    links: [['Live site ↗', 'https://al-irshaad-academy-ten.vercel.app']],
  },
  {
    tag: 'PLATFORM · EARLY ACCESS', title: 'NaajihBiz',
    body: <><b>Enabling Ethical Business Growth.</b> B2B networking and pitch platform plus a learning academy, open to everyone, with ethical standards underneath. Daily faceless content across Instagram, YouTube, TikTok, X and LinkedIn — 595 views and 4 new subscribers in week one.</>,
    chips: ['React', 'TypeScript', 'Vercel'],
    links: [['Early access ↗', 'https://naajihplatform-user-web-3y9z.vercel.app/'], ['GitHub ↗', 'https://github.com/Naajih09/Naajihplatform']],
  },
  {
    tag: 'TOOL · LIVE', tagClass: 'gold', title: 'Honest CV Tailor',
    body: <>Paste your CV and a job description; get an honest keyword-match score that <b>never invents experience</b>. Nigerian CV clean-up checks, application tracker, browser-only privacy, one-off ₦2,500 ATS PDF — no subscription trap.</>,
    chips: ['Vanilla JS', 'PWA offline', 'Deterministic matcher'],
    links: [['honest-cv-tailor.vercel.app ↗', 'https://honest-cv-tailor.vercel.app']],
  },
  {
    tag: 'AI AGENTS · LIVE', tagClass: 'navy', title: 'Verifi & Verifi Memory',
    body: <>Agent verification on Stellar testnet, and governed shared memory for agents — evidence IDs, rejected alternatives, real Meko datapack integration. Submitted to Stellar Hacks and ContextCon.</>,
    chips: ['Stellar', 'Meko', 'TypeScript'],
    links: [['Verifi ↗', 'https://verifi-agent.vercel.app'], ['Verifi Memory ↗', 'https://verifi-memory.vercel.app'], ['GitHub ↗', 'https://github.com/Naajih09/verifi-memory']],
  },
  {
    tag: 'TELECOM · LIVE', title: 'Biyani AT Platform',
    body: <>Business books over Africa's Talking APIs: USSD menus, SMS/WhatsApp debt agent (PAID / TOMORROW / STOP), and a voice trader line in Hausa, Pidgin and English — one ledger behind every channel.</>,
    chips: ['USSD', 'SMS', 'Voice', "Africa's Talking"],
    links: [['Live ↗', 'https://biyani-at-platform.vercel.app'], ['GitHub ↗', 'https://github.com/Naajih09/biyani-at-platform']],
  },
]

const oss: Project[] = [
  {
    tag: 'YC S26 · AKON LABS', title: 'GitNexus PR #4879',
    body: <>Rate-limiting the three heaviest <code>gitnexus serve</code> routes (<code>/api/graph</code>, <code>/api/query</code>, <code>/api/search</code>) for issue #4612 — measured before/after (70×200 → 429 at the limit), 48/48 focused tests passing.</>,
    chips: [], links: [['Pull request ↗', 'https://github.com/abhigyanpatwari/GitNexus/pull/4879']],
  },
  {
    tag: 'DRIPS WAVE', tagClass: 'gold', title: '22 issues, one queue',
    body: <>All 22 assigned Stellar Wave issues solved and submitted; 9 merged at last verified check, 1,350 points. Also preparing maintainer applications for DashDiv-Dev (ajo-ledger, stellar-paylink).</>,
    chips: [], links: [['GitHub profile ↗', 'https://github.com/Naajih09']],
  },
  {
    tag: 'GITHUB', tagClass: 'navy', title: '@Naajih09',
    body: <>Pinned: biyani, Naajihplatform, verifi-agent, biyani-at-platform, verifi-memory. Commits and PRs under my main account; branch + PR per task, merge only on verified green CI.</>,
    chips: [], links: [['github.com/Naajih09 ↗', 'https://github.com/Naajih09']],
  },
]

const hackathons: Array<[string, string, string]> = [
  ['Product Hunt', 'Biyani launch', 'Launched 30 Dec 2026'],
  ['Peerlist Launchpad', 'Biyani', 'Scheduled, Week 2'],
  ['Stellar Hacks (DoraHacks)', 'Verifi — agent verification', 'Submitted, in review'],
  ['ContextCon (HackerEarth)', 'Verifi Memory', 'Submitted, published'],
  ['ForgeHacks (Devpost)', 'Biyani', 'In gallery, 705 projects'],
  ['Twilio (Devpost)', 'Biyani Voice Books', 'Submitted'],
  ['HackQuest BNB Privacy', 'SealedBid NG — sealed supplier bids', 'Built, submitting Jan 2027'],
  ['Open Agentic Web · Cloud9 × JetBrains', 'Agent manifest/auditor · memory slice', 'Built, submitting Jan 2027'],
]

const timeline: Array<[string, string, string]> = [
  ['DEC 2026 — PRESENT', 'Founder, Biyani', 'launched biyani.com.ng, Product Hunt + Peerlist, KYB trust gate, 5 languages, scaling + complaint-mining fixes shipped live.'],
  ['DEC 2026 — PRESENT', 'Founder, NaajihBiz', 'platform early access, daily content engine, SME website clients (₦75k–₦300k), mockup-first outreach.'],
  ['NOV 2026 — PRESENT', 'Lead Developer, Al-Irshaad Academy', 'school system from PRD to production with real student data; Phase 1–2 complete, Phase 3 (learning resources, assignments, tests) next.'],
  ['2026', 'Open source', 'Drips Wave queue cleared (22 issues), GitNexus PR for a YC S26 company, maintainer applications.'],
  ['MAR 2025 — MAR 2029', 'B.Sc. Computer Science, Ahmadu Bello University', '(Distance Learning Centre) — studying while shipping.'],
]

const initialSkills = [
  'React', 'TypeScript', 'Node.js', 'NestJS', 'Express', 'PostgreSQL', 'Prisma',
  'Supabase', 'Tailwind', 'Vercel', 'Render', 'PWA', 'REST APIs', 'RBAC & audit logs',
  'WhatsApp commerce', 'USSD/SMS/Voice', 'Stellar (testnet)', 'SEO',
  'Python (beginner)', 'Rust (exploring)',
]

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: durations.slow, delay, ease: [...curves.outExpo] }}
    >
      {children}
    </motion.div>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [shown, setShown] = useState(0)
  useEffect(() => { if (inView) setShown(value) }, [inView, value])
  return (
    <motion.div
      ref={ref}
      className="stat"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={springs.gentle}
    >
      {/* NumberFlow: rolling digits with aligned symbols, real package. */}
      <b>
        <NumberFlow
          value={shown}
          format={{ useGrouping: true }}
          spinTiming={{ duration: 1100, easing: 'cubic-bezier(0.16,1,0.3,1)' }}
        />
      </b>
      <span>{label}</span>
    </motion.div>
  )
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.08}>
      <motion.article
        className={`card${p.flagship ? ' flagship' : ''}`}
        whileHover={{ y: -4 }}
        transition={springs.snappy}
      >
        {p.flagship && <BorderBeam />}
        <span className={`tag ${p.tagClass ?? ''}`}>{p.tag}</span>
        <h3>{p.title}</h3>
        <p>{p.body}</p>
        {p.chips.length > 0 && (
          <div className="chips">{p.chips.map(c => <span className="chip" key={c}>{c}</span>)}</div>
        )}
        <div className="links">
          {p.links.map(([label, href]) => <a key={href + label} href={href}>{label}</a>)}
        </div>
      </motion.article>
    </Reveal>
  )
}

/** Copy-email micro-interaction (Magic UI style): morphs to a check. */
function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText('biznaajih@gmail.com') } catch { /* clipboard unavailable */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <motion.button type="button" className="btn" onClick={copy} whileTap={{ scale: 0.96 }} transition={springs.snappy}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? 'done' : 'copy'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: durations.fast, ease: [...curves.inOutQuint] }}
        >
          {copied ? '✓ Copied' : 'Copy biznaajih@gmail.com'}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

export default function App() {
  const prefersReduced = useReducedMotion()
  const [motionOn, setMotionOn] = useState(!prefersReduced)
  // Bezier Easing token in action: progress value eased with the shared curve.
  const [scrollPct, setScrollPct] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setScrollPct(max > 0 ? ease.outExpo(Math.min(scrollY / max, 1)) : 0)
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionConfig reducedMotion={motionOn ? 'never' : 'always'}>
      <div className={motionOn ? '' : 'motion-off'}>
        <div className="scroll-progress" style={{ transform: `scaleX(${scrollPct})` }} aria-hidden="true" />
        <header>
          <div className="wrap">
            <nav>
              <a className="logo" href="#">naajih<b>.dev</b></a>
              <div className="links">
                <a href="#work">Work</a><a href="#oss">Open source</a>
                <a href="#hackathons">Hackathons</a><a href="#timeline">Timeline</a>
                <a href="#services">Services</a>
              </div>
              <div className="nav-actions">
                <MotionToggle on={motionOn} onChange={setMotionOn} />
                {/* Liquid Glass, used sparingly: one glass CTA in the nav. */}
                <Suspense fallback={<a className="glass-cta-link" href="mailto:biznaajih@gmail.com">Hire / collaborate</a>}>
                <LiquidGlass
                  overLight
                  displacementScale={42}
                  blurAmount={0.08}
                  saturation={150}
                  elasticity={0.25}
                  cornerRadius={999}
                  padding="0"
                  className="glass-cta"
                >
                  <a className="glass-cta-link" href="mailto:biznaajih@gmail.com">Hire / collaborate</a>
                </LiquidGlass>
                </Suspense>
              </div>
            </nav>
          </div>
        </header>

        <div className="hero">
          <div className="wrap">
            <p className="kicker">// KADUNA, NIGERIA · FULL-STACK DEVELOPER · FOUNDER</p>
            <h1>
              <SplitText text="I build" /> <em><SplitText text="production" /></em>{' '}
              <SplitText text="software for" /> <span className="g"><SplitText text="real businesses." /></span>
            </h1>
            <motion.p
              className="lede"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: durations.slow, delay: 0.45, ease: [...curves.outExpo] }}
            >
              I'm <b>Naajih Siraj</b> — founder of <b>Biyani</b> and <b>NaajihBiz</b>, lead developer
              at <b>Al-Irshaad Academy</b>, and a Computer Science student at Ahmadu Bello University
              (graduating 2029). Mobile-first, real data, no demos: every product below is live and
              used by real people.
            </motion.p>
            <motion.div
              className="cta"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: durations.slow, delay: 0.58, ease: [...curves.outExpo] }}
            >
              <ShimmerButton href="#work">See the work ↓</ShimmerButton>
              <a className="btn" href="https://github.com/Naajih09">GitHub ↗</a>
              <a className="btn" href="https://www.linkedin.com/in/naajih-siraj">LinkedIn ↗</a>
              <a className="btn gold" href="https://biyani.com.ng">Biyani live ↗</a>
              <CopyEmail />
            </motion.div>
            <motion.div
              className="term"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springs.gentle, delay: 0.7 }}
            >
              <span className="c"># whoami</span><br />
              <span className="p">$</span> naajih --stack<br />
              React · TypeScript · Node.js · NestJS · PostgreSQL · Prisma · Supabase · Tailwind · Vercel<br />
              <span className="p">$</span> naajih --now<br />
              Shipping Biyani (invoices, books, stock, profit) · Product Hunt launch · open-source PRs<br />
              <span className="p">$</span> naajih --rule<br />
              "Real, scalable, mobile-first. Hackathons are a launch channel, not the finish line."
            </motion.div>
            <div className="stats">
              {stats.map(([v, l]) => <Stat key={l} value={v} label={l} />)}
            </div>
          </div>
        </div>

        <section id="work">
          <div className="wrap">
            <Reveal><h2>Selected <em>work</em></h2>
            <p className="sub">Products with real users, real data and real constraints — free tiers, Nigerian bank transfers, WhatsApp-first customers.</p></Reveal>
            <div className="grid">{projects.map((p, i) => <Card key={p.title} p={p} i={i} />)}</div>
          </div>
        </section>

        <section id="oss" className="soft">
          <div className="wrap">
            <Reveal><h2>Open source &amp; <em>proof of work</em></h2>
            <p className="sub">I don't start with a résumé either — here's the code.</p></Reveal>
            <div className="grid">{oss.map((p, i) => <Card key={p.title} p={p} i={i} />)}</div>
          </div>
        </section>

        <section id="hackathons">
          <div className="wrap">
            <Reveal><h2>Hackathons &amp; <em>launches</em></h2>
            <p className="sub">Distinct ideas, real integrations, submitted — then kept alive as products.</p></Reveal>
            <Reveal>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Event / platform</th><th>Built</th><th>Status</th></tr></thead>
                  <tbody>
                    {hackathons.map(([a, b, c]) => (
                      <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="timeline" className="amber">
          <div className="wrap">
            <Reveal><h2>Timeline</h2>
            <p className="sub">Founder, lead developer, student — in that order of hours, not importance.</p></Reveal>
            <div className="tl">
              {timeline.map(([when, title, rest], i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <div className="tl-item">
                    <span className="when">{when}</span><br /><b>{title}</b> — {rest}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <Reveal><h2>Skills</h2>
            <p className="sub">What I reach for, and what I'm learning next. Drag the chips to rank my stack your way — keyboard works too (dnd kit).</p></Reveal>
            <Suspense fallback={<div className="chips skills">{initialSkills.map(s => <span className="chip draggable" key={s}>⠿ {s}</span>)}</div>}>
              <SkillsDnd initial={initialSkills} />
            </Suspense>
            <Marquee>
              {initialSkills.slice(0, 10).map(s => <span className="chip" key={s}>{s}</span>)}
            </Marquee>
          </div>
        </section>

        <section id="services" className="soft">
          <div className="wrap">
            <Reveal><h2>Work with <em>me</em></h2>
            <p className="sub">Your business online in 7 days — clean website, priced services, WhatsApp ordering in one tap. 50% to start, 50% on delivery.</p></Reveal>
            <div className="grid">
              {([
                ['STARTER', '', '₦75,000', 'One-page premium site, services + prices, WhatsApp ordering, location & hours.'],
                ['GROWTH · MOST POPULAR', 'gold', '₦150,000', 'Full catalogue, search/filters, cart-to-WhatsApp, policies, SEO basics.'],
                ['PREMIUM', 'navy', '₦300,000', 'Custom build, bookings/payments setup, training, launch support. Care plan ₦25,000/month.'],
              ] as const).map(([tag, cls, price, body], i) => (
                <Reveal key={tag} delay={i * 0.08}>
                  <motion.article className="card" whileHover={{ y: -4 }} transition={springs.snappy}>
                    <span className={`tag ${cls}`}>{tag}</span>
                    <p className="price">{price}</p>
                    <p>{body}</p>
                  </motion.article>
                </Reveal>
              ))}
            </div>
            <p className="after-grid">Remote roles and contract builds welcome too — frontend/full-stack, React/TypeScript.</p>
            <div className="cta">
              <ShimmerButton href="mailto:biznaajih@gmail.com">biznaajih@gmail.com</ShimmerButton>
              <a className="btn" href="https://www.linkedin.com/in/naajih-siraj">LinkedIn ↗</a>
              <a className="btn" href="https://github.com/Naajih09">GitHub ↗</a>
            </div>
          </div>
        </section>

        <footer>
          <div className="wrap">
            <b>Naajih Siraj</b> · Kaduna, Nigeria<br />
            <a href="https://biyani.com.ng">Biyani</a> ·{' '}
            <a href="https://naajihplatform-user-web-3y9z.vercel.app/">NaajihBiz</a> ·{' '}
            <a href="https://github.com/Naajih09">GitHub</a> ·{' '}
            <a href="https://www.linkedin.com/in/naajih-siraj">LinkedIn</a> ·{' '}
            <a href="mailto:biznaajih@gmail.com">biznaajih@gmail.com</a>
            <p className="fine">
              Built mobile-first with real colours and small pill buttons. Motion by Motion springs,
              NumberFlow counters, Magic UI micro-interactions, React Bits SplitText, Animate UI
              toggle, dnd kit sorting, Bezier Easing tokens and one Liquid Glass CTA. No fake stats —
              every number on this page is from a live product or a verified check.
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
