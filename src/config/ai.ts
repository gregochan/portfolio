/**
 * Copy for the AI advisory page, in English (/ai) and Traditional Chinese (/ai-zh).
 * Prices appear in `compare` (what people read) and `aiPrices` (structured data): change both.
 */

export const aiPrices = { workshop: 1500, assessment: 7500 };

/** Who handles a step once the work is done: AI, ordinary automation, or still a person. */
export type StepKind = "ai" | "auto" | "person";
/** Lanes are indexes into `map.lanes`; the last lane is software. Labels break at "|". */
export type MapStep = { label: string; from: number; to: number; kind: StepKind };

export type AiCopy = {
  lang: "en" | "zh";
  path: string;
  meta: { title: string; description: string; keywords: string[] };
  other: { label: string; href: string };
  /** Name of the practice, shown in the header instead of the portfolio's logo. */
  brand: string;
  /** Header links; `id` matches the section on the page. */
  sections: { id: string; label: string }[];
  menu: string;
  close: string;
  ctaShort: string;
  h1: string;
  intro: string;
  cta: string;
  map: {
    title: string;
    note: string;
    today: string;
    after: string;
    lanes: string[];
    steps: MapStep[];
    todayText: string;
    afterText: string;
    legend: { ai: string; auto: string; person: string };
  };
  letter: { title: string; paras: string[]; sign: string };
  ask: { title: string; hint: string; questions: string[] };
  how: { title: string; cols: [string, string]; rows: { name: string; does: string; gets: string }[] };
  compare: {
    title: string;
    names: [string, string];
    rows: { label: string; a: string; b: string; price?: boolean }[];
    note: string;
    ask: string;
  };
  band: { title: string; body: string };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  form: {
    title: string;
    lede: string;
    name: string;
    email: string;
    company: string;
    interest: string;
    /** `value` is what arrives in the enquiry email, so it stays in English. */
    options: { value: string; label: string }[];
    message: string;
    send: string;
    sending: string;
    privacy: string;
    done: string;
    doneBody: string;
    failed: string;
  };
  portfolio: string;
  jobTitle: string;
  serviceTypes: string[];
};

