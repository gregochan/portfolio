/**
 * Copy for the AI for business page, in English (/ai) and Traditional Chinese (/ai-zh).
 * Two engagements: a discovery workshop for small teams (from CAD $1,500 / HK$7,800) and a
 * readiness & change assessment for organisations of 50–500 people (from CAD $7,500 / HK$38,000).
 */

export const aiPrices = { workshop: { cad: 1500, hkd: 7800 }, assessment: { cad: 7500, hkd: 38000 } };

export type AiOffer = { name: string; for: string; amount: string; alt?: string; includes: string[]; featured?: boolean };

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
  phaseWord: string;
  how: { name: string; body: string; footer: string }[];
  whatTitle: string;
  whatIntro: string;
  what: { title: string; body: string }[];
  price: { label: string; title: string; from: string; fromAfter: boolean; offers: AiOffer[]; note: string; after: string; cta: string };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  formTitle: string;
  formLede: string;
  side: { b: string; p: string }[];
  provider: string;
  serviceTypes: string[];
  ui: {
    brand: string;
    nav: { approach: string; capabilities: string; engagements: string; faq: string };
    eyebrow: string;
    heroTitle: string;
    heroLede: string;
    secondaryCta: string;
    trust: string[];
    credTitle: string;
    credNote: string;
    portfolio: string;
    footer: string;
  };
};

