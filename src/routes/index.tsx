import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

import photo from "@/assets/christelle-bestes.png.asset.json";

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
    org: "SignAI Accounting Solutions",
    versus: "closed & reconciled",
    clients:
      "Clients I worked on: STR8 SPORTS, Inc. (custom sports apparel, California) · Vacation Alchemist / Empower Your AI (multi entity) · Nova Construction (construction) · Queen Clean (cleaning and service) · Cadre.ai (AI and tech)",
    points: [
      "Handled the complete bookkeeping cycle in QuickBooks Online for each client: bank feeds categorized every day, accounts reconciled every week, customer invoices sent, and vendor bills processed.",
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

function Index() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState(42);

  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${(x * 13).toFixed(2)}deg) rotateX(${(-y * 13).toFixed(2)}deg) translateZ(26px)`;
  };
  const untilt = () => {
    if (portraitRef.current) {
      portraitRef.current.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0px)";
    }
  };

  return (
    <div className="pf">
      <div className="topbar">
        <div className="topbar-in">
          <div className="brand">
            <div className="brand-mark">CB</div>
            <div>
              <div className="brand-name">{NAME}</div>
              <div className="brand-sub">Full Cycle Bookkeeper</div>
            </div>
          </div>
          <div className="top-contact">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </div>

      <header className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Three Years · Five Industries</div>
            <h1>
              Books you never
              <br />
              have to <em>double check.</em>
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
                <span>View my experience</span>
              </a>
            </div>
          </div>

          <div className="stage" onMouseMove={tilt} onMouseLeave={untilt}>
            <div className="portrait" ref={portraitRef}>
              <div className="backcard b2" />
              <div className="backcard b1" />
              <div className="plate">
                <img src={photo.url} alt={NAME} fetchPriority="high" />
              </div>
            </div>
            <div className="chip c1">
              <span className="dot" />
              <span className="lbl">Accounts</span>
              <span className="val">Reconciled</span>
            </div>
            <div className="chip c2">
              <span className="dot" />
              <span className="lbl">Month end</span>
              <span className="val">On time</span>
            </div>
            <div className="chip c3">
              <span className="dot" />
              <span className="lbl">Balance sheet</span>
              <span className="val">Ties</span>
            </div>
          </div>
        </div>
      </header>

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

      <section>
        <div className="wrap">
          <div className="eyebrow">Who I can help</div>
          <h2>
            You need someone dependable,
            <br />
            and books that are finished every month.
          </h2>
          <p className="lede">
            I manage the whole cycle on my own, keep US and Canadian payroll in line with the rules,
            bring four sales platforms together, and leave clear notes behind. The sections below
            show how.
          </p>
        </div>
      </section>

      <section id="record" style={{ background: "var(--paper-2)" }}>
        <div className="wrap">
          <div className="eyebrow">Work experience</div>
          <h2>My experience.</h2>
          <p className="lede">
            Three years, five clients, and one steady goal: each month finished properly and on
            time. Open the entry to see the details.
          </p>
          <div className="ledger">
            {record.map((r, i) => (
              <details className="entry" key={r.org} open={i === 0}>
                <summary>
                  <span className="date">{r.date}</span>
                  <span className="role">
                    {r.role}
                    <span className="org">{r.org}</span>
                  </span>
                  <span className="versus">{r.versus}</span>
                </summary>
                <div className="entry-body">
                  {r.clients ? <div className="clients">{r.clients}</div> : null}
                  <ul>
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">Services</div>
          <h2>
            The work I do,
            <br />
            listed like a chart of accounts.
          </h2>
          <p className="lede">
            A list of software says very little. Here is the actual work, laid out the way it shows
            up in your books.
          </p>
          <div className="coa">
            {accounts.map(([code, name, hint, bal]) => (
              <div className="acc" key={code}>
                <span className="code">{code}</span>
                <span className="nm">
                  {name}
                  <span className="hint">{hint}</span>
                </span>
                <span className="bal">{bal}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--paper-2)" }}>
        <div className="wrap">
          <div className="eyebrow">Before and after</div>
          <h2>
            Client files stay private.
            <br />
            This is what the change looks like.
          </h2>
          <p className="lede">
            I can't share a real client's books. What I can share is an example of the difference
            between how books often look when they arrive and how they look when I return them.
            Slide the handle to compare.
          </p>
          <div className="demo-wrap">
            <div className="demo-frame" style={{ "--cut": `${cut}%` } as CSSProperties}>
              <div className="demo-layer messy">
                <div className="dl-head">
                  <span>Before</span>
                  <span>as received</span>
                </div>
                {beforeAfter.map(([k, before]) => (
                  <div className="dl-row" key={k}>
                    <span className="k">{k}</span>
                    <span className="v">{before}</span>
                  </div>
                ))}
              </div>
              <div className="demo-layer clean">
                <div className="dl-head">
                  <span>After</span>
                  <span>as returned</span>
                </div>
                {beforeAfter.map(([k, , after]) => (
                  <div className="dl-row" key={k}>
                    <span className="k">{k}</span>
                    <span className="v">{after}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="slider-ui">
              <span className="end">Before</span>
              <input
                type="range"
                min={0}
                max={100}
                value={cut}
                onChange={(e) => setCut(Number(e.target.value))}
                aria-label="Reveal clean books"
              />
              <span className="end">After</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">How I work</div>
          <h2>The same four steps, every month.</h2>
          <p className="lede">
            Each month end follows one routine. A steady process is more reliable than a last
            minute rush.
          </p>
          <div className="close-flow">
            {steps.map(([title, body], i) => (
              <div className="step" key={title}>
                <span className="idx">STEP 0{i + 1}</span>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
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

      <div className="wrap">
        <section className="contact" id="contact">
          <div className="contact-inner">
            <div className="eyebrow">
              <span>Available for full time work</span>
            </div>
            <h2>
              Hand me the books.
              <br />
              Consider them handled.
            </h2>
            <p>
              I work remotely, adjust to your time zone, and can take over a month end from start
              to finish right away. I'm glad to explain anything on this page in more detail.
            </p>
            <div className="contact-rows">
              <div className="c-item">
                <span className="lab">Email</span>
                <span className="vv">
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </span>
              </div>
              <div className="c-item">
                <span className="lab">WhatsApp</span>
                <span className="vv">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                    {WHATSAPP_DISPLAY}
                  </a>
                </span>
              </div>
              <div className="c-item">
                <span className="lab">Based in</span>
                <span className="vv">Cagayan de Oro, Philippines</span>
              </div>
            </div>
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
        </section>
      </div>

      <footer className="wrap">
        <span>{NAME} · Full Cycle Bookkeeper</span>
        <span>QuickBooks Online · Gusto · AppFolio · Shopify · Stripe</span>
      </footer>
    </div>
  );
}