export const aiEn: AiCopy = {
  lang: "en",
  path: "/ai",
  meta: {
    title: "AI Adaptation & Change Management Consultant, Vancouver | Gregory Chan",
    description:
      "AI adaptation run as change management, for organisations of up to 500 people in Vancouver and Hong Kong. Leadership workshops, AI readiness assessments and the systems that follow. Discovery workshop from CAD $1,500.",
    keywords: [
      "AI adaptation",
      "AI for business",
      "AI change management",
      "change management consultant",
      "AI readiness assessment",
      "AI strategy consultant",
      "AI workshop for leadership",
      "AI consultant Vancouver",
      "AI consultant Hong Kong",
      "workflow automation",
    ],
  },
  other: { label: "中文", href: "/ai-zh" },
  brand: "AI Advisory",
  sections: [
    { id: "example", label: "Example" },
    { id: "about", label: "About" },
    { id: "how", label: "How it runs" },
    { id: "prices", label: "Prices" },
    { id: "faq", label: "Questions" },
  ],
  menu: "Menu",
  close: "Close",
  ctaShort: "Book a call",
  h1: "Where does AI belong in your company?",
  intro:
    "I'm Gregory Chan. I run workshops with leadership and staff to find out, then build what's worth building and help your people take it up.",
  cta: "Book a first call",
  map: {
    title: "One wholesale order, start to finish",
    note: "Illustrative example",
    today: "Today",
    after: "After",
    lanes: ["Management", "Sales", "Operations", "Finance", "Software"],
    steps: [
      { label: "Read the|order email", from: 1, to: 4, kind: "ai" },
      { label: "Type it into|the system", from: 1, to: 4, kind: "auto" },
      { label: "Check|stock", from: 2, to: 4, kind: "auto" },
      { label: "Chase missing|details", from: 1, to: 4, kind: "ai" },
      { label: "Agree the|price", from: 0, to: 0, kind: "person" },
      { label: "Approve|credit", from: 3, to: 3, kind: "person" },
      { label: "Pack and|ship", from: 2, to: 2, kind: "person" },
      { label: "Type up the|invoice", from: 3, to: 4, kind: "auto" },
    ],
    todayText: "Eight steps across four teams, and the same order gets typed in twice.",
    afterText:
      "Two steps need AI. Three need ordinary automation. Price, credit and packing stay with the people who are good at them.",
    legend: { ai: "Needs AI", auto: "Ordinary automation", person: "Stays with a person" },
  },
  letter: {
    title: "Why I start with people",
    paras: [
      "For more than six years I've led change management for global clients, in companies of up to 500 people and in rooms that ran from the C-suite to the front line. New tools fail there for ordinary reasons: the work around them never changed, or the people using them were the last to hear.",
      "AI fails the same way, so I run AI adaptation as change management. We agree why, show each team what changes for them, train people on their own work, and check later that it held.",
      "I also build the tools. More than 1,000 people use AI tools I've made. When a simpler fix will do, I'll tell you.",
    ],
    sign: "Gregory Chan, Vancouver. Workshops in English, Cantonese and Mandarin.",
  },
  ask: {
    title: "The first workshop is mostly me asking questions.",
    hint: "Pick one you already have an answer to and it goes into the form.",
    questions: [
      "What happens after an order comes in?",
      "What do you type in twice?",
      "Where does work sit and wait?",
      "Which decision takes longest, and who makes it?",
      "What did your last new system get wrong?",
    ],
  },
  how: {
    title: "How an engagement runs",
    cols: ["What we do", "What you have at the end"],
    rows: [
      {
        name: "Assess",
        does: "Interviews, a staff survey, and a review of your workflows, systems and data.",
        gets: "A map of how work runs today, and a straight answer on whether your data is ready.",
      },
      {
        name: "Align",
        does: "Workshops with leadership and key teams to choose priorities and agree how to measure them.",
        gets: "Use cases ranked by value, effort and risk, on a roadmap leadership has signed off.",
      },
      {
        name: "Build",
        does: "The simplest thing that works: automation, AI skills and agents, document search or analytics, connected to the systems you run. Shopify and Square included.",
        gets: "Working tools in accounts you own, with a usage policy and privacy controls staff can follow.",
      },
      {
        name: "Embed",
        does: "Training, internal champions and regular check-ins while new habits settle.",
        gets: "Time saved, cost, accuracy and usage, reported against where you started.",
      },
    ],
  },
  compare: {
    title: "Two ways to start",
    names: ["Discovery workshop", "Readiness and change assessment"],
    rows: [
      { label: "Price", a: "From CAD\u00a0$1,500", b: "From CAD\u00a0$7,500", price: true },
      { label: "Made for", a: "Teams of up to 50", b: "Organisations of 50 to 500" },
      { label: "Interviews", a: "The owner", b: "Stakeholders in every department" },
      { label: "Survey", a: "Anonymous, whole team", b: "Readiness, whole organisation" },
      { label: "Workshops", a: "One, three hours", b: "An executive session, then key teams" },
      { label: "Review", a: "Tools, subscriptions and data", b: "Workflows, systems and data readiness" },
      {
        label: "You receive",
        a: "Your top three quick wins, a 90-day plan, and three AI skills ready to use",
        b: "An AI strategy with ranked use cases, a 12-month roadmap, a change management plan and an ROI baseline",
      },
      { label: "Afterwards", a: "30 days of email support", b: "A presentation to leadership" },
    ],
    note: "Go ahead with a build within 60 days and the fee comes off its price. Builds and ongoing support are quoted once we both know what's needed.",
    ask: "Ask about this",
  },
  band: {
    title: "Bring me the process everyone complains about.",
    body: "We'll talk it through on a first call and I'll tell you whether AI is the right fix.",
  },
  faqTitle: "Questions people ask me",
  faqs: [
    { q: "Will AI replace our people?", a: "I plan for it to take the repetitive parts of a job, so people have more time for customers and for decisions that need judgement. Teams are in the workshops from the start, so they help decide what changes." },
    { q: "Will you always recommend AI?", a: "No. Fixing a workflow or connecting two systems often pays back faster. If your data isn't ready, I'll say so before you spend money on a build." },
    { q: "How do you handle our data?", a: "I start with read-only access and the accounts stay in your name. Personal data is handled in line with Canada's PIPEDA and Hong Kong's Personal Data (Privacy) Ordinance." },
    { q: "Can you connect to Shopify or Square?", a: "Yes. With your permission I set up a private connection that reads orders, products and customers, and can alert you to things like low stock as they happen." },
    { q: "Which AI tools do you use?", a: "Whichever suits the job and your existing systems: Claude, ChatGPT, Gemini, or the AI already inside software you pay for." },
    { q: "What change method do you follow?", a: "A structured one that takes people through awareness, desire, knowledge, ability and reinforcement, with a named sponsor, champions in each team and agreed measures." },
  ],
  form: {
    title: "Tell me how one thing works today.",
    lede: "Rough notes are fine. I reply within two working days.",
    name: "Name",
    email: "Email",
    company: "Company",
    interest: "I'm interested in",
    options: [
      { value: "AI: Discovery workshop", label: "Discovery workshop" },
      { value: "AI: Readiness and change assessment", label: "Readiness and change assessment" },
      { value: "AI: Not sure yet", label: "Not sure yet" },
    ],
    message: "What's going on?",
    send: "Send",
    sending: "Sending",
    privacy: "Your details are only used to reply to you.",
    done: "Got it, thank you.",
    doneBody: "I'll reply within two working days.",
    failed: "That didn't send. Please email me instead:",
  },
  portfolio: "Design portfolio",
  jobTitle: "AI adaptation and change management consultant",
  serviceTypes: ["AI adaptation", "Change management", "AI strategy", "AI readiness assessment", "Leadership workshops", "Workflow automation"],
};

