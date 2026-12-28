/**
 * Copy for the AI for business page, in English (/ai) and Traditional Chinese (/ai-zh).
 * Prices: the discovery workshop starts at CAD $1,500 (HK$7,800 for Hong Kong clients).
 */

export const aiPrice = { cad: 1500, hkd: 7800 };

export type AiCopy = {
  lang: "en" | "zh";
  path: string;
  meta: { title: string; description: string; keywords: string[] };
  switchLabel: string;
  switchHref: string;
  title: string;
  lede: string;
  whyLabel: string;
  why: string[];
  numbers: { value: string; label: string }[];
  howTitle: string;
  how: { name: string; body: string; footer: string }[];
  whatTitle: string;
  whatIntro: string;
  what: { title: string; body: string }[];
  price: {
    label: string;
    name: string;
    from: string;
    amount: string;
    alt?: string;
    includes: string[];
    note: string;
    after: string;
    cta: string;
  };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  formTitle: string;
  formLede: string;
  side: { b: string; p: string }[];
  phaseWord: string;
};

export const aiEn: AiCopy = {
  lang: "en",
  path: "/ai",
  meta: {
    title: "AI for Business — AI Adaptation & Change Management Workshops | Gregory Chan",
    description:
      "AI adaptation for small and medium businesses in Vancouver and Hong Kong. Change management workshops with owners and teams, then practical AI tools, workflow automation and real-time data systems for Shopify, Square and more. Discovery workshop from CAD $1,500.",
    keywords: [
      "AI for business",
      "AI adaptation",
      "AI adoption",
      "change management",
      "AI change management",
      "AI workshop",
      "AI consultant Vancouver",
      "AI consultant Hong Kong",
      "small business AI",
      "workflow automation",
      "Shopify AI",
      "Square AI",
    ],
  },
  switchLabel: "中文版",
  switchHref: "/ai-zh",
  title: "AI for business",
  lede: "Change management and AI adaptation for small and medium businesses. We start with a workshop about you, your team and your goals — then build AI that fits how you already work.",
  whyLabel: "Why change management first",
  why: [
    "Most AI projects don't fail on the technology. They fail because nobody changed how the work gets done, or the team never trusted the new tool.",
    "For 6+ years I've led change management with global clients — helping teams move to new ways of working, not just new software. I bring the same approach to AI: listen first, find what actually costs you time, and only then pick the tools. The result is a handful of useful solutions your team uses every day, not a pile of subscriptions.",
  ],
  numbers: [
    { value: "6+", label: "Years of change management with global clients" },
    { value: "1,000+", label: "People using AI tools I've built" },
    { value: "3", label: "Workshop languages: English, Cantonese, Mandarin" },
  ],
  howTitle: "How AI adaptation works",
  phaseWord: "Step",
  how: [
    { name: "Discover", body: "A workshop with the owner and the team: goals, what's working, what isn't, and where the hours really go.", footer: "Workshop, interviews, goals" },
    { name: "Map", body: "An AI opportunity map: quick wins ranked by impact, the risks, and what shouldn't be automated at all.", footer: "Priorities, risks, roadmap" },
    { name: "Build", body: "Reusable AI skills for your team, automations between your tools, and systems that talk to your data in real time.", footer: "Skills, automation, data" },
    { name: "Adopt", body: "Training, simple guides and check-ins, so the team actually uses what we built. This is the change-management part.", footer: "Training, support, measure" },
  ],
  whatTitle: "What it can look like",
  whatIntro: "Built around your business, with tools you can keep.",
  what: [
    { title: "AI skills for your team", body: "Reusable instructions for routine work — quotes, customer replies, product descriptions, reports — written in your voice and shared across the team." },
    { title: "Workflow automation", body: "Hand-offs between the tools you already use, so orders, bookings and follow-ups don't need retyping." },
    { title: "Ask your business anything", body: "A system that answers plain-language questions about sales, stock and customers from your live data." },
    { title: "Shopify & Square connections", body: "Connected to your store with your permission, read-only to start, with alerts when something needs attention." },
    { title: "Training & change support", body: "Hands-on sessions, guides and a champion inside the team, so new habits stick after I leave." },
  ],
  price: {
    label: "Start here",
    name: "Discovery workshop",
    from: "From",
    amount: "CAD $1,500",
    includes: [
      "Questionnaire and a short call before we meet",
      "Half-day workshop with the owner and key staff — in Vancouver or online",
      "AI opportunity map with your top 3 quick wins",
      "Recommended tools, costs and next steps",
      "30-minute follow-up call",
    ],
    note: "The workshop fee is credited in full to a pilot project started within 60 days.",
    after: "Pilot projects and ongoing support are quoted after the workshop.",
    cta: "Book a discovery call",
  },
  faqTitle: "Questions",
  faqs: [
    { q: "Do I need to be technical?", a: "No. I explain everything in plain language and design tools your team can use without training in AI." },
    { q: "Will AI replace my staff?", a: "That isn't the goal. The goal is to take repetitive work off people so they can spend time on customers and the work that needs judgement. Good change management brings the team into the process instead of doing it to them." },
    { q: "Is my data safe?", a: "We start with read-only access, the accounts stay yours, and personal data is handled in line with Canada's PIPEDA and Hong Kong's Personal Data (Privacy) Ordinance." },
    { q: "We use Shopify or Square. Can you connect to them?", a: "Yes. With your permission I set up a private connection to your store to read orders, products and customers, and real-time alerts for things like new orders or low stock." },
    { q: "Which AI tools do you use?", a: "Whatever fits: Claude, ChatGPT, Gemini or the AI already built into your tools. No lock-in to one vendor." },
  ],
  formTitle: "Book a discovery call",
  formLede: "Tell me about the business and what you'd like to improve. I'll reply within two working days.",
  side: [
    { b: "Discovery workshop", p: "From CAD $1,500" },
    { b: "Where", p: "Vancouver, Hong Kong or online" },
    { b: "Languages", p: "English, Cantonese, Mandarin" },
  ],
};

