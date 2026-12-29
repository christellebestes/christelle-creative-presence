import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import photoUrl from "@/assets/christelle-bestes-portrait.jpg";

const NAME = "Christelle Bestes";
const EMAIL = "christellebestes@gmail.com";
const WHATSAPP_DISPLAY = "+63 951 267 3553";
const WHATSAPP_LINK = "https://wa.me/639512673553";
const TITLE = "Christelle Bestes · Full Cycle Bookkeeper";
const DESCRIPTION =
  "Three years of full cycle bookkeeping across five industries. QuickBooks Online, Gusto, AppFolio, Shopify, Stripe and DecoNetwork, with every month closed on schedule.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { n: "3+", k: "Years of full cycle work" },
  { n: "5+", k: "Industries covered" },
  { n: "5", k: "Client accounts handled" },
  { n: "4", k: "Sales platforms reconciled" },
];

const record = [
  {
    date: "JUL 2023 → AUG 2026",
    role: "Full Cycle Bookkeeper",
    org: "SignAI",
    versus: "closed & reconciled",
    industries: [
      "Apparel and e-commerce",
      "Construction",
      "Cleaning and services",
      "AI and technology",
      "Multi entity groups",
    ],
    points: [
      "Handled the complete bookkeeping cycle in QuickBooks Online for the client accounts SignAI assigned to me: bank feeds categorized every day, accounts reconciled every week, customer invoices sent, and vendor bills processed.",
      "Processed biweekly, semi monthly, and monthly payroll for several clients side by side, with US payroll in Gusto and Canadian payroll alongside it, and no missed deadlines.",
      "Kept up with Canadian payroll requirements: submitted CRA remittances, prepared T4s, and issued Records of Employment whenever they were needed.",
      "Checked employee records, pay rates, and statutory deductions on a regular basis so the data stayed accurate in every account.",
      "Tied out online orders and payments from DecoNetwork, Shopify, and Stripe with a gross up approach: full gross revenue recorded from Undeposited Funds, with processing fees offset in one negative line.",
      "Paired orders between two separate numbering systems by comparing customer name, date, and invoice number whenever the order IDs did not match.",
      "Looked after California sales tax (CDTFA), keeping destination based calculations correct and the quarterly filing figures prepared in advance.",
      "Matched and coded transactions, reconciled bank accounts, and cleared every open item across multiple entities.",
      "Tidied the chart of accounts, removed duplicates, reviewed the balance sheet and P&L, and fixed posting errors found during the books review.",
      "Prepared and reviewed the monthly financial statements, reconciling balance sheet and profit and loss accounts so the reports could be trusted.",
    ],
  },
];

const accounts = [
  ["1000", "Bank and Credit Card Reconciliation", "Each account matched to its statement every single month, never saved up for year end.", "balanced"],
  ["1100", "Accounts Receivable", "Invoices out on time, payments followed up, and an aging report that makes sense at a glance.", "current"],
  ["2000", "Accounts Payable", "Bills recorded, coded to the right place, and scheduled so no vendor is paid twice.", "scheduled"],
  ["2100", "Sales Tax Payable", "California CDTFA, destination based. Filing figures prepared before the quarter closes.", "filed"],
  ["2200", "Payroll and Remittances", "US payroll in Gusto, Canadian remittances, T4s, and Records of Employment for several clients at once.", "remitted"],
  ["3000", "Month End Close", "Reconciled, reviewed, and reported, with the steps documented so they can be repeated.", "closed"],
  ["4000", "Revenue Across Platforms", "Shopify, Stripe, DecoNetwork, and Amazon brought together with the gross up method.", "matched"],
  ["5000", "Inventory and Cost of Goods Sold", "Inventory checked against what really shipped and what really sold.", "tied"],
  ["6000", "Process and Documentation", "Written procedures and checklists, so there is less retyping and fewer mistakes.", "built"],
] as const;

const beforeAfter = [
  ["Uncategorized transactions", "247", "0"],
  ["Duplicate entries", "18", "0"],
  ["Accounts unreconciled", "6", "0"],
  ["Undeposited funds sitting", "$41,208", "cleared"],
  ["Payments applied to orders", "partial", "100%"],
  ["Balance sheet", "does not tie", "ties"],
] as const;

