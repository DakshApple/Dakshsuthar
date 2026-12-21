export type RiskLevel = "Low" | "Medium" | "High";

export type TeamTier = "Solo (1 person)" | "2-3 people" | "4+ team";

export type IdeaCategory =
  | "Service + Automation"
  | "Vertical SaaS"
  | "Infrastructure"
  | "Consumer / EdTech";

export type BusinessIdea = {
  num: string;
  id: string;
  title: string;
  tagline: string;
  category: IdeaCategory;
  risk: RiskLevel;
  capital: string;
  capitalLevel: "low" | "medium" | "high";
  timeToRevenue: string;
  speedLevel: "fast" | "medium" | "slow";
  teamFit: string;
  teamTiers: TeamTier[];
  market: string;
  moat: string;
  whatToBuild: string;
  whySuggesting: string;
  whyItWorks: string;
  riskAppetiteNote: string;
  risks: string[];
  first30Days: string;
};

export const AI_IDEAS_2027: BusinessIdea[] = [
  {
    num: "01",
    id: "vernacular-voice-missed-call-recovery",
    title: "Vernacular Voice AI & Missed-Call Recovery for Local Services",
    tagline: "Answer every after-hours and busy-line call in mixed Hindi, Gujarati, or English, qualify the lead, and hand a clean summary to a human.",
    category: "Service + Automation",
    risk: "Low",
    capital: "Low",
    capitalLevel: "low",
    timeToRevenue: "2 to 4 weeks",
    speedLevel: "fast",
    teamFit: "Solo or 2 to 3 person team",
    teamTiers: ["Solo (1 person)", "2-3 people"],
    market: "India + Global",
    moat: "Real call data & instant handoff",
    whatToBuild:
      "Pick one high-ticket service vertical where a single missed call hurts: solar installers, dental clinics, real estate brokers, or HVAC contractors. Build a narrow voice agent that picks up missed and after-hours calls, confirms phone numbers and location, books a callback or site visit, and sends a crisp WhatsApp summary straight to the sales owner.",
    whySuggesting:
      "Generic voice demos sound great in quiet English rooms, then fall apart on noisy 8 kHz phone lines when callers switch languages mid-sentence. Most local businesses do not want to replace their entire front desk. They just want to stop losing warm enquiries that ring after 7 pm or while the receptionist is busy.",
    whyItWorks:
      "The ROI is obvious on day one: recovered enquiries turn directly into booked appointments and closed jobs. Once you wire up per-turn language detection, caller interruption handling, and fast human handoff into the owner's WhatsApp and calendar, switching costs rise sharply. You can start as a managed setup plus monthly retainer, then standardize into a repeatable vertical product.",
    riskAppetiteNote:
      "Best for builders with low risk appetite who want fast cash flow from real businesses before writing months of product code.",
    risks: [
      "Phone latency above one second causes callers to talk over the agent and hang up early.",
      "Poor handoff discipline: if nobody on the client's team calls the qualified lead back quickly, they still blame your system.",
      "Speech errors on local surnames, area names, and spoken numbers can break trust unless you repeat details back clearly.",
    ],
    first30Days:
      "Walk into 10 local solar, dental, or real estate offices, record how many after-hours calls go unanswered, and ship one working test line trained on their exact FAQ and language mix.",
  },
  {
    num: "02",
    id: "whatsapp-agentic-sales-order-ops",
    title: "WhatsApp-First Agentic Sales & Order Ops for SMBs",
    tagline: "Turn messy inbound WhatsApp chats into structured orders, catalog quotes, scheduled slots, and CRM updates without robotic menu trees.",
    category: "Service + Automation",
    risk: "Low",
    capital: "Low",
    capitalLevel: "low",
    timeToRevenue: "2 to 3 weeks",
    speedLevel: "fast",
    teamFit: "Solo or small agency",
    teamTiers: ["Solo (1 person)", "2-3 people"],
    market: "India + Emerging Markets",
    moat: "Deep catalog, CRM & payment sync",
    whatToBuild:
      "Build a WhatsApp Business API operator for one repeat-enquiry sector such as showrooms, D2C brands, coaching institutes, or regional distributors. Instead of forcing buyers to press 1 or 2, the agent answers natural questions, sends the right PDF catalog or pricing sheet, collects order or visit details, generates payment links, and logs every row into Zoho, HubSpot, or Google Sheets.",
    whySuggesting:
      "Indian buyers rarely fill out email forms or log into client portals. Commerce happens inside WhatsApp, yet most businesses still handle Instagram and ad leads manually through overburdened staff. Static button trees feel cold and fail the moment a customer asks a follow-up question in Hinglish.",
    whyItWorks:
      "The buyer already pays for ads that fill their inbox, so improving reply speed and follow-up directly increases sales from existing demand. Setup fees plus monthly maintenance retainers fund the business from month one while teaching you which edge cases repeat across every client in the same vertical.",
    riskAppetiteNote:
      "Ideal for conservative founders who prefer immediate paid pilots and direct customer contact over speculative software bets.",
    risks: [
      "Platform dependency: Meta's WhatsApp template rules and API pricing shifts can change your margins or break outbound flows.",
      "Hallucinated discounts or stock availability can cost a merchant money if your agent is not strictly grounded in live inventory tables.",
      "Easy for low-skill agencies to imitate on the surface, so long-term retention depends on tight ERP/CRM integration and reliability.",
    ],
    first30Days:
      "Partner with one local showroom or coaching center receiving daily ad leads, wire up a strict catalog-grounded WhatsApp reply flow, and measure response time and booked visits against the prior month.",
  },
  {
    num: "03",
    id: "autonomous-bookkeeping-gst-reconciliation",
    title: "Autonomous Bookkeeping, GST Reconciliation & Invoice Chasing for CA Firms",
    tagline: "Automate the tedious monthly chase for missing bills, bank feed matching, and GST mismatches so accountants focus on review.",
    category: "Vertical SaaS",
    risk: "Low",
    capital: "Low to Medium",
    capitalLevel: "low",
    timeToRevenue: "4 to 8 weeks",
    speedLevel: "fast",
    teamFit: "2-person tech + finance pair",
    teamTiers: ["Solo (1 person)", "2-3 people"],
    market: "India + Global",
    moat: "Accounting rules & historical client ledger",
    whatToBuild:
      "Build a workflow layer that sits on top of Tally, Zoho Books, or QuickBooks for small and mid-sized CA and bookkeeping firms. It extracts vendor invoices from emails and WhatsApp photos, matches transactions against bank feeds, flags GST input tax mismatches, and drafts polite automated reminders to clients who still owe receipts before month-end close.",
    whySuggesting:
      "Businesses spend far more on accounting services than on accounting software. Even with modern ledgers, junior staff lose days every month chasing blurry receipts, manually typing line items, and reconciling exceptions across dozens of SMB clients.",
    whyItWorks:
      "One CA firm brings dozens of recurring SMB accounts in a single sale, giving you strong distribution efficiency and very low churn once the tool sits inside their monthly close checklist. Keeping a human CPA approval step on every flagged item builds trust rapidly without asking firms to gamble on full autonomy.",
    riskAppetiteNote:
      "Strong fit for cautious builders who like boring, recurring B2B workflows with predictable retention and clear compliance rules.",
    risks: [
      "Zero tolerance for silent math or tax errors: one missed GST discrepancy quickly breaks a firm's trust.",
      "Messy handwritten bills and inconsistent PDF formats require careful confidence scoring and clean human review queues.",
      "Incumbent accounting platforms keep adding native OCR features, so your edge must live in cross-client chasing and reconciliation workflows.",
    ],
    first30Days:
      "Sit beside a practicing CA firm during one monthly filing cycle, map the exact 10 hours spent chasing missing invoices and checking mismatches, and automate just that single step for five of their clients.",
  },
  {
    num: "04",
    id: "voice-to-erp-lorry-receipt-logistics",
    title: "Voice-to-ERP & Lorry Receipt Parsing for Transport & Wholesale",
    tagline: "Let drivers, dispatchers, and warehouse staff speak updates in regional languages and turn messy slips directly into clean ERP entries.",
    category: "Vertical SaaS",
    risk: "Medium",
    capital: "Low to Medium",
    capitalLevel: "medium",
    timeToRevenue: "6 to 10 weeks",
    speedLevel: "medium",
    teamFit: "2 to 3 builders",
    teamTiers: ["2-3 people"],
    market: "India + Global",
    moat: "Field-verified document & freight records",
    whatToBuild:
      "Pick one tight lane in logistics or wholesale distribution: lorry receipt digitization, e-way bill checks, or voice-logged delivery updates. Let a warehouse worker or driver send a short Hindi or regional voice note or snap a photo of a handwritten slip on WhatsApp, verify extracted quantities and cash collected, and push the clean record straight into Tally or their existing TMS.",
    whySuggesting:
      "Transport and wholesale operators do not sit behind desktop dashboards. Coordination still happens through hectic phone calls, paper receipts, and scattered WhatsApp groups, causing delayed billing, missing proof of delivery, and painful end-of-week reconciliation.",
    whyItWorks:
      "Replacing manual typing saves real back-office headcount and speeds up billing cycles in a low-margin industry where cash collection speed decides survival. Because every logistics business has messy legacy records, generic horizontal AI tools rarely touch this layer.",
    riskAppetiteNote:
      "Suited to builders with medium risk appetite who are comfortable spending real time inside warehouses and transport offices to learn messy ground truth.",
    risks: [
      "Handwritten receipts, smudged carbon copies, and noisy truck cabs reduce extraction accuracy unless confirmation prompts are built in.",
      "Slow software adoption: dispatchers and drivers will drop the tool immediately if it adds even two extra taps to their day.",
      "Small fleet operators are price-sensitive, so pricing works best per branch, per shipment volume, or tied to mid-market distributors.",
    ],
    first30Days:
      "Shadow one local transport or distribution office for two days, collect 100 real anonymized lorry receipts and dispatch voice notes, and test whether your pipeline extracts clean entries with minimal manual fixes.",
  },
  {
    num: "05",
    id: "medical-dental-clinic-rcm-reception",
    title: "Medical & Dental Clinic Reception, Pre-Auth & Revenue Recovery",
    tagline: "Handle appointment confirmations, insurance paperwork, claim coding checks, and denied-claim follow-ups for independent clinics.",
    category: "Vertical SaaS",
    risk: "Medium",
    capital: "Medium",
    capitalLevel: "medium",
    timeToRevenue: "6 to 12 weeks",
    speedLevel: "medium",
    teamFit: "Small product team",
    teamTiers: ["2-3 people", "4+ team"],
    market: "India + US / Global",
    moat: "EHR hooks & payer denial history",
    whatToBuild:
      "Start with one sharp operational leak: either a WhatsApp/voice appointment and follow-up desk for multi-specialty Indian clinics, or an insurance pre-authorization and denied-claim drafting agent for US dental and specialty practices. Keep clinical advice strictly human while automating intake, scheduling, charting drafts, and claim verification.",
    whySuggesting:
      "Independent clinics run lean front desks that drown in phone calls, no-shows, and insurance paperwork. Unlike horizontal AI tools that promise vague productivity gains, clearing delayed claims and cutting missed appointments directly protect cash flow every single week.",
    whyItWorks:
      "Healthcare carries high willingness to pay and sticky annual contracts once integrated into a clinic's scheduling or billing workflow. Even capturing a small slice of recovered claims or saved reception hours supports strong software pricing and high retention.",
    riskAppetiteNote:
      "Good for patient founders willing to navigate privacy rules, longer onboarding, and strict accuracy standards in exchange for durable margins.",
    risks: [
      "Strict data privacy and regulatory compliance obligations (HIPAA in the US, health data rules in India) require proper security from day one.",
      "No tolerance for clinical hallucinations: never let the system give medical advice or alter prescriptions without doctor approval.",
      "Fragmented legacy clinic and EHR software makes integration slower than typical SMB SaaS.",
    ],
    first30Days:
      "Interview five clinic managers or dental billing leads to find their single most hated weekly paperwork loop, then run a manual-plus-AI pilot on anonymized records before automating direct EHR writes.",
  },
  {
    num: "06",
    id: "export-compliance-hs-code-engine",
    title: "Export Documentation, HS Code & Cross-Border Trade Compliance Engine",
    tagline: "Read bills of materials and product specs, verify HS codes and origin rules, and assemble compliant customs packets before shipments stall.",
    category: "Vertical SaaS",
    risk: "Medium",
    capital: "Medium",
    capitalLevel: "medium",
    timeToRevenue: "8 to 12 weeks",
    speedLevel: "medium",
    teamFit: "Domain + engineering pair",
    teamTiers: ["2-3 people", "4+ team"],
    market: "India + Global",
    moat: "Trade rule graph & audit trails",
    whatToBuild:
      "Build a document verification engine for one export cluster (for example, auto parts, engineering goods, pharma ingredients, or textiles). Ingest supplier invoices, packing lists, and product specs, cross-check Harmonized System codes and country-of-origin requirements, flag mismatches before filing, and output audit-ready export packets for customs brokers.",
    whySuggesting:
      "Shifting tariffs, changing trade rules, and tighter border checks have turned export paperwork into a genuine profit risk. Small and mid-sized exporters still assemble shipments using spreadsheets, emails, and manual checks where one wrong code triggers detention fees or compliance penalties.",
    whyItWorks:
      "Exporters view accurate customs checks as cheap insurance against expensive port delays. Per-shipment or annual enterprise pricing yields strong margins because every processed SKU and historical ruling builds a compounding validation database inside your product.",
    riskAppetiteNote:
      "Fits founders with medium risk appetite who can partner closely with one customs broker or trade specialist to get regulatory nuances right.",
    risks: [
      "Liability risk if a misclassified code leads to customs fines, so every decision must show clear citations and require broker sign-off.",
      "Trade regulations and tariff schedules shift frequently, demanding continuous rule-database maintenance rather than static prompts.",
      "Longer B2B sales cycles because exporters rarely switch compliance tooling mid-quarter without seeing parallel test runs.",
    ],
    first30Days:
      "Team up with one freight forwarder or Gujarat export house, run your prototype alongside their human clerk on 25 past shipment packets, and see where automated cross-checks catch costly typos or missing fields.",
  },
  {
    num: "07",
    id: "ai-agent-cost-evals-guardrails",
    title: "AI Agent Cost Control, Evals & Guardrail Oversight",
    tagline: "Give mid-market engineering teams trace visibility, live hallucination checks, spend caps, and kill-switches for production agents.",
    category: "Infrastructure",
    risk: "Medium",
    capital: "Medium",
    capitalLevel: "medium",
    timeToRevenue: "6 to 10 weeks",
    speedLevel: "medium",
    teamFit: "Strong engineering team",
    teamTiers: ["2-3 people", "4+ team"],
    market: "Global",
    moat: "Production telemetry & policy engine",
    whatToBuild:
      "Skip building another generic prompt logger. Ship a sharp oversight tool aimed at teams running multi-step agents in production: automatic detection of runaway retry loops, cost-per-completed-task dashboards, regression eval suites before prompt changes deploy, and hard policy rules that pause an agent before it writes bad data or exceeds a token budget.",
    whySuggesting:
      "Companies moving past demos into real agentic workflows are running into surprise token bills, silent goal drift, and unapproved tool actions. Finance and engineering leads now ask for hard accountability around whether each agent actually saves more money than it burns.",
    whyItWorks:
      "Once your telemetry and policy layer sit inside a company's production runtime and CI pipeline, ripping it out hurts. Selling observability plus cost enforcement directly to teams worried about runaway bills opens up urgent mid-market budgets without needing consumer-scale traffic.",
    riskAppetiteNote:
      "Best for deeply technical teams who enjoy developer tooling and understand open standards like OpenTelemetry.",
    risks: [
      "Crowded category: both open-source developer tools and major monitoring incumbents are rapidly adding native AI tracing.",
      "Switching costs drop if you only log prompts without owning active policy guardrails, eval datasets, and budget alerts.",
      "Developer buyers expect clean SDKs, minimal latency overhead, and transparent self-serve onboarding from day one.",
    ],
    first30Days:
      "Talk to 15 engineering teams actively running AI agents in production, ask what single agent failure scared them most this quarter, and build a drop-in alert and spend-cap SDK around that exact pain.",
  },
  {
    num: "08",
    id: "active-recall-exam-study-companions",
    title: "Active-Recall AI Study Companions for Single High-Stakes Exams",
    tagline: "Build a focused study companion around active testing, spaced repetition, and boredom-free daily momentum for one specific exam.",
    category: "Consumer / EdTech",
    risk: "High",
    capital: "Medium",
    capitalLevel: "medium",
    timeToRevenue: "8 to 16 weeks",
    speedLevel: "slow",
    teamFit: "Product + distribution founder",
    teamTiers: ["Solo (1 person)", "2-3 people"],
    market: "India + Global",
    moat: "Habit loop, community & learner memory",
    whatToBuild:
      "Do not build another broad homework chat or giant video library. Focus ruthlessly on one high-stakes exam (medical licensing, engineering entrance, bar prep, language certification, or civil services) where students already suffer from content overload. Track weak concepts per student, quiz them actively at night when nobody is around to help, and reward steady daily progress.",
    whySuggesting:
      "Students rarely fail because there are too few lectures online. They fail because passive video watching is boring, lonely, and hard to sustain for a full year. This is the exact lesson driving my own work on Extuter for JEE and NEET: a companion that makes studying active matters far more than adding more PDFs.",
    whyItWorks:
      "If you nail retention and word-of-mouth inside one exam cohort, organic distribution compounds across study groups and student creators at very low customer acquisition cost. Once a student trusts the app with their mistake log and revision streak, it becomes their daily study home.",
    riskAppetiteNote:
      "High risk appetite required. Consumer EdTech demands patience, constant iteration on rough early feedback, and a real distribution engine before revenue stabilizes.",
    risks: [
      "Low willingness to pay among students, especially in price-sensitive markets, paired with heavy backend model costs per active user.",
      "Natural churn right after exam day means you must build repeatable seasonal acquisition every single cycle.",
      "General-purpose frontier chat apps keep releasing free study modes, so your moat has to be structured exam workflows, progress tracking, and habit design.",
    ],
    first30Days:
      "Launch a rough, focused web companion for one single exam topic before feeling ready, put it in front of 50 real aspirants, and watch who comes back three days later without being reminded.",
  },
  {
    num: "09",
    id: "industrial-root-cause-maintenance-copilot",
    title: "Industrial Root-Cause Maintenance Copilots for Mid-Sized Factories",
    tagline: "Turn buried 800-page machine manuals and retiring technician know-how into fast step-by-step floor diagnostics.",
    category: "Vertical SaaS",
    risk: "High",
    capital: "Medium to High",
    capitalLevel: "high",
    timeToRevenue: "10 to 16 weeks",
    speedLevel: "slow",
    teamFit: "Engineering + industrial access",
    teamTiers: ["4+ team"],
    market: "India + Global",
    moat: "Proprietary machine logs & fix history",
    whatToBuild:
      "Target mid-sized manufacturing plants running CNC machines, injection molding lines, or packaging equipment. Ingest their PDF manuals, past breakdown tickets, spare parts catalogs, and technician repair notes into a tablet- or voice-ready diagnostic guide that walks floor operators through fault codes in plain local language.",
    whySuggesting:
      "Factory downtime burns real money every hour a production line sits idle. Most medium factories depend on one senior mechanic who remembers the quirks of older machines, yet that knowledge rarely lives anywhere searchable when a night-shift line stops.",
    whyItWorks:
      "Shaving hours off unplanned breakdowns justifies strong monthly per-plant contracts and sticky multi-year retention. Every resolved repair feeds back into the plant's private troubleshooting memory, creating a data moat that no general chat tool can replicate.",
    riskAppetiteNote:
      "High risk because sales and deployment are physically slow. Only pursue this if you already have trusted access to real factory owners or plant heads.",
    risks: [
      "Long industrial sales cycles and cautious buyers who require on-floor pilots before approving budgets.",
      "Poor Wi-Fi on factory floors, background machine noise, and dusty environments force rugged UX and offline resilience.",
      "Safety liability: incorrect repair instructions on heavy machinery can injure workers or damage expensive tooling unless strictly reviewed.",
    ],
    first30Days:
      "Get permission inside one friendly mid-sized factory, index manuals and repair logs for their single most problematic machine line, and test the lookup guide with floor supervisors during real breakdowns.",
  },
  {
    num: "10",
    id: "construction-change-order-site-forensics",
    title: "Construction Subcontractor Change-Order & Site Forensics",
    tagline: "Cross-check daily site logs, voice notes, photos, and subcontracts to flag unapproved scope creep before disputes turn into litigation.",
    category: "Vertical SaaS",
    risk: "High",
    capital: "Medium to High",
    capitalLevel: "high",
    timeToRevenue: "12 to 18 weeks",
    speedLevel: "slow",
    teamFit: "B2B product + enterprise sales",
    teamTiers: ["4+ team"],
    market: "Global + India",
    moat: "Audit-ready contract & field timeline",
    whatToBuild:
      "Build a project paper-trail assistant for commercial general contractors and developers. Ingest subcontracts, architectural drawings, daily site photos, and short site-meeting audio recaps. Automatically surface deviations from the original scope, draft documented change orders, and maintain a clean searchable record tied directly to contract clauses.",
    whySuggesting:
      "Margins in commercial construction disappear quickly through undocumented extra work and messy end-of-project billing disputes. Most evidence already exists scattered across site engineers' phones and email threads, but nobody connects field reality to contract language in real time.",
    whyItWorks:
      "Preventing even one major dispute or unbilled change order easily pays for a full year of enterprise software. Construction firms pay meaningful annual contracts for defensible documentation that protects cash flow and speeds up sign-offs.",
    riskAppetiteNote:
      "Best for well-capitalized or enterprise-experienced founders with high risk tolerance for long sales cycles, multimodal engineering, and heavy onboarding.",
    risks: [
      "Multimodal reliability is genuinely hard: linking blurry site photos and slang-heavy field voice notes accurately to dense legal clauses takes serious tuning.",
      "Long project-based procurement cycles and fragmented adoption across subcontractors who distrust extra surveillance.",
      "Legal sensitivity means your system should act strictly as a documentation assistant verified by project managers, never as an autonomous sign-off engine.",
    ],
    first30Days:
      "Run a retrospective audit with one commercial contractor on a single recently completed project: load its emails, change orders, and contract PDFs to prove your tool spots undocumented scope drift quickly.",
  },
];

export const RISK_OPTIONS: Array<"All" | RiskLevel> = ["All", "Low", "Medium", "High"];

export const TEAM_OPTIONS: Array<"All" | TeamTier> = [
  "All",
  "Solo (1 person)",
  "2-3 people",
  "4+ team",
];

export const CATEGORY_OPTIONS: Array<"All" | IdeaCategory> = [
  "All",
  "Service + Automation",
  "Vertical SaaS",
  "Infrastructure",
  "Consumer / EdTech",
];
