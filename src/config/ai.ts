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
    title: "In the first workshop, we start by listening.",
    hint: "This is where the conversation usually begins. Choose a question to add it to your message.",
    questions: [
      "What happens after an order comes in?",
      "What gets typed in more than once?",
      "Where does work tend to get stuck?",
      "Which decisions take the longest?",
      "What do you wish your systems did better?",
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
    title: "Which process does everyone complain about?",
    body: "Tell me about it on a first call and we'll work out together whether AI is the right fix.",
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
    title: "What would you like to make easier?",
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
    title: "企業 AI 轉型及變革管理顧問，溫哥華及香港 | Gregory Chan",
    description:
      "協助溫哥華及香港企業順利引入 AI。由管理層工作坊、AI 準備度評估，到系統開發和員工培訓，以變革管理的方式推行。探索工作坊 CAD $1,500 起。",
    keywords: ["AI 轉型", "企業 AI", "企業引入 AI", "AI 變革管理", "變革管理顧問", "AI 準備度評估", "AI 策略顧問", "AI 工作坊", "溫哥華 AI 顧問", "香港 AI 顧問", "工作流程自動化"],
  },
  other: { label: "English", href: "/ai" },
  brand: "AI 轉型顧問",
  sections: [
    { id: "example", label: "流程例子" },
    { id: "about", label: "關於我" },
    { id: "how", label: "合作流程" },
    { id: "prices", label: "收費" },
    { id: "faq", label: "常見問題" },
  ],
  menu: "選單",
  close: "關閉",
  ctaShort: "預約諮詢",
  h1: "哪些工作，|適合交給 AI？",
  intro: "我是 Gregory Chan，專門協助企業引入 AI。我會先透過工作坊了解管理層和員工的實際需要，找出值得投入的項目，再建立合適的工具，協助團隊逐步適應。",
  cta: "預約初步諮詢",
  map: {
    title: "批發訂單處理流程",
    note: "示範例子",
    today: "現時",
    after: "改善後",
    lanes: ["管理層", "銷售", "營運", "財務", "系統"],
    steps: [
      { label: "閱讀|訂單電郵", from: 1, to: 4, kind: "ai" },
      { label: "輸入|訂單資料", from: 1, to: 4, kind: "auto" },
      { label: "查核|存貨", from: 2, to: 4, kind: "auto" },
      { label: "跟進|欠缺資料", from: 1, to: 4, kind: "ai" },
      { label: "確認|價格", from: 0, to: 0, kind: "person" },
      { label: "審批|信貸", from: 3, to: 3, kind: "person" },
      { label: "包裝|出貨", from: 2, to: 2, kind: "person" },
      { label: "發出|發票", from: 3, to: 4, kind: "auto" },
    ],
    todayText: "一張訂單要經過四個部門、八個步驟，同樣的資料還要重複輸入。",
    afterText: "真正需要 AI 的只有兩個步驟，另外三個用一般自動化就可以。定價、審批和出貨，仍由同事負責。",
    legend: { ai: "由 AI 處理", auto: "一般自動化", person: "由同事處理" },
  },
  letter: {
    title: "先了解人，再談科技",
    paras: [
      "六年多以來，我為國際客戶推行變革管理，合作機構的規模最多達 500 人，接觸的對象由最高管理層到前線員工。我發現，新工具推行得不順利，往往不是技術出了問題，而是工作方式沒有隨之調整，或者員工到最後一刻才知道要改變。",
      "引入 AI 也是一樣，所以我會以變革管理的方式推行：先與團隊溝通目的，讓每個部門清楚自己的工作會有甚麼改變，再用日常工作作為培訓內容，並在推行後持續跟進成效。",
      "除了顧問工作，我也會親自開發工具，目前已有超過 1,000 人使用我開發的 AI 工具。如果有更簡單的做法，我也會如實告訴您。",
    ],
    sign: "Gregory Chan，駐溫哥華。工作坊可以廣東話、普通話或英語進行。",
  },
  ask: {
    title: "第一次工作坊，由聆聽開始。",
    hint: "我們通常會從這些問題談起。點選任何一題，便會加到下方的查詢表格。",
    questions: ["收到訂單後，團隊通常怎樣處理？", "有沒有資料需要重複輸入？", "工作最常在哪個環節停下來？", "哪些決定需要較長時間？", "現有系統有哪些地方可以改善？"],
  },
  how: {
    title: "合作流程",
    cols: ["工作內容", "您會得到"],
    rows: [
      { name: "評估", does: "進行訪談和員工問卷，並檢視現有的工作流程、系統和數據。", gets: "一份現有工作流程圖，並清楚了解公司的數據是否已準備好配合 AI。" },
      { name: "規劃", does: "與管理層及主要部門舉行工作坊，訂出優先次序和衡量成效的方法。", gets: "按效益、投入和風險排序的應用方案，以及管理層認可的推行路線圖。" },
      { name: "建立", does: "選用最簡單有效的方案，例如自動化、AI 助理、文件搜尋或數據分析，並連接現有系統，包括 Shopify 和 Square。", gets: "可以投入使用的工具，帳戶由公司持有，並附有清晰的使用守則和私隱措施。" },
      { name: "推行", does: "安排員工培訓，在各部門培養內部推動者，並定期跟進使用情況。", gets: "一份成效報告，比較推行前後的工時、成本、準確度和使用率。" },
    ],
  },
  compare: {
    title: "兩個合作方案",
    names: ["探索工作坊", "AI 準備度及變革評估"],
    rows: [
      { label: "收費", a: "CAD $1,500 起|香港 HK$7,800 起", b: "CAD $7,500 起|香港 HK$38,000 起", price: true },
      { label: "適合對象", a: "50 人以下的團隊", b: "50 至 500 人的機構" },
      { label: "訪談", a: "公司負責人", b: "各部門的主要持份者" },
      { label: "問卷", a: "全體員工，不記名", b: "全公司 AI 準備度問卷" },
      { label: "工作坊", a: "一節，三小時", b: "先與高級管理層進行，再與主要部門進行" },
      { label: "檢視範圍", a: "現有工具、軟件訂閱和數據", b: "工作流程、系統和數據準備情況" },
      { label: "成果", a: "三個可優先改善的項目、90 天計劃，以及三個可即時使用的 AI 技能（Skills）", b: "AI 策略及應用方案排序、12 個月路線圖、變革管理計劃，以及投資回報的比較基準" },
      { label: "後續跟進", a: "30 天電郵支援", b: "向管理層匯報結果" },
    ],
    note: "如在 60 天內決定進行開發，已付的費用可全數抵扣。開發及持續支援的費用，會按實際需要另行報價。",
    ask: "查詢此方案",
  },
  band: {
    title: "哪個工作流程，|最令團隊頭痛？",
    body: "歡迎在初步諮詢時告訴我，我們可以一起看看是否適合用 AI 改善。",
  },
  faqTitle: "常見問題",
  faqs: [
    { q: "AI 會取代我們的員工嗎？", a: "我的規劃方向，是讓 AI 分擔重複性的工作，讓員工有更多時間服務客戶，以及處理需要判斷的事情。員工從第一次工作坊開始便會參與，一起討論工作方式可以怎樣改變。" },
    { q: "您一定會建議使用 AI 嗎？", a: "不一定。有時只要改善流程，或者將兩個系統連接起來，便能更快見效。如果公司的數據尚未準備好，我會在您投入開發費用之前說明。" },
    { q: "公司的數據會怎樣處理？", a: "初期我只會使用唯讀權限，所有帳戶均由公司持有。個人資料會按照加拿大 PIPEDA 及香港《個人資料（私隱）條例》處理。" },
    { q: "可以連接 Shopify 或 Square 嗎？", a: "可以。取得您的授權後，我會建立私人連接，讀取訂單、產品和客戶資料，並可在存貨不足等情況出現時即時通知您。" },
    { q: "會使用哪些 AI 工具？", a: "我會按工作需要和現有系統選擇，例如 Claude、ChatGPT、Gemini，或者您現有軟件已內置的 AI 功能。" },
    { q: "變革管理會怎樣進行？", a: "我會按五個階段協助員工適應：認識改變的原因、建立參與意願、學習所需知識、實際應用，以及持續鞏固。過程中會有一位管理層負責支持，各部門亦有推動者，並以雙方議定的指標衡量成效。" },
  ],
  form: {
    title: "您想改善哪方面的工作？",
    lede: "簡單描述就可以，我會在兩個工作天內回覆。",
    name: "姓名",
    email: "電郵",
    company: "公司名稱",
    interest: "感興趣的方案",
    options: [
      { value: "AI: Discovery workshop", label: "探索工作坊" },
      { value: "AI: Readiness and change assessment", label: "AI 準備度及變革評估" },
      { value: "AI: Not sure yet", label: "尚未決定" },
    ],
    message: "目前的情況",
    send: "提交查詢",
    sending: "正在提交",
    privacy: "您的資料只會用於回覆是次查詢。",
    done: "已收到您的查詢，謝謝。",
    doneBody: "我會在兩個工作天內回覆。",
    failed: "未能提交查詢，請直接電郵至：",
  },
  portfolio: "設計作品集",
  jobTitle: "AI 轉型及變革管理顧問",
  serviceTypes: ["AI 轉型", "變革管理", "AI 策略", "AI 準備度評估", "管理層工作坊", "工作流程自動化"],
};
