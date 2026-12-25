import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

import photo from "@/assets/christelle-bestes.png.asset.json";

const NAME = "Christelle Bestes";
const EMAIL = "christellebestes@gmail.com";
const WHATSAPP_DISPLAY = "+63 951 267 3553";
const WHATSAPP_LINK = "https://wa.me/639512673553";
const TITLE = "Christelle Bestes · Full Cycle Bookkeeper";
const DESCRIPTION =
  "Six years across five industries. QuickBooks Online, Gusto, AppFolio, Shopify, Stripe and DecoNetwork. The month closed on time, every time.";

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
  { n: "6+", k: "Years full cycle" },
  { n: "5+", k: "Industries served" },
  { n: "25", k: "Client accounts" },
  { n: "25", k: "People led and trained" },
];

const record = [
  {
    date: "JUL 2023 → AUG 2026",
    role: "Full Cycle Bookkeeper",
    org: "SignAI Accounting Solutions",
    versus: "closed & reconciled",
    clients:
      "Assigned clients: STR8 SPORTS, Inc. (custom sports apparel, California) · Vacation Alchemist / Empower Your AI (multi entity) · Nova Construction (construction) · Queen Clean (cleaning and service) · Cadre.ai (AI and tech)",
    points: [
      "Owned the full accounting cycle in QuickBooks Online for assigned clients: daily bank feed categorization, weekly reconciliations, AR invoicing, and AP bill processing.",
      "Ran biweekly, semi monthly, and monthly payroll for multiple clients at once, covering US payroll in Gusto and Canadian payroll, hitting every deadline without errors.",
      "Stayed current with Canadian payroll rules: filed CRA remittances, prepared T4s, and issued Records of Employment as needed.",
      "Audited employee records, wage rates, and statutory deductions regularly to keep data clean across all accounts.",
      "Reconciled e commerce orders and payments across DecoNetwork, Shopify, and Stripe using a gross up method: recording full gross revenue from Undeposited Funds and offsetting processing fees in a single negative line.",
      "Matched orders across two independent numbering systems by cross referencing customer name, date, and invoice number when order IDs did not align.",
      "Handled California sales tax compliance (CDTFA), keeping destination based calculations accurate and quarterly filing data ready.",
      "Matched and categorized transactions, reconciled banks, and cleared all unresolved transactions across multiple entities.",
      "Cleaned up the chart of accounts, removed duplicate entries, reviewed the balance sheet and P&L, and corrected posting errors flagged during the books review.",
      "Prepared and reviewed monthly financial statements, reconciling balance sheet and profit and loss accounts so reporting stayed accurate.",
    ],
  },
  {
    date: "JUL 2022 → JUL 2023",
    role: "Financial Executive Assistant & Automation Consultant",
    org: "Global Sem Partners",
    versus: "manual work removed",
    clients: null,
    points: [
      "Processed full cycle payroll in Gusto, keeping disbursements accurate and within budget every pay period.",
      "Reconciled financial records monthly: tracked expenses, receipts, and project budgets so reporting stayed clean.",
      "Flagged budget variances and cost overruns to leadership before they became problems.",
      "Built N8N and Make.com workflows that cut manual data entry time and sped up financial reporting.",
    ],
  },
  {
    date: "APR 2020 → JUL 2022",
    role: "Team Leader & Accounts Manager",
    org: "Outsource Access",
    versus: "25 people, 25 accounts",
    clients: null,
    points: [
      "Led a team of 25 VAs across 25 client accounts, communicating with clients weekly.",
      "Trained and mentored 25 VAs through structured onboarding and clear handoffs.",
      "Oversaw budgets and resource allocation, built SOPs for onboarding and financial reporting, and ensured HIPAA and NDA compliance throughout.",
    ],
  },
];