export const aiEn: AiCopy = {
  lang: "en",
  path: "/ai",
  meta: {
    title: "AI Adaptation & Change Management Consultant | AI for Business | Gregory Chan",
    description:
      "AI adaptation led as a change programme, for mid-sized organisations and growing businesses in Vancouver and Hong Kong. AI strategy, readiness assessments, executive and team workshops, structured change management, data readiness checks, governance and measurable ROI.",
    keywords: [
      "AI adaptation",
      "AI change management",
      "change management consultant",
      "AI adoption strategy",
      "AI readiness assessment",
      "AI strategy consultant",
      "AI workshop for leadership",
      "AI governance",
      "AI consultant Vancouver",
      "AI consultant Hong Kong",
      "AI for mid-sized business",
      "workflow automation",
    ],
  },
  switchLabel: "中文版",
  switchHref: "/ai-zh",
  title: "AI for business",
  lede: "AI adaptation, led as a change programme. I help leadership teams decide where AI creates real value — then bring their people with them, from the boardroom to the front line.",
  whyLabel: "Strategy before software",
  why: [
    "AI adoption is a people challenge before it is a technology one.",
    "I'm a strategist with 6+ years leading change management for global clients, facilitating workshops for organisations of up to 500 employees — from C-suite alignment sessions to front-line teams. I apply a structured, research-based change method to AI adaptation: build awareness and buy-in, give people the knowledge and ability to work differently, and reinforce it until it becomes how work gets done.",
    "Most of the work is listening — and sometimes saying no. Messy workflows and disconnected systems usually matter more than the model, and the right answer may be one use case, simple automation or no AI at all. What's left is a focused set of solutions people actually use, measured against business goals, not novelty.",
  ],
  numbers: [
    { value: "6+", label: "Years leading change management with global clients" },
    { value: "500", label: "Employees in the largest organisations I've facilitated, C-suite to front line" },
    { value: "1,000+", label: "People using AI tools I've built" },
  ],
  howTitle: "The engagement",
  phaseWord: "Phase",
  how: [
    { name: "Assess", body: "Stakeholder interviews, a team survey and a review of workflows and systems establish a baseline — including whether the data is available, accurate, secure and connected.", footer: "Readiness, data, stakeholders" },
    { name: "Align", body: "Facilitated sessions with leadership narrow “AI for everything” into realistic priorities and agree how success will be measured, so investment follows strategy.", footer: "Vision, priorities, KPIs" },
    { name: "Build", body: "The simplest solution that works: automation, AI skills and agents, search across your documents, or analytics — built by me or alongside your engineering team.", footer: "Use cases, automation, integration" },
    { name: "Embed", body: "Training, champions and reinforcement move people to lasting adoption, with time saved, cost, accuracy and usage measured against the baseline.", footer: "Adoption, governance, ROI" },
  ],
  whatTitle: "Capabilities",
  whatIntro: "From strategy to working systems, with one consultant accountable throughout.",
  what: [
    { title: "AI strategy & roadmap", body: "Use cases prioritised by value, effort and risk, with a phased 90-day and 12-month roadmap." },
    { title: "Change management", body: "Stakeholder mapping, impact assessments, sponsor coaching, and communication, training and reinforcement plans." },
    { title: "Leadership & team workshops", body: "Facilitated sessions for executives, managers and front-line teams — in English, Cantonese or Mandarin." },
    { title: "Data readiness & solution design", body: "Is the data available, accurate, secure and connected? Then the right tool for the job: automation, machine learning, AI agents, retrieval (RAG) or predictive analytics." },
    { title: "Build & integration", body: "Prototypes, reusable AI skills, agents and integrations with your systems, including Shopify and Square — delivered directly or with your internal team." },
    { title: "Governance & responsible use", body: "An AI usage policy, data privacy aligned with PIPEDA and Hong Kong's PDPO, and guardrails your teams understand." },
    { title: "Measurement & ROI", body: "Baselines and KPIs agreed up front — time saved, cost, accuracy and adoption — reported back to leadership." },
  ],
  price: {
    label: "Engagements",
    title: "Where to start",
    from: "From",
    fromAfter: false,
    offers: [
      {
        name: "Discovery workshop",
        for: "For small businesses and teams of up to 50",
        amount: "CAD $1,500",
        includes: [
          "Owner interview and anonymous team survey",
          "Review of current tools, subscriptions and data",
          "3-hour facilitated workshop",
          "AI adaptation plan: top 3 quick wins and a 90-day roadmap",
          "Starter pack of 3 ready-to-use AI skills",
          "30 days of email support",
        ],
      },
      {
        name: "AI readiness & change assessment",
        for: "For organisations of 50–500 employees",
        amount: "CAD $7,500",
        featured: true,
        includes: [
          "Executive alignment session with the leadership team",
          "Stakeholder interviews across departments",
          "Organisation-wide readiness survey",
          "Workflow, systems and data readiness review",
          "Facilitated workshops with key teams",
          "AI strategy, prioritised use cases and a 12-month roadmap",
          "Success measures and an ROI baseline",
          "Change management plan: impacts, sponsors, champions, communications and training",
          "Readout presentation to leadership",
        ],
      },
    ],
    note: "Workshop and assessment fees are credited in full to implementation started within 60 days.",
    after: "Implementation and ongoing change support are scoped and quoted after the assessment.",
    cta: "Book an introductory call",
  },
  faqTitle: "Questions",
  faqs: [
    { q: "What size of organisation do you work with?", a: "From owner-led businesses to organisations of around 500 employees. The approach scales: smaller teams start with a focused workshop; larger organisations get a structured assessment involving leadership and several teams." },
    { q: "What change methodology do you use?", a: "A structured, research-based method that moves people through awareness, desire, knowledge, ability and reinforcement — adapted to the pace of AI adoption, with clear sponsors, champions and measures." },
    { q: "Will you always recommend AI?", a: "No. Sometimes the best return comes from fixing a workflow, connecting two systems or simple automation. Preventing an expensive project that isn't ready is part of the job." },
    { q: "Will AI replace our people?", a: "That isn't the goal. The goal is to take repetitive work off people so they can focus on customers and the work that needs judgement. Good change management brings teams into the process instead of doing it to them." },
    { q: "How do you handle our data?", a: "We start with read-only access, accounts stay yours, and personal data is handled in line with Canada's PIPEDA and Hong Kong's Personal Data (Privacy) Ordinance." },
    { q: "We use Shopify or Square. Can you connect to them?", a: "Yes. With your permission I set up a private connection to read orders, products and customers, plus real-time alerts for events such as new orders or low stock." },
    { q: "Which AI tools do you use?", a: "Whatever fits the organisation: Claude, ChatGPT, Gemini or the AI built into the tools you already use. No lock-in to one vendor." },
  ],
  formTitle: "Book an introductory call",
  formLede: "Tell me about your organisation and what you'd like to change. I'll reply within two working days.",
  side: [
    { b: "Discovery workshop", p: "From CAD $1,500" },
    { b: "Readiness & change assessment", p: "From CAD $7,500" },
    { b: "Where", p: "Vancouver, Hong Kong or online" },
    { b: "Languages", p: "English, Cantonese, Mandarin" },
  ],
  provider: "AI adaptation & change management strategist",
  ui: {
    brand: "AI Advisory",
    nav: { approach: "Approach", capabilities: "Capabilities", engagements: "Engagements", faq: "FAQ" },
    eyebrow: "AI adaptation & change management",
    heroTitle: "Make AI work for your people, not around them.",
    heroLede: "I help leadership teams decide where AI creates real value — then bring their people with them, from the boardroom to the front line.",
    secondaryCta: "View engagements",
    trust: ["Vancouver", "Hong Kong", "Online"],
    credTitle: "Track record",
    credNote: "Workshops in English, Cantonese and Mandarin.",
    portfolio: "Design portfolio",
    footer: "AI adaptation & change management for growing organisations.",
  },
  serviceTypes: ["AI adaptation", "AI change management", "AI strategy", "AI readiness assessment", "Leadership workshops", "Workflow automation"],
};