export const aiZh: AiCopy = {
  lang: "zh",
  path: "/ai-zh",
  meta: {
    title: "AI 轉型及變革管理顧問，溫哥華及香港 | Gregory Chan",
    description:
      "以變革管理推動企業 AI 轉型，服務溫哥華及香港最多 500 人的機構。提供管理層工作坊、AI 準備度評估，以及後續的系統建立。探索工作坊 CAD $1,500 起。",
    keywords: ["AI 轉型", "企業 AI", "AI 變革管理", "變革管理顧問", "AI 準備度評估", "AI 策略顧問", "AI 工作坊", "溫哥華 AI 顧問", "香港 AI 顧問", "工作流程自動化"],
  },
  other: { label: "English", href: "/ai" },
  brand: "AI 轉型顧問",
  sections: [
    { id: "example", label: "例子" },
    { id: "about", label: "關於我" },
    { id: "how", label: "合作流程" },
    { id: "prices", label: "收費" },
    { id: "faq", label: "常見問題" },
  ],
  menu: "選單",
  close: "關閉",
  ctaShort: "預約通話",
  h1: "你的公司，|哪裡真正需要 AI？",
  intro: "我是 Gregory Chan。我與管理層和員工一起做工作坊，找出答案，再建立值得做的系統，並協助團隊真正用起來。",
  cta: "預約首次通話",
  map: {
    title: "一張批發訂單，由頭到尾",
    note: "示範例子",
    today: "現在",
    after: "之後",
    lanes: ["管理層", "銷售", "營運", "財務", "系統"],
    steps: [
      { label: "閱讀|訂單電郵", from: 1, to: 4, kind: "ai" },
      { label: "輸入|系統", from: 1, to: 4, kind: "auto" },
      { label: "檢查|存貨", from: 2, to: 4, kind: "auto" },
      { label: "追問|欠缺資料", from: 1, to: 4, kind: "ai" },
      { label: "議定|價錢", from: 0, to: 0, kind: "person" },
      { label: "審批|信貸", from: 3, to: 3, kind: "person" },
      { label: "包裝|出貨", from: 2, to: 2, kind: "person" },
      { label: "輸入|發票", from: 3, to: 4, kind: "auto" },
    ],
    todayText: "八個步驟，經過四個部門，同一張訂單要輸入兩次。",
    afterText: "兩個步驟需要 AI，三個只需一般自動化。價錢、信貸和包裝，留給最擅長的人處理。",
    legend: { ai: "需要 AI", auto: "一般自動化", person: "由人處理" },
  },
  letter: {
    title: "為甚麼由人開始",
    paras: [
      "過去六年多，我為環球客戶主導變革管理，走進最多 500 人的機構，由最高管理層到前線員工都一起工作過。新工具失敗的原因往往很平常：工作方式沒有跟着改變，或者真正使用的人最後才知道。",
      "AI 也一樣。所以我用變革管理的方法推動 AI 轉型：先說清楚原因，讓每個團隊知道自己會有甚麼改變，用他們手上的工作來培訓，之後再回來檢查成效。",
      "我也親手建立工具，現時有超過 1,000 人使用我做的 AI 工具。如果有更簡單的方法，我會直接告訴你。",
    ],
    sign: "Gregory Chan，溫哥華。工作坊可用英語、廣東話或普通話進行。",
  },
  ask: {
    title: "第一次工作坊，大部分時間是我在發問。",
    hint: "選一條你已經有答案的，它會自動填到下面的表格。",
    questions: ["收到訂單之後，會發生甚麼事？", "有哪些資料要重複輸入？", "工作通常卡在哪裡？", "哪個決定花最多時間？由誰決定？", "上一個新系統，哪裡做得不好？"],
  },
  how: {
    title: "合作流程",
    cols: ["我們會做甚麼", "你會得到甚麼"],
    rows: [
      { name: "評估", does: "訪談、員工問卷，並檢視你的工作流程、系統和數據。", gets: "一張現有工作流程圖，以及數據是否準備好的明確答案。" },
      { name: "共識", does: "與管理層及主要團隊進行工作坊，選定優先項目，並議定如何衡量成效。", gets: "按價值、投入和風險排列的應用場景，以及管理層同意的路線圖。" },
      { name: "建立", does: "用最簡單有效的方法：自動化、AI 技能及代理、文件檢索或數據分析，連接你現有的系統，包括 Shopify 和 Square。", gets: "可即時使用的工具，帳戶由你擁有，並附有員工易於遵守的使用政策和私隱控制。" },
      { name: "鞏固", does: "培訓、內部推動者，以及定期跟進，直至新習慣穩定下來。", gets: "節省時間、成本、準確度和使用率的報告，與開始時逐項比較。" },
    ],
  },
  compare: {
    title: "兩種開始方式",
    names: ["探索工作坊", "準備度及變革評估"],
    rows: [
      { label: "收費", a: "CAD $1,500 起|香港 HK$7,800 起", b: "CAD $7,500 起|香港 HK$38,000 起", price: true },
      { label: "適合", a: "50 人以下的團隊", b: "50 至 500 人的機構" },
      { label: "訪談", a: "老闆", b: "各部門持份者" },
      { label: "問卷", a: "全體員工，不記名", b: "全機構準備度問卷" },
      { label: "工作坊", a: "一次，三小時", b: "先與高層進行，再與主要團隊進行" },
      { label: "檢視", a: "工具、訂閱和數據", b: "工作流程、系統和數據準備度" },
      { label: "你會收到", a: "三個最快見效的項目、90 天計劃，以及三個即用的 AI 技能", b: "AI 策略及應用場景排序、12 個月路線圖、變革管理計劃，以及投資回報基線" },
      { label: "之後", a: "30 天電郵支援", b: "向管理層匯報" },
    ],
    note: "60 天內決定展開建立項目，費用可全數抵扣。建立及持續支援的費用，會在雙方清楚需要之後才報價。",
    ask: "查詢此方案",
  },
  band: {
    title: "帶來一個|人人都抱怨的流程。",
    body: "首次通話時我們一起拆解，我會告訴你 AI 是否合適的解決方法。",
  },
  faqTitle: "常見問題",
  faqs: [
    { q: "AI 會取代我們的員工嗎？", a: "我的規劃是讓 AI 接手重複的部分，讓員工有更多時間照顧客人，以及處理需要判斷的事。團隊由第一次工作坊開始就參與，一起決定改變甚麼。" },
    { q: "你一定會建議用 AI 嗎？", a: "不一定。改善流程或連接兩個系統，回報往往更快。如果數據未準備好，我會在你花錢之前告訴你。" },
    { q: "你如何處理我們的數據？", a: "我會先以唯讀權限開始，帳戶一直以你的名義持有。個人資料按照加拿大 PIPEDA 及香港《個人資料（私隱）條例》處理。" },
    { q: "可以連接 Shopify 或 Square 嗎？", a: "可以。經你授權後，我會設定私人連接，讀取訂單、產品和客戶資料，並在存貨不足等情況出現時即時通知你。" },
    { q: "你會用哪些 AI 工具？", a: "視乎工作和你現有的系統：Claude、ChatGPT、Gemini，或你正在付費的軟件內置的 AI。" },
    { q: "你採用甚麼變革管理方法？", a: "一套有系統的方法，帶領員工經歷認知、意願、知識、能力和鞏固五個階段，並設有指定的支持者、各團隊的推動者和議定的衡量指標。" },
  ],
  form: {
    title: "告訴我，一件事現在是怎樣做的。",
    lede: "隨便寫寫就可以。我會在兩個工作天內回覆。",
    name: "姓名",
    email: "電郵",
    company: "公司",
    interest: "我有興趣的是",
    options: [
      { value: "AI: Discovery workshop", label: "探索工作坊" },
      { value: "AI: Readiness and change assessment", label: "準備度及變革評估" },
      { value: "AI: Not sure yet", label: "未確定" },
    ],
    message: "現在的情況是？",
    send: "發送",
    sending: "發送中",
    privacy: "你的資料只會用作回覆你。",
    done: "收到了，謝謝。",
    doneBody: "我會在兩個工作天內回覆。",
    failed: "未能發送，請直接電郵給我：",
  },
  portfolio: "設計作品集",
  jobTitle: "AI 轉型及變革管理顧問",
  serviceTypes: ["AI 轉型", "變革管理", "AI 策略", "AI 準備度評估", "管理層工作坊", "工作流程自動化"],
};