const accounts = [
  ["1000", "Bank and Credit Card Reconciliation", "Every account tied out, every month, not once a year in a panic.", "balanced"],
  ["1100", "Accounts Receivable", "Invoicing, collections, and an aging report you can actually read.", "current"],
  ["2000", "Accounts Payable", "Bills entered, coded correctly, scheduled so nothing gets paid twice.", "scheduled"],
  ["2100", "Sales Tax Payable", "California CDTFA, destination based. Quarterly filings ready before the quarter ends.", "filed"],
  ["2200", "Payroll and Remittances", "US payroll in Gusto, Canadian remittances, T4s, Records of Employment. Multi client, no misses.", "remitted"],
  ["3000", "Month End Close", "Reconciled, reviewed, reported. Then written down so it repeats.", "closed"],
  ["4000", "Revenue Across Platforms", "Shopify, Stripe, DecoNetwork, Amazon. The gross up method, applied properly.", "matched"],
  ["5000", "Inventory and Cost of Goods Sold", "Inventory reconciled against what actually shipped and what actually sold.", "tied"],
  ["6000", "Process and Automation", "N8N and Make.com workflows, SOPs, onboarding checklists. Less typing, fewer errors.", "built"],
  ["7000", "Executive Support", "Calendar, email, and day to day operations for founders who want the books and the inbox both handled.", "offered"],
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
  ["Categorize", "Bank feed cleared daily, not monthly. Nothing sits in suspense long enough to become a question."],
  ["Reconcile", "Every bank and card account tied to the statement. Platform payouts matched to orders, fees offset properly."],
  ["Review", "Balance sheet and P&L checked line by line. Duplicates removed, chart of accounts kept clean."],
  ["Report", "Statements delivered, variances flagged early, tax data ready before the filing window opens."],
] as const;

const nums = [
  ["5+", "Industries kept clean: apparel, construction, cleaning, AI tech, and multi entity."],
  ["4", "Platforms reconciled into one clean revenue line: Shopify, Stripe, DecoNetwork, Amazon."],
  ["2", "Certifications on file: QuickBooks Online Advanced Training and PVEA."],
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
            <div className="eyebrow">Six Years · Five Industries</div>
            <h1>
              The bookkeeper
              <br />
              you stop <em>checking.</em>
            </h1>
            <p>
              Six years across five industries. QuickBooks Online, Gusto, AppFolio, Shopify, Stripe
              and DecoNetwork. I close the month on time, on my own, and I write down how I did it
              so the next person can follow.
            </p>
            <div className="cta-row">
              <a href="#contact" className="btn btn-primary">
                <span>Talk to me</span>
                <span className="arw">→</span>
              </a>
              <a href="#record" className="btn btn-ghost">
                <span>See the record</span>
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
              <span className="lbl">Status</span>
              <span className="val">Reconciled</span>
            </div>
            <div className="chip c2">
              <span className="dot" />
              <span className="lbl">Close</span>
              <span className="val">Day 5</span>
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
          <div className="eyebrow">Who this is for</div>
          <h2>
            You have a seat to fill,
            <br />
            and a close that has to land every month.
          </h2>
          <p className="lede">
            I already run a full cycle alone, keep US and Canadian payroll compliant, reconcile four
            platforms, and document the process on the way out. That is the pitch. The rest of this
            page is the proof.
          </p>
        </div>
      </section>

      <section id="record" style={{ background: "var(--paper-2)" }}>
        <div className="wrap">
          <div className="eyebrow">Statement of experience</div>
          <h2>The record.</h2>
          <p className="lede">
            Three roles, six years, one throughline: the month gets closed and it gets closed
            correctly. Open any line to read the detail.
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
          <div className="eyebrow">Chart of accounts</div>
          <h2>
            What I actually do,
            <br />
            coded the way it gets coded in the file.
          </h2>
          <p className="lede">
            Anyone can list software. This is the work, arranged the way it lands in your books.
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
          <div className="eyebrow">The only proof that matters</div>
          <h2>
            Client books are confidential.
            <br />
            So here is the shape of the problem instead.
          </h2>
          <p className="lede">
            I cannot show you a client file. What I can show you is the gap between the state a set
            of books is usually in and the state it is in when I hand it back. Drag the handle.
          </p>
          <div className="demo-wrap">
            <div className="demo-frame" style={{ "--cut": `${cut}%` } as CSSProperties}>
              <div className="demo-layer messy">
                <div className="dl-head">
                  <span>Before</span>
                  <span>as found</span>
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
                  <span>as delivered</span>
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
              <span className="end">Messy</span>
              <input
                type="range"
                min={0}
                max={100}
                value={cut}
                onChange={(e) => setCut(Number(e.target.value))}
                aria-label="Reveal clean books"
              />
              <span className="end">Clean</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">A month in my hands</div>
          <h2>Not a mystery. A sequence.</h2>
          <p className="lede">
            Every close I run follows the same four moves. That is the point. Predictable beats
            heroic.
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
          <div className="eyebrow">The ledger, summarised</div>
          <h2>Three lines I would put in front of anyone.</h2>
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
              <span>Open to full time roles</span>
            </div>
            <h2>
              Give me the seat.
              <br />
              You will stop checking it.
            </h2>
            <p>
              Remote, flexible across time zones, and comfortable owning a close end to end from day
              one. Happy to walk through any line on this page in detail.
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
                <span>Get in touch</span>
                <span className="arw">→</span>
              </a>
              <a href="#record" className="btn btn-ghost">
                Read the record again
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