export const aiZh: AiCopy = {
  lang: "zh",
  path: "/ai-zh",
  meta: {
    title: "AI 轉型及變革管理顧問 | 企業 AI 應用 | Gregory Chan",
    description:
      "以變革管理方式推動 AI 轉型，服務溫哥華及香港的中型機構與成長中企業。提供 AI 策略、準備度評估、管理層及團隊工作坊、結構化變革管理、數據準備度檢視、AI 治理及可衡量的投資回報。",
    keywords: ["AI 轉型", "AI 變革管理", "變革管理顧問", "AI 策略顧問", "AI 準備度評估", "企業 AI", "AI 工作坊", "AI 治理", "溫哥華 AI 顧問", "香港 AI 顧問", "中型企業 AI", "工作流程自動化"],
  },
  switchLabel: "English",
  switchHref: "/ai",
  title: "企業 AI 應用",
  lede: "以變革管理的方式推動 AI 轉型。我協助管理層找出 AI 真正創造價值的地方，並帶領員工一同前進——由董事會到前線。",
  whyLabel: "策略先於工具",
  why: [
    "AI 轉型首先是人的挑戰，其次才是技術。",
    "我是一名策略顧問，擁有六年以上為環球客戶主導變革管理的經驗，曾為最多 500 名員工規模的機構主持工作坊——由最高管理層的共識會議到前線團隊。我以經研究驗證的結構化變革方法推動 AI 轉型：建立認知與認同，讓員工具備新工作方式所需的知識與能力，並持續鞏固，直至成為日常的工作方式。",
    "大部分工作是聆聽——有時還要說「不」。混亂的流程和互不相通的系統，往往比 AI 模型更關鍵；正確答案可能是只做一個應用場景、簡單的自動化，甚至完全不用 AI。最後留下的，是一套員工真正會用的方案，以業務目標衡量，而不是追逐新奇。",
  ],
  numbers: [
    { value: "6+", label: "年為環球客戶主導變革管理" },
    { value: "500", label: "名員工——我主持工作坊的最大機構規模，由最高管理層到前線" },
    { value: "1,000+", label: "人正在使用我建立的 AI 工具" },
  ],
  howTitle: "合作流程",
  phaseWord: "階段",
  how: [
    { name: "評估", body: "透過持份者訪談、團隊問卷，以及檢視工作流程和系統，建立清晰基線——包括數據是否齊全、準確、安全及互相連通。", footer: "準備度、數據、持份者" },
    { name: "共識", body: "與管理層進行引導式工作坊，把「甚麼都用 AI」收窄為切實可行的優先項目，並議定成效的衡量方法，確保投資配合策略。", footer: "願景、優先次序、KPI" },
    { name: "建立", body: "採用最簡單而有效的方案：自動化、AI 技能及代理、文件檢索或數據分析——由我建立，或與你的工程團隊合作。", footer: "應用場景、自動化、系統整合" },
    { name: "鞏固", body: "透過培訓、內部推動者及持續強化，讓員工持久採用，並以基線衡量節省的時間、成本、準確度及使用率。", footer: "採用、治理、投資回報" },
  ],
  whatTitle: "服務範疇",
  whatIntro: "由策略到落實，一位顧問全程負責。",
  what: [
    { title: "AI 策略及路線圖", body: "按價值、投入及風險排列應用場景，並制定 90 天及 12 個月的分階段路線圖。" },
    { title: "變革管理", body: "持份者分析、影響評估、支持者指導，以及溝通、培訓和強化計劃。" },
    { title: "管理層及團隊工作坊", body: "為高層、經理及前線團隊主持工作坊——可用英語、廣東話或普通話進行。" },
    { title: "數據準備度及方案設計", body: "數據是否齊全、準確、安全及互相連通？然後選擇合適的工具：自動化、機器學習、AI 代理、檢索增強生成（RAG）或預測分析。" },
    { title: "建立及系統整合", body: "原型、可重用的 AI 技能、AI 代理，以及與現有系統（包括 Shopify 及 Square）的整合——由我直接交付，或與你的內部團隊合作。" },
    { title: "治理及負責任使用", body: "AI 使用政策、符合 PIPEDA 及香港《個人資料（私隱）條例》的數據私隱安排，以及團隊易於理解的使用守則。" },
    { title: "成效衡量及投資回報", body: "事先議定基線及 KPI——節省時間、成本、準確度及採用率——並向管理層匯報。" },
  ],
  price: {
    label: "合作方案",
    title: "由這裡開始",
    from: "起",
    fromAfter: true,
    offers: [
      {
        name: "探索工作坊",
        for: "適合小型企業及 50 人以下團隊",
        amount: "CAD $1,500",
        alt: "香港 HK$7,800 起",
        includes: ["老闆訪談及匿名團隊問卷", "檢視現有工具、訂閱及數據", "三小時引導式工作坊", "AI 轉型計劃：三個最快見效項目及 90 天路線圖", "入門套件：三個即用的 AI 技能", "30 天電郵支援"],
      },
      {
        name: "AI 準備度及變革評估",
        for: "適合 50 至 500 名員工的機構",
        amount: "CAD $7,500",
        alt: "香港 HK$38,000 起",
        featured: true,
        includes: [
          "與管理層進行高層共識會議",
          "跨部門持份者訪談",
          "全機構準備度問卷",
          "工作流程、系統及數據準備度檢視",
          "與主要團隊進行引導式工作坊",
          "AI 策略、優先應用場景及 12 個月路線圖",
          "成效指標及投資回報基線",
          "變革管理計劃：影響、支持者、推動者、溝通及培訓",
          "向管理層匯報成果",
        ],
      },
    ],
    note: "如於 60 天內展開落實項目，工作坊及評估費用可全數抵扣。",
    after: "落實項目及持續變革支援會於評估後另行報價。",
    cta: "預約初步通話",
  },
  faqTitle: "常見問題",
  faqs: [
    { q: "你合作的機構規模有多大？", a: "由老闆主導的小型企業，到約 500 名員工的機構。方法可按規模調整：小型團隊適合聚焦的工作坊；較大型機構則適合包括管理層及多個團隊的結構化評估。" },
    { q: "你採用甚麼變革管理方法？", a: "經研究驗證的結構化方法，帶領員工經歷認知、意願、知識、能力及強化五個階段，並按 AI 轉型的步伐調整，設有清晰的支持者、推動者及衡量指標。" },
    { q: "你一定會建議用 AI 嗎？", a: "不一定。有時最高的回報來自改善流程、連接兩個系統或簡單的自動化。及早阻止一個未準備好的昂貴項目，也是我的工作。" },
    { q: "AI 會取代我們的員工嗎？", a: "這不是目標。目標是把重複性的工作交給 AI，讓員工專注於客人和需要判斷力的工作。好的變革管理會讓團隊參與過程，而不是被動地接受改變。" },
    { q: "你們如何處理我們的數據？", a: "我們會先以唯讀權限開始，帳戶始終屬於你，個人資料會按照加拿大 PIPEDA 及香港《個人資料（私隱）條例》處理。" },
    { q: "我們用 Shopify 或 Square，可以連接嗎？", a: "可以。經你授權後，我會設定私人連接，讀取訂單、產品及客戶資料，並設定新訂單、存貨不足等即時提醒。" },
    { q: "你會用哪些 AI 工具？", a: "按機構需要選擇：Claude、ChatGPT、Gemini，或你現有工具內置的 AI，不會綁定單一供應商。" },
  ],
  formTitle: "預約初步通話",
  formLede: "介紹你的機構及希望改善的地方，我會在兩個工作天內回覆。",
  side: [
    { b: "探索工作坊", p: "CAD $1,500 起（香港 HK$7,800 起）" },
    { b: "準備度及變革評估", p: "CAD $7,500 起（香港 HK$38,000 起）" },
    { b: "地點", p: "溫哥華、香港或網上" },
    { b: "語言", p: "英語、廣東話、普通話" },
  ],
  provider: "AI 轉型及變革管理策略顧問",
  ui: {
    brand: "AI 顧問",
    nav: { approach: "合作流程", capabilities: "服務範疇", engagements: "合作方案", faq: "常見問題" },
    eyebrow: "AI 轉型及變革管理",
    heroTitle: "讓 AI 真正融入\n你的團隊。",
    heroLede: "我協助管理層找出 AI 真正創造價值的地方，並帶領員工一同前進——由董事會到前線。",
    secondaryCta: "查看合作方案",
    trust: ["溫哥華", "香港", "網上"],
    credTitle: "經驗",
    credNote: "工作坊可以英語、廣東話或普通話進行。",
    portfolio: "設計作品集",
    footer: "為成長中的機構提供 AI 轉型及變革管理。",
  },
  serviceTypes: ["AI 轉型", "AI 變革管理", "AI 策略", "AI 準備度評估", "管理層工作坊", "工作流程自動化"],
};