const steps = [
  ["Categorize", "The bank feed is cleared every day, so nothing waits around long enough to turn into a puzzle."],
  ["Reconcile", "Every bank and card account is matched to its statement. Platform payouts are tied to orders and fees are offset correctly."],
  ["Review", "The balance sheet and P&L are read line by line. Duplicates go, and the chart of accounts stays tidy."],
  ["Report", "Statements go out, anything unusual is raised early, and tax figures are ready before filing opens."],
] as const;

const nums = [
  ["5+", "Industries with clean books: apparel, construction, cleaning, AI tech, and multi entity."],
  ["4", "Sales platforms brought into one revenue line: Shopify, Stripe, DecoNetwork, Amazon."],
  ["2", "Countries of payroll kept compliant: the United States and Canada."],
] as const;

function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  // "done" is what the server renders, so the table is complete without JavaScript.
  const [phase, setPhase] = useState<"done" | "waiting" | "playing">("done");

  useEffect(() => {
    const table = ref.current;
    if (!table) return;
    setPhase("waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        // Rewind only once fully out of view, so the replay never jumps on screen.
        if (!entry.isIntersecting) setPhase("waiting");
        else if (entry.intersectionRatio >= 0.39) setPhase("playing");
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(table);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="compare" ref={ref} data-phase={phase}>
      <div className="cmp-row cmp-head">
        <span>Example file</span>
        <span>As received</span>
        <span>As returned</span>
      </div>
      {beforeAfter.map(([k, before, after], i) => (
        <div className="cmp-row" key={k} style={{ "--row": i } as CSSProperties}>
          <span className="k">{k}</span>
          <span className="was">
            <span>{before}</span>
          </span>
          <span className="now">{after}</span>
        </div>
      ))}
    </div>
  );
}

function Index() {
  return (
    <div className="pf">
      <div className="topbar">
        <div className="topbar-in">
          <a href="#top" className="brand">
            <span className="brand-mark">CB</span>
            <span className="brand-name">{NAME}</span>
          </a>
          <nav className="nav">
            <a href="#record">Experience</a>
            <a href="#services">Services</a>
            <a href="#results">Results</a>
            <a href="#process">Process</a>
          </nav>
          <a href="#contact" className="btn btn-primary btn-sm">
            Let's talk
          </a>
        </div>
      </div>

      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="arch">
            <div className="arch-ring" />
            <div className="arch-photo">
              <img src={photoUrl} alt={NAME} width={1024} height={1535} fetchPriority="high" />
            </div>
            <div className="badge">
              <span className="badge-n">3</span>
              <span className="badge-k">
                years of
                <br />
                full cycle work
              </span>
            </div>
          </div>

          <div className="hero-copy">
            <div className="eyebrow">Full Cycle Bookkeeper · Five Industries</div>
            <h1>
              Books you never have to <em>double check.</em>
            </h1>
            <p>
              Three years of full cycle bookkeeping across five industries, working in QuickBooks
              Online, Gusto, AppFolio, Shopify, Stripe and DecoNetwork. Every month is closed on
              schedule, and the steps are documented so anyone can pick them up.
            </p>
            <div className="cta-row">
              <a href="#contact" className="btn btn-primary">
                <span>Let's talk</span>
                <span className="arw">→</span>
              </a>
              <a href="#record" className="btn btn-ghost">
                View my experience
              </a>
            </div>
            <ul className="ticks">
              <li>Accounts reconciled</li>
              <li>Month end on time</li>
              <li>Balance sheet ties</li>
            </ul>
          </div>
        </div>

        <div className="wrap">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.k}>
                <span className="n">{s.n}</span>
                <span className="k">{s.k}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="statement">
        <div className="wrap">
          <div className="eyebrow">Who I can help</div>
          <p className="quote">
            You need someone dependable, and books that are <em>finished every month.</em>
          </p>
          <p className="lede">
            I manage the whole cycle on my own, keep US and Canadian payroll in line with the rules,
            bring four sales platforms together, and leave clear notes behind. The sections below
            show how.
          </p>
        </div>
      </section>

      <section id="record">
        <div className="wrap sec">
          <div className="sec-side">
            <span className="sec-no">01</span>
            <div className="eyebrow">Work experience</div>
            <h2>My experience.</h2>
            <p className="lede">
              Three years with SignAI, five client accounts, and one steady goal: each month finished properly and on
              time.
            </p>
          </div>
          <div className="sec-main">
            {record.map((r) => (
              <article className="job" key={r.org}>
                <div className="job-head">
                  <div>
                    <h3>{r.role}</h3>
                    <div className="org">{r.org}</div>
                  </div>
                  <div className="job-meta">
                    <span className="date">{r.date}</span>
                    <span className="versus">{r.versus}</span>
                  </div>
                </div>
                <div className="job-label">Industries I supported through SignAI</div>
                <div className="clients">
                  {r.industries.map((name) => (
                    <div className="client" key={name}>
                      <span className="cn">{name}</span>
                    </div>
                  ))}
                </div>
                <p className="job-note">
                  All client work was done as part of the SignAI team. Client names stay
                  confidential.
                </p>
                <div className="job-label">What I handled</div>
                <ol className="points">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="tint">
        <div className="wrap sec">
          <div className="sec-side">
            <span className="sec-no">02</span>
            <div className="eyebrow">Services</div>
            <h2>The work I do, listed like a chart of accounts.</h2>
            <p className="lede">
              A list of software says very little. Here is the actual work, laid out the way it
              shows up in your books.
            </p>
          </div>
          <div className="sec-main cards">
            {accounts.map(([code, name, hint, bal]) => (
              <div className="card" key={code}>
                <div className="card-top">
                  <span className="code">{code}</span>
                  <span className="bal">{bal}</span>
                </div>
                <h3>{name}</h3>
                <p>{hint}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="results">
        <div className="wrap sec">
          <div className="sec-side">
            <span className="sec-no">03</span>
            <div className="eyebrow">Before and after</div>
            <h2>Client files stay private. This is what the change looks like.</h2>
            <p className="lede">
              I can't share a real client's books. What I can share is an example of the difference
              between how books often look when they arrive and how they look when I return them.
            </p>
          </div>
          <div className="sec-main">
            <BeforeAfter />
          </div>
        </div>
      </section>

      <section id="process" className="tint">
        <div className="wrap">
          <div className="center-head">
            <span className="sec-no">04</span>
            <div className="eyebrow">How I work</div>
            <h2>The same four steps, every month.</h2>
            <p className="lede">
              Each month end follows one routine. A steady process is more reliable than a last
              minute rush.
            </p>
          </div>
          <div className="track">
            {steps.map(([title, body], i) => (
              <div className="step" key={title}>
                <span className="idx">{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="eyebrow">At a glance</div>
          <h2>Three numbers that sum it up.</h2>
          <div className="nums">
            {nums.map(([big, cap]) => (
              <div className="num" key={cap}>
                <span className="big">{big}</span>
                <div className="cap">{cap}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap contact-grid">
          <div>
            <div className="eyebrow">Available for full time work</div>
            <h2>
              Hand me the books.
              <br />
              <em>Consider them handled.</em>
            </h2>
            <p>
              I work remotely, adjust to your time zone, and can take over a month end from start
              to finish right away. I'm glad to explain anything on this page in more detail.
            </p>
            <div className="cta-row">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                <span>Send me an email</span>
                <span className="arw">→</span>
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-ghost">
                Message on WhatsApp
              </a>
            </div>
          </div>
          <div className="contact-list">
            <a className="c-item" href={`mailto:${EMAIL}`}>
              <span className="lab">Email</span>
              <span className="vv">{EMAIL}</span>
            </a>
            <a className="c-item" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <span className="lab">WhatsApp</span>
              <span className="vv">{WHATSAPP_DISPLAY}</span>
            </a>
            <div className="c-item">
              <span className="lab">Based in</span>
              <span className="vv">Cagayan de Oro, Philippines</span>
            </div>
          </div>
        </div>
        <footer className="wrap">
          <span>{NAME} · Full Cycle Bookkeeper</span>
          <span>QuickBooks Online · Gusto · AppFolio · Shopify · Stripe</span>
        </footer>
      </section>
    </div>
  );
}