export const aiZh: AiCopy = {
  lang: "zh",
  path: "/ai-zh",
  meta: {
    title: "企業 AI 應用 — AI 轉型及變革管理工作坊 | Gregory Chan",
    description:
      "為溫哥華及香港中小企提供 AI 轉型及變革管理服務。先與老闆及團隊進行工作坊，再建立實用的 AI 工具、工作流程自動化，以及連接 Shopify、Square 等即時數據的系統。探索工作坊 CAD $1,500 起。",
    keywords: ["企業 AI", "AI 轉型", "AI 應用", "變革管理", "AI 工作坊", "AI 顧問", "中小企 AI", "工作流程自動化", "溫哥華 AI 顧問", "香港 AI 顧問", "Shopify AI", "Square AI"],
  },
  switchLabel: "English",
  switchHref: "/ai",
  title: "企業 AI 應用",
  lede: "為中小企提供變革管理及 AI 轉型服務。先透過工作坊了解你、你的團隊和目標，再建立真正切合你工作方式的 AI 工具。",
  whyLabel: "為甚麼先做變革管理",
  why: [
    "大部分 AI 項目失敗，問題不在技術，而是工作方式沒有改變，或者團隊從來沒有信任過新工具。",
    "過去六年多，我為環球客戶負責變革管理，協助團隊適應新的工作方式，而不只是換上新軟件。我用同樣的方法處理 AI：先聆聽，找出真正浪費時間的地方，然後才選擇工具。結果是幾個團隊每天都用得上的實用方案，而不是一堆用不著的訂閱。",
  ],
  numbers: [
    { value: "6+", label: "年環球客戶變革管理經驗" },
    { value: "1,000+", label: "人正在使用我建立的 AI 工具" },
    { value: "3", label: "種工作坊語言：英語、廣東話、普通話" },
  ],
  howTitle: "AI 轉型的步驟",
  phaseWord: "步驟",
  how: [
    { name: "了解", body: "與老闆及團隊進行工作坊：目標、做得好與不好的地方，以及時間真正花在哪裡。", footer: "工作坊、訪談、目標" },
    { name: "規劃", body: "AI 機會地圖：按成效排列的快速見效項目、相關風險，以及不應自動化的部分。", footer: "優先次序、風險、路線圖" },
    { name: "建立", body: "團隊可重複使用的 AI 技能、串連現有工具的自動化流程，以及能實時讀取業務數據的系統。", footer: "技能、自動化、數據" },
    { name: "落實", body: "培訓、簡單指南及定期跟進，確保團隊真正用得上。這正是變革管理的部分。", footer: "培訓、支援、衡量成效" },
  ],
  whatTitle: "可以做到甚麼",
  whatIntro: "按你的業務度身設計，工具和帳戶都屬於你。",
  what: [
    { title: "團隊專用 AI 技能", body: "處理日常工作的可重用指令——報價、回覆客人、產品描述、報告——以你品牌的語氣撰寫，全隊共用。" },
    { title: "工作流程自動化", body: "串連你現有的工具，訂單、預約和跟進不用再重複輸入。" },
    { title: "隨時查詢業務數據", body: "用日常語言查詢銷售、存貨和客戶資料，答案直接來自你的即時數據。" },
    { title: "連接 Shopify 及 Square", body: "經你授權後連接店舖，先以唯讀方式開始，有需要留意的情況會即時提醒你。" },
    { title: "團隊培訓及變革支援", body: "實踐培訓、使用指南，並在團隊內培養推動者，讓新習慣在項目完成後持續下去。" },
  ],
  price: {
    label: "由這裡開始",
    name: "探索工作坊",
    from: "起",
    amount: "CAD $1,500",
    alt: "香港客戶 HK$7,800 起",
    includes: [
      "見面前的問卷及簡短通話",
      "半日工作坊，老闆及主要員工一同參與——溫哥華面談或網上進行",
      "AI 機會地圖，列出三個最快見效的項目",
      "建議工具、成本及下一步",
      "30 分鐘跟進通話",
    ],
    note: "如於 60 天內展開試行項目，工作坊費用可全數抵扣。",
    after: "試行項目及持續支援會於工作坊後另行報價。",
    cta: "預約探索通話",
  },
  faqTitle: "常見問題",
  faqs: [
    { q: "我需要懂技術嗎？", a: "不需要。我會用日常語言解釋一切，並設計團隊無需 AI 培訓也能使用的工具。" },
    { q: "AI 會取代我的員工嗎？", a: "這不是目標。目標是把重複性的工作交給 AI，讓員工把時間放在客人和需要判斷力的工作上。好的變革管理會讓團隊參與過程，而不是被動地接受改變。" },
    { q: "我的數據安全嗎？", a: "我們會先以唯讀權限開始，帳戶始終屬於你，個人資料會按照加拿大 PIPEDA 及香港《個人資料（私隱）條例》處理。" },
    { q: "我用 Shopify 或 Square，可以連接嗎？", a: "可以。經你授權後，我會為你的店舖設定私人連接，讀取訂單、產品及客戶資料，並設定新訂單、存貨不足等即時提醒。" },
    { q: "你會用哪些 AI 工具？", a: "按需要選擇：Claude、ChatGPT、Gemini，或你現有工具內置的 AI，不會綁定單一供應商。" },
  ],
  formTitle: "預約探索通話",
  formLede: "告訴我你的業務和想改善的地方，我會在兩個工作天內回覆。",
  side: [
    { b: "探索工作坊", p: "CAD $1,500 起（香港 HK$7,800 起）" },
    { b: "地點", p: "溫哥華、香港或網上" },
    { b: "語言", p: "英語、廣東話、普通話" },
  ],
};
