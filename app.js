(() => {
  'use strict';

  const i18n = {
    zh: {
      brandTag: 'OT 架構 × 工業 AI',
      navFramework: '能力金字塔',
      navArch: '冗餘架構模擬',
      navProjects: '核心專案',
      navJourney: '職涯軌跡',
      navCreds: '證照與榮譽',
      navContact: '聯絡 / 履歷',
      heroBadge: 'SINGLE-PLC FAILURE SHUTDOWNS: 0 / YR · 12+ GLOBAL FABS',
      heroName: '楊育銘 Yuming Yang',
      heroHeadline: '從設備現場走到 12 廠區冗餘 OT 架構，<br />以 AI 與流程自動化創造可量化價值。',
      heroSubtitle:
        '具備約 9 年半導體自動化、設備軟硬體整合與高可用廠務 OT 系統規劃經驗。擅長將複雜底層控制架構轉化為「零停機風險」與「跨廠區人效提升」的實際商業成果。',
      lensLabel: '面試官快速視角：',
      lensAll: '全覽價值',
      lensOt: '廠務 OT / 可靠度主管',
      lensAi: '智慧製造 / AI 轉型主管',
      lensEq: '設備 / 自動化整合主管',
      calloutAllTitle: '全棧工業整合視角：',
      calloutAllBody:
        '橫跨設備開發（ABON / ULVAC）至晶圓廠務核心架構（UMC），同時具備 Siemens S7-410-5H 冗餘架構規劃能力與全公司認證的 AI 種子講師實戰力。',
      calloutOtTitle: '高可用 OT 架構視角：',
      calloutOtBody:
        '主導 12 廠區 PLC 架構規劃與 40+ 套 S7-410-5H × ET200SP HA R1 冗餘系統協作，建立雙環 PROFINET 與備品生命週期管理，達成單一 PLC 故障零停機／零報廢。',
      calloutAiTitle: '工業 AI 與數位轉型視角：',
      calloutAiBody:
        '擔任 UMC 全公司優良講師（AI 工具種子講師），主導 n8n、RPA、Python、Cupola360 與 AI-CCTV 落地海內外 12+ 廠區，年省約 10 人力當量並縮短 67% 巡檢時間。',
      calloutEqTitle: '設備軟硬體與現場整合視角：',
      calloutEqBody:
        '獨立完成 96 套 LD/ULD 現場 Commissioning（對接 AMAT / TEL / Daifuku），精通 C# / Delphi、OrCAD / Altium 電路設計與 PLC Scan Timing RCA，實現設備降本 10%。',
      ctaProjects: '探索 6 大實戰案例 ↓',
      ctaSim: '體驗冗餘架構模擬',
      ctaPortfolio: '作品集 PDF ↗',
      kpi1Val: '0 件 / 年',
      kpi1Label: '單一 PLC 故障造成停機與產品報廢',
      kpi1Meta: '40+ 套冗餘系統協作 · 12 個廠區架構規劃',
      kpi2Val: '10 人力 / 年',
      kpi2Label: 'AI / RPA / n8n 流程自動化年省人力',
      kpi2Meta: '推廣至海內外 12+ 廠區 · 作業時間 -60~80%',
      kpi3Label: 'Cupola360 智慧巡檢單次時間縮短',
      kpi3Meta: '30 min → 10 min · 100% 數位化追蹤',
      kpi4Val: '96 套 / -10%',
      kpi4Label: 'LD/ULD 全數驗收 & 濺鍍硬體模組降本',
      kpi4Meta: '100% Commissioning · ENTRON 電路優化',
      fwTitle: '從工具操作到商業價值創造：四層能力架構',
      fwDesc: '點擊任一層級查看我在半導體廠務與自動化工程中的實戰角色與技術堆疊。',
      t4Title: '價值創造（參與並創造實際價值）',
      t4Items: '可靠度改善 · 成本優化 · 效率提升 · 系統智能化 / AI 應用',
      t3Title: '廠務系統（與系統負責人共同協作）',
      t3Items: '電力 Electrical · 空調 HVAC · 純水 Water · 氣體 Gas · CDA',
      t2Title: '技術功能（運用工具解決實際問題）',
      t2Items: '控制 Control · 通訊 Communication · 監視 Monitoring · 資料分析 Data Analysis',
      t1Title: '工程與數位工具（熟悉並實際使用）',
      t1Items: 'Siemens / Rockwell / Mitsubishi PLC · ProfetAI · GE Csense · RPA · n8n',
      archTitle: '高可用廠務 PLC 雙環冗餘架構：互動式容錯模擬',
      archDesc:
        '在 12 廠區規劃與 40+ 套新建廠系統協作中導入的 Siemens S7-410-5H × ET200SP HA R1 架構。點擊下方故障情境按鈕，立即觀察系統如何維持「0 停機」。',
      simNormal: '✅ 正常雙冗餘運行 (Normal R1)',
      simCpuFault: '⚠️ 模擬 CPU A 單點故障',
      simRingFault: '🔌 模擬 PROFINET Ring A 斷線',
      simMigration: '🔄 ET200M → ET200SP HA 現代化對比',
      migAsIs: 'AS-IS · 既有架構風險',
      migToBe: 'TO-BE · 現代化高可用架構',
      migOld1: 'ET200M / PROFIBUS 面臨產品生命週期與備品斷料風險',
      migOld2: '單鏈路或舊型網路容錯彈性有限，維護停機影響面較大',
      migOld3: '後續擴充頻寬與智慧化感測整合受限',
      migNew1: '雙 CPU 熱備援 + 兩組獨立 PROFINET Ring 與雙電源架構',
      migNew2: '大幅降低設備停產、備品汰換與生命週期維護風險',
      migNew3: '建立可持續擴充平台，無縫接軌數位轉型與數據採集',
      projTitle: '六大實戰專案：從現場除錯到跨廠區架構與 AI 轉型',
      projDesc: '依照目標職務篩選案例，點擊卡片檢視完整「問題 → 我的角色 → 技術架構 → 量化成果」。',
      filterAll: '全部專案 (6)',
      filterOt: 'OT 冗餘與遷移架構 (2)',
      filterAi: 'AI / RPA 與智慧巡檢 (2)',
      filterEq: '設備整合與硬體優化 (2)',
      journeyTitle: '9+ 年職涯演進：從單機設備現場走向 12 廠區系統與 AI 整合',
      credTitle: '專業認證、講師榮譽與技術圖譜',
      credAwardsTitle: '🏆 學歷、榮譽與專業證照',
      credStackTitle: '🛠️ 跨領域技術堆疊',
      contactTitle: '想在下一階段團隊建立更穩定、更智慧的 OT 與自動化系統嗎？',
      contactDesc: '歡迎透過 Email、LinkedIn 聯繫面試，或直接下載中英文履歷與完整視覺作品集。',
      dlTitle: '📄 履歷與作品集檔案下載',
      dlZh: '中文完整履歷 (PDF)',
      dlEn: '英文履歷 (PDF)',
      dlPort: '技術專案作品集簡報 (8 頁 PDF)',
      footerNote: '為面試官打造的零阻力價值展示網頁 · 支援 GitHub Pages 部署'
    },
    en: {
      brandTag: 'OT Architecture × Industrial AI',
      navFramework: 'Framework',
      navArch: 'Redundancy Sim',
      navProjects: 'Case Studies',
      navJourney: 'Career',
      navCreds: 'Credentials',
      navContact: 'Contact / CV',
      heroBadge: 'SINGLE-PLC FAILURE SHUTDOWNS: 0 / YR · 12+ GLOBAL FABS',
      heroName: 'Yuming Yang (楊育銘)',
      heroHeadline:
        'From Field Equipment to 12-Fab Redundant OT Architecture & Measurable Industrial AI Impact.',
      heroSubtitle:
        '9+ years across semiconductor equipment integration and mission-critical facility OT control systems. Proven track record turning complex PLC/network engineering into zero-downtime reliability and scalable automation.',
      lensLabel: 'Interviewer Lens:',
      lensAll: 'Full Profile',
      lensOt: 'Facility OT / Reliability Lead',
      lensAi: 'Smart Mfg / AI Transformation',
      lensEq: 'Equipment / Automation Lead',
      calloutAllTitle: 'Full-Stack Industrial Profile: ',
      calloutAllBody:
        'Bridges hands-on equipment commissioning (ABON / ULVAC) with 12-fab OT redundancy planning (UMC) and enterprise-recognized AI/RPA rollout saving 10 MP/year.',
      calloutOtTitle: 'OT High-Availability Lens: ',
      calloutOtBody:
        'Planned facility PLC architecture across 12 sites and collaborated on 40+ S7-410-5H × ET200SP HA R1 dual-ring PROFINET systems achieving 0 single-PLC-failure shutdowns/year.',
      calloutAiTitle: 'Digital Transformation Lens: ',
      calloutAiBody:
        'UMC Company Excellent Instructor for AI tools; deployed n8n, RPA, Python, Cupola360, and AI-CCTV across 12+ global sites, saving ~10 MP/year and cutting inspection time by 67%.',
      calloutEqTitle: 'Equipment & Hardware Lens: ',
      calloutEqBody:
        'Delivered 100% commissioning across 96 LD/ULD systems (AMAT / TEL / Daifuku), solved robot random stops via PLC scan timing RCA, and cut ENTRON hardware module cost by 10%.',
      ctaProjects: 'Explore 6 Case Studies ↓',
      ctaSim: 'Try Redundancy Simulator',
      ctaPortfolio: 'Portfolio PDF ↗',
      kpi1Val: '0 / yr',
      kpi1Label: 'Single-PLC Failure Shutdowns & Scrap',
      kpi1Meta: '40+ Redundant Systems · 12 Fabs Architecture',
      kpi2Val: '10 MP / yr',
      kpi2Label: 'AI / RPA / n8n Annual Manpower Savings',
      kpi2Meta: '12+ Global Sites · 60–80% Task Time Reduction',
      kpi3Label: 'Cupola360 Smart Inspection Time Cut',
      kpi3Meta: '30 min → 10 min · 100% Digital Traceability',
      kpi4Val: '96 Sets / -10%',
      kpi4Label: 'LD/ULD Commissioning & Hardware Cost Cut',
      kpi4Meta: '100% Acceptance · ENTRON Circuit Optimization',
      fwTitle: 'From Engineering Tools to Business Value: 4-Tier Capability Framework',
      fwDesc: 'Select any tier to inspect my operational scope, engineering methods, and verified outcomes.',
      t4Title: 'Business Value Creation (Involved in Delivering Value)',
      t4Items: 'Reliability Improvement · Cost Optimization · Efficiency · AI Application',
      t3Title: 'Facility Systems (Co-work with System Owners)',
      t3Items: 'Electrical · HVAC · Pure Water · Gas · CDA Systems',
      t2Title: 'Technical Functions (Apply Tools to Solve Problems)',
      t2Items: 'Control · Communication · Monitoring · Data Analysis',
      t1Title: 'Engineering & Digital Tools (Actively Used)',
      t1Items: 'Siemens / Rockwell / Mitsubishi PLC · ProfetAI · GE Csense · RPA · n8n',
      archTitle: 'Facility PLC High-Availability Architecture: Interactive Failover Demo',
      archDesc:
        'Siemens S7-410-5H × ET200SP HA R1 architecture deployed across 12 fabs and 40+ new facility systems. Trigger a fault scenario below to verify zero-downtime continuity.',
      simNormal: '✅ Normal Dual Redundancy (R1)',
      simCpuFault: '⚠️ Simulate CPU A Single Fault',
      simRingFault: '🔌 Simulate PROFINET Ring A Cut',
      simMigration: '🔄 ET200M → ET200SP HA Migration',
      migAsIs: 'AS-IS · Legacy Risk Profile',
      migToBe: 'TO-BE · Modernized Architecture',
      migOld1: 'ET200M / PROFIBUS DP facing end-of-life & spare part obsolescence risk',
      migOld2: 'Limited network fault tolerance and broader maintenance downtime impact',
      migOld3: 'Constrained bandwidth for scalable sensing and smart factory integration',
      migNew1: 'Hot-standby dual CPUs + two independent PROFINET rings + dual power',
      migNew2: 'Minimizes unplanned shutdown exposure and long-term maintenance risk',
      migNew3: 'Scalable digital-ready platform for continuous OT data integration',
      projTitle: '6 Core Case Studies: Field Integration, OT Architecture & AI Rollout',
      projDesc: 'Filter by target role and click any card to inspect Problem → Role → Architecture → Result.',
      filterAll: 'All Projects (6)',
      filterOt: 'OT Redundancy & Migration (2)',
      filterAi: 'AI / RPA & Smart Inspection (2)',
      filterEq: 'Equipment & Hardware (2)',
      journeyTitle: '9+ Years Progression: Equipment Commissioning to Global Fab OT & AI',
      credTitle: 'Credentials, Honors & Cross-Domain Stack',
      credAwardsTitle: '🏆 Education, Awards & Certifications',
      credStackTitle: '🛠️ Cross-Domain Technical Stack',
      contactTitle: 'Ready to build more reliable, intelligent OT and automation systems?',
      contactDesc: 'Reach out via Email or LinkedIn, or download my bilingual resumes and full visual portfolio.',
      dlTitle: '📄 Resume & Portfolio Downloads',
      dlZh: 'Traditional Chinese Resume (PDF)',
      dlEn: 'English Resume (PDF)',
      dlPort: 'Visual Technical Portfolio (8-Page PDF)',
      footerNote: 'Designed for instant executive & engineering evaluation · GitHub Pages Ready'
    }
  };

  const tierDetails = {
    4: {
      zh: {
        kicker: 'TIER 4 · BUSINESS IMPACT',
        title: '參與並創造可量化的營運價值',
        desc: '不只是把程式寫完，而是從停機風險、人力成本、巡檢效率與設備 BOM 成本四個維度，直接對準廠務與製造端最在意的 KPI。',
        bullets: [
          '可靠度改善：單一 PLC 故障造成停機與產品報廢維持 0 件/年',
          '效率與人力：AI / RPA / n8n 跨 12+ 海內外廠區年省 10 人力當量；Cupola360 巡檢縮短 67%',
          '成本優化：ENTRON 濺鍍設備元件替代與模組化設計降低約 10% 硬體成本',
          '智能化推進：獲頒 2025 UMC 全公司優良講師，推動廠務 AI 工具落地'
        ],
        chips: ['0 Downtime/Yr', '10 MP/Yr Saved', '67% Faster Inspection', '-10% HW Cost']
      },
      en: {
        kicker: 'TIER 4 · BUSINESS IMPACT',
        title: 'Delivering Measurable Operational Value',
        desc: 'Moving beyond code delivery to drive quantifiable reliability, manpower savings, inspection speed, and hardware cost reduction.',
        bullets: [
          'Reliability: 0 single-PLC-failure shutdowns or product scrap incidents per year',
          'Efficiency: 10 MP/year saved via AI/RPA across 12+ sites; 67% shorter inspection cycle',
          'Cost Optimization: 10% hardware module cost reduction on ENTRON sputtering equipment',
          'Enablement: 2025 UMC Company Excellent Instructor driving practical AI adoption'
        ],
        chips: ['0 Downtime/Yr', '10 MP/Yr Saved', '67% Faster Inspection', '-10% HW Cost']
      }
    },
    3: {
      zh: {
        kicker: 'TIER 3 · FACILITY SYSTEMS',
        title: '跨足五大關鍵廠務系統協作',
        desc: '擔任 OT 控制系統窗口，與各廠務系統 Owner 協作新建廠建置、既有廠遷移與系統異常根本原因分析（RCA）。',
        bullets: [
          '電力系統 (Electrical) & 空調系統 (HVAC) 高可用監控整合',
          '純水系統 (Water)、氣體系統 (Gas) 與壓縮乾燥空氣 (CDA) 冗餘架構規劃',
          '規劃 12 個廠區控制架構並協作約 40 套新建廠冗餘系統',
          '跨系統設備通訊對接：Applied Materials、TEL、Daifuku Stocker'
        ],
        chips: ['Electrical', 'HVAC', 'Pure Water', 'Gas', 'CDA', '12 Fabs']
      },
      en: {
        kicker: 'TIER 3 · FACILITY SYSTEMS',
        title: 'Co-Working Across 5 Core Facility Systems',
        desc: 'Partnering with facility system owners on greenfield deployments, brownfield migrations, and root-cause analysis.',
        bullets: [
          'High-availability monitoring & control for Electrical and HVAC systems',
          'Redundant PLC architectures for Pure Water, Specialty Gas, and CDA',
          'Architected control standards across 12 fabs and 40+ redundant facility systems',
          'Upstream semiconductor tool handshakes: AMAT, TEL, and Daifuku Stocker'
        ],
        chips: ['Electrical', 'HVAC', 'Pure Water', 'Gas', 'CDA', '12 Fabs']
      }
    },
    2: {
      zh: {
        kicker: 'TIER 2 · ENGINEERING FUNCTIONS',
        title: '運用跨領域功能解決複雜現場問題',
        desc: '結合底層控制邏輯、工業網路通訊、PC/SCADA 監視與數據分析，快速定位深層硬體與時序瓶頸。',
        bullets: [
          '控制 (Control)：冗餘 CPU 切換邏輯、SIMIT 數位孿生測試驗證、設備軟體開發',
          '通訊 (Communication)：雙環 PROFINET、PROFIBUS、CC-Link / IE、Ethernet / SECS',
          '監視 (Monitoring)：GOT2000 HMI、C# / Delphi 操作介面、AI-CCTV 與數位巡檢看板',
          '資料分析 (Data Analysis)：PLC Scan Timing 時序分析與跨系統資料自動化整合'
        ],
        chips: ['PROFINET R1', 'CC-Link IE', 'PLC Scan RCA', 'REST API', 'Digital Twin']
      },
      en: {
        kicker: 'TIER 2 · ENGINEERING FUNCTIONS',
        title: 'Applying Engineering Functions to Real Bottlenecks',
        desc: 'Connecting PLC control logic, deterministic industrial networks, HMI/SCADA monitoring, and analytics to isolate root causes.',
        bullets: [
          'Control: Dual-CPU redundancy design, SIMIT digital twin validation, PC equipment software',
          'Communication: Redundant PROFINET, PROFIBUS, CC-Link / IE, Ethernet / SECS handshakes',
          'Monitoring: GOT2000 HMI, C#/Delphi UI, AI-CCTV, and Cupola360 inspection dashboards',
          'Data Analysis: PLC scan timing diagnostics and cross-system automated data pipelines'
        ],
        chips: ['PROFINET R1', 'CC-Link IE', 'PLC Scan RCA', 'REST API', 'Digital Twin']
      }
    },
    1: {
      zh: {
        kicker: 'TIER 1 · TOOLS & PLATFORMS',
        title: '紮實的自動化與 AI 數位工具實戰庫',
        desc: '同時掌握三大主流工業 PLC 生態系與現代化數位自動化工具，並擔任原廠技術評估與生命週期管理窗口。',
        bullets: [
          '自動化工具：Siemens (S7-410-5H / ET200SP HA / SIMIT)、Rockwell (Allen-Bradley)、Mitsubishi (MELSEC Q / GOT2000)',
          'AI / 數位工具：ProfetAI（資料預測分析）、GE Csense（製程建模與回控）、n8n、RPA、Python / Flask、SQL Server',
          '硬體設計與開發：C#、Delphi、OrCAD、Altium Designer PCB Layout'
        ],
        chips: ['Siemens S7-410-5H', 'Rockwell', 'Mitsubishi Q', 'n8n', 'ProfetAI', 'GE Csense', 'Python']
      },
      en: {
        kicker: 'TIER 1 · TOOLS & PLATFORMS',
        title: 'Hands-On Automation & Digital Toolset',
        desc: 'Proficient across major PLC vendors and modern digital automation tools, serving as vendor technical liaison for evaluation and lifecycle management.',
        bullets: [
          'Automation: Siemens (S7-410-5H / ET200SP HA / SIMIT), Rockwell (Allen-Bradley), Mitsubishi (MELSEC Q / GOT2000)',
          'AI & Digital: ProfetAI (predictive analytics), GE Csense (process modeling), n8n, RPA, Python / Flask, SQL Server',
          'Software & Hardware CAD: C#, Delphi, OrCAD, Altium Designer PCB Layout'
        ],
        chips: ['Siemens S7-410-5H', 'Rockwell', 'Mitsubishi Q', 'n8n', 'ProfetAI', 'GE Csense', 'Python']
      }
    }
  };

  const simConfigs = {
    normal: {
      zh: {
        statusClass: 'tel-ok',
        statusText: 'SYSTEM NORMAL · R1 DUAL ACTIVE',
        title: '雙 CPU + 雙 PROFINET 環網即時同步運行',
        desc: 'CPU A 擔任 Master 主控，CPU B 處於熱同步備援（Hot Sync）。兩組獨立 PROFINET Ring 與冗餘交換器同時連接 ET200SP HA R1 雙介面模組與雙電源。',
        metrics: [
          ['控制可用狀態', '正常運行 (0 停機)'],
          ['CPU A / CPU B', 'MASTER / HOT STANDBY'],
          ['PROFINET Ring A / B', 'ACTIVE / ACTIVE'],
          ['跨廠區部署規模', '40+ 套系統 / 12 廠區']
        ]
      },
      en: {
        statusClass: 'tel-ok',
        statusText: 'SYSTEM NORMAL · R1 DUAL ACTIVE',
        title: 'Dual CPU + Dual PROFINET Rings in Hot Sync',
        desc: 'CPU A runs as active Master while CPU B stays synchronized in hot standby. Two independent PROFINET rings and redundant switches feed ET200SP HA R1 dual interface modules.',
        metrics: [
          ['Availability Status', 'CONTINUOUS (0 Downtime)'],
          ['CPU A / CPU B', 'MASTER / HOT STANDBY'],
          ['PROFINET Ring A / B', 'ACTIVE / ACTIVE'],
          ['Deployment Scale', '40+ Systems / 12 Fabs']
        ]
      }
    },
    cpu_fault: {
      zh: {
        statusClass: 'tel-warn',
        statusText: 'FAULT ISOLATED · BUMPLESS SWITCHOVER',
        title: 'CPU A 發生故障 → CPU B 無擾接管控制權',
        desc: '透過 S7-410-5H System Redundancy 同步鏈路，CPU B 立即接管 Master 角色並透過 Ring B 與交叉鏈路持續控制現場電力、HVAC 與純水氣體設備，現場製程零中斷。',
        metrics: [
          ['單一 PLC 故障停機', '0 件 / 年'],
          ['CPU A / CPU B', 'FAULT ISOLATED / MASTER'],
          ['現場 I/O 控制', '100% 維持不中斷'],
          ['維運行動', '可熱抽換維修故障模組']
        ]
      },
      en: {
        statusClass: 'tel-warn',
        statusText: 'FAULT ISOLATED · BUMPLESS SWITCHOVER',
        title: 'CPU A Fault → CPU B Takes Over Seamlessly',
        desc: 'Via S7-410-5H system redundancy synchronization, CPU B assumes Master control immediately without interrupting Electrical, HVAC, Water, Gas, or CDA field I/O.',
        metrics: [
          ['Failure Shutdowns', '0 / Year'],
          ['CPU A / CPU B', 'FAULT ISOLATED / MASTER'],
          ['Field I/O Control', '100% Uninterrupted'],
          ['Maintenance', 'Online Hot-Swap Recovery']
        ]
      }
    },
    ring_fault: {
      zh: {
        statusClass: 'tel-warn',
        statusText: 'LINK FAILOVER · RING B CARRYING TRAFFIC',
        title: 'PROFINET Ring A 斷線 → Ring B 持續通訊',
        desc: 'ET200SP HA R1 具備雙介面模組分別掛載於獨立的 PROFINET Ring A 與 Ring B，單側網路或交換器故障時仍能維持完整通訊與現場監控不中斷。',
        metrics: [
          ['單點網路斷線影響', '0 現場設備失聯'],
          ['Ring A / Ring B', 'DEGRADED / FULL ACTIVE'],
          ['R1 I/O 狀態', '雙模組自動接手通訊'],
          ['架構效益', '消除單一網路瓶頸風險']
        ]
      },
      en: {
        statusClass: 'tel-warn',
        statusText: 'LINK FAILOVER · RING B CARRYING TRAFFIC',
        title: 'PROFINET Ring A Break → Ring B Sustains I/O',
        desc: 'With ET200SP HA R1 dual interface modules wired into physically separated Ring A and Ring B networks, field telemetry and control remain intact even if one ring or switch drops.',
        metrics: [
          ['Field Device Loss', '0 Interrupted Loops'],
          ['Ring A / Ring B', 'DEGRADED / FULL ACTIVE'],
          ['R1 I/O Status', 'Redundant Path Active'],
          ['Design Value', 'Zero Single-Network Risk']
        ]
      }
    },
    migration: {
      zh: {
        statusClass: 'tel-ok',
        statusText: 'LIFECYCLE UPGRADE · FUTURE-READY',
        title: '從 ET200M / PROFIBUS 現代化至 S7-410-5H / PROFINET',
        desc: '針對既有廠務控制系統產品生命週期與備品停產風險，規劃漸進式架構升級方案，兼具高可用容錯能力與後續 AI/數位化資料採集擴充性。',
        metrics: [
          ['遷移目標', '消除 EOL 備品斷料風險'],
          ['網路升級', 'PROFIBUS → 雙環 PROFINET'],
          ['I/O 升級', 'ET200M → ET200SP HA R1'],
          ['長期價值', '支援跨廠擴充與穩定維運']
        ]
      },
      en: {
        statusClass: 'tel-ok',
        statusText: 'LIFECYCLE UPGRADE · FUTURE-READY',
        title: 'Modernization: ET200M / PROFIBUS → S7-410-5H / PROFINET',
        desc: 'Mitigates legacy obsolescence and spare-part risk through structured PLC & network modernization, establishing a scalable high-availability OT foundation.',
        metrics: [
          ['Primary Goal', 'Eliminate EOL Spare Risk'],
          ['Network Upgrade', 'PROFIBUS → Dual PROFINET'],
          ['I/O Upgrade', 'ET200M → ET200SP HA R1'],
          ['Long-Term Value', 'Scalable Smart Fab Ready']
        ]
      }
    }
  };

  const projectsData = [
    {
      id: 'ot-ha',
      track: 'ot',
      num: 'PROJECT 01',
      badgeZh: 'OT 高可用架構',
      badgeEn: 'OT High Availability',
      badgeClass: 'badge-ot',
      titleZh: '廠務 PLC 高可用雙環冗餘架構設計',
      titleEn: 'Facility PLC High Availability Architecture',
      summaryZh: '建置 Siemens S7-410-5H × ET200SP HA R1 雙環 PROFINET 架構，確保關鍵廠務設施零單點故障停機。',
      summaryEn: 'Architected S7-410-5H × ET200SP HA R1 dual-ring PROFINET systems to eliminate single-point-of-failure downtime.',
      impactVal: '0 件 / 年',
      impactDescZh: '單一 PLC 故障停機／報廢 · 40+ 套系統 · 12 廠區',
      impactDescEn: 'Single-PLC failure shutdowns · 40+ systems · 12 fabs',
      tags: ['S7-410-5H', 'ET200SP HA R1', 'PROFINET Ring', 'RCA'],
      detailZh: {
        problem: '半導體廠務系統（電力、空調、純水、氣體、CDA）必須 24/7 穩定運行，單一控制器或網路斷線即可能造成製程中斷與產品報廢風險。',
        role: [
          '負責 12 個廠區廠務控制系統 PLC 標準架構規劃，參與新建廠約 40 套冗餘控制系統技術協作',
          '規劃 S7-410-5H 雙 CPU 熱備援、ET200SP HA R1 雙介面模組及兩組獨立 PROFINET Ring 與雙電源架構',
          '擔任 Siemens / Mitsubishi / Rockwell 技術窗口，主導 Firmware、產品評估與根本原因分析（RCA）'
        ],
        results: [
          '達成「單一 PLC 故障造成系統停機及產品報廢事件 0 件/年」實績',
          '建立跨 12 個廠區一致的高可用控制標準與故障容錯基準'
        ]
      },
      detailEn: {
        problem: 'Semiconductor utility systems require 24/7 uninterrupted operation; single-point PLC or network failures pose severe process shutdown and scrap risks.',
        role: [
          'Planned facility PLC architecture across 12 fabs and collaborated on ~40 greenfield redundant systems',
          'Designed S7-410-5H dual-CPU hot standby, ET200SP HA R1 dual-IM I/O, dual PROFINET rings, and redundant power',
          'Served as technical liaison for Siemens, Mitsubishi, and Rockwell on product evaluation, firmware, and RCA'
        ],
        results: [
          'Achieved 0 single-PLC-failure system shutdowns or scrap incidents per year',
          'Standardized fault-tolerant OT architecture across 12 fab sites'
        ]
      }
    },
    {
      id: 'ot-migration',
      track: 'ot',
      num: 'PROJECT 02',
      badgeZh: '生命週期升級',
      badgeEn: 'System Modernization',
      badgeClass: 'badge-ot',
      titleZh: 'ET200M → S7-410-5H / PROFINET 控制系統現代化',
      titleEn: 'ET200M → S7-410-5H / PROFINET Migration',
      summaryZh: '針對既有 S7-400 + PROFIBUS DP 設備生命週期風險，規劃現代化升級路徑，降低維護與斷料風險。',
      summaryEn: 'Planned legacy S7-400 + PROFIBUS DP modernization to S7-410-5H / PROFINET to mitigate obsolescence risk.',
      impactVal: 'Lifecycle ↑',
      impactDescZh: '降低備品斷料與停產風險 · 建立可擴充 OT 平台',
      impactDescEn: 'Reduced obsolescence/spare risk · Scalable expansion platform',
      tags: ['S7-400 → 410-5H', 'PROFIBUS → PROFINET', 'Obsolescence Mgmt'],
      detailZh: {
        problem: '既有 S7-400 搭配 PROFIBUS DP 與 ET200M 分散式 I/O 面臨產品進入生命週期尾聲、備品取得不易與維護停機風險升高。',
        role: [
          '執行既有架構盤點與生命週期風險評估（Obsolescence Management）',
          '制定 PLC Upgrade 策略、I/O 架構替換方案及 PROFIBUS → PROFINET 網路轉換規劃',
          '導入 System Redundancy 設計，確保升級後具備更高可用度與擴充彈性'
        ],
        results: [
          '有效降低舊型設備停產與備品斷料帶來的營運衝擊',
          '為廠區建立可持續擴充至數位化監測與資料整合的標準底座'
        ]
      },
      detailEn: {
        problem: 'Legacy S7-400 systems using PROFIBUS DP and ET200M I/O faced rising end-of-life, spare part scarcity, and maintenance risks.',
        role: [
          'Conducted legacy control architecture audits and obsolescence risk assessments',
          'Defined PLC upgrade strategies, I/O replacements, and PROFIBUS-to-PROFINET migration blueprints',
          'Integrated system redundancy into the target platform for long-term reliability'
        ],
        results: [
          'Significantly lowered maintenance downtime and spare-part obsolescence exposure',
          'Established a future-ready control platform for plant expansion'
        ]
      }
    },
    {
      id: 'ai-rpa',
      track: 'ai',
      num: 'PROJECT 03',
      badgeZh: 'AI / RPA 轉型',
      badgeEn: 'AI & RPA Rollout',
      badgeClass: 'badge-ai',
      titleZh: '跨廠區 AI / RPA / n8n 流程與資料自動化',
      titleEn: 'AI / RPA / n8n Cross-Fab Digital Transformation',
      summaryZh: '整合 ERP/MES、SCADA/PI 與 Excel/API，打造自動化工作流與數據看板，推廣至海內外 12+ 廠區。',
      summaryEn: 'Integrated ERP/MES, SCADA/PI, and APIs via n8n, Python, and RPA across 12+ global sites.',
      impactVal: '10 人力 / 年',
      impactDescZh: '推廣至 12+ 海內外廠區 · 作業時間減少 60–80%',
      impactDescEn: '12+ global fabs · 60–80% task time reduction · 90%+ accuracy gain',
      tags: ['n8n', 'Python', 'RPA', 'REST API', 'SQL Server', 'Power BI'],
      detailZh: {
        problem: '廠務與工程團隊長期面對跨系統資料整理、人工報表產出與重複性審核作業，耗費大量工程師工時且易有人為誤差。',
        role: [
          '主導流程拆解與數位化設計，以 n8n、Python、RPA 與 REST API 串接 ERP/MES、SCADA/PI、Email 與資料庫',
          '建立自動報表產出、資料同步、異常即時通知與 Power BI 視覺化看板',
          '擔任廠務 AI 工具推廣種子講師（AI Coding / Generative AI），將解決方案複製至海內外 12+ 廠區'
        ],
        results: [
          '實現全年節省約 10 個人力當量之具體數位轉型效益',
          '重複性作業時間縮減 60–80%，資料處理準確度提升 90%+'
        ]
      },
      detailEn: {
        problem: 'Manual cross-system data consolidation, reporting, and repetitive workflows across utility teams consumed heavy engineering hours.',
        role: [
          'Designed end-to-end automated pipelines using n8n, Python, RPA, and REST APIs connecting ERP/MES, SCADA/PI, and SQL Server',
          'Built automated report generation, anomaly alerting, and Power BI analytics dashboards',
          'Served as UMC AI Seed Instructor scaling AI coding & automation tools to 12+ global sites'
        ],
        results: [
          'Delivered ~10 manpower-equivalents/year in verified automation savings',
          'Cut repetitive processing time by 60–80% while boosting data accuracy by 90%+'
        ]
      }
    },
    {
      id: 'cupola360',
      track: 'ai',
      num: 'PROJECT 04',
      badgeZh: '智慧巡檢',
      badgeEn: 'Smart Inspection',
      badgeClass: 'badge-ai',
      titleZh: 'Cupola360 數位智慧巡檢平台建置與推廣',
      titleEn: 'Cupola360 Smart Inspection Platform',
      summaryZh: '以行動巡檢 App 串聯雲端表單、數據分析與異常追蹤閉環，取代傳統紙本抄表並全面數位化。',
      summaryEn: 'Replaced paper-based inspections with mobile workflows, cloud analytics, and closed-loop tracking.',
      impactVal: '67% ↓',
      impactDescZh: '單次巡檢 30 min → 10 min · 100% 數位化紀錄 · 12+ 廠區',
      impactDescEn: 'Inspection time 30 min → 10 min · 100% digital · 12+ fabs',
      tags: ['Cupola360', 'Digital Workflow', 'Cloud Dashboard', 'AI-CCTV'],
      detailZh: {
        problem: '傳統紙本巡檢需人工抄寫、回座位再行彙整 Excel，流程耗時且主管難以即時掌握現場異常追蹤狀態。',
        role: [
          '重新設計現場「巡檢規劃 → 現場巡檢 → 資料上傳 → 分析與報表 → 改善追蹤」五步數位閉環流程',
          '整合行動端 App、雲端平台與 API/DB 資料串接，建置視覺化管理 Dashboard',
          '同步推進 AI-CCTV 與智慧巡檢應用於 12+ 廠區落地'
        ],
        results: [
          '巡檢作業時間從 30 分鐘縮短至 10 分鐘（效率提升 67%）',
          '達成 100% 數位化巡檢紀錄並推廣至 12+ 個廠區使用'
        ]
      },
      detailEn: {
        problem: 'Paper inspection checklists required manual transcription and delayed visibility into field anomalies and follow-up actions.',
        role: [
          'Re-engineered a 5-step closed-loop digital inspection workflow from field capture to corrective-action tracking',
          'Integrated mobile inspection apps with cloud dashboards, APIs, and database pipelines',
          'Co-led site deployment alongside AI-CCTV smart monitoring initiatives across 12+ fabs'
        ],
        results: [
          'Reduced single-round inspection time from 30 min to 10 min (67% reduction)',
          'Achieved 100% digital traceability across 12+ facility sites'
        ]
      }
    },
    {
      id: 'ld-uld',
      track: 'eq',
      num: 'PROJECT 05',
      badgeZh: '大規模設備整合',
      badgeEn: 'Equipment Integration',
      badgeClass: 'badge-eq',
      titleZh: '96 套 LD/ULD 自動搬送設備整合與 Commissioning',
      titleEn: '96 Sets LD/ULD Equipment Integration',
      summaryZh: '獨立負責 96 套搬送設備 PLC/HMI 與上游機台通訊整合，透過 Scan Timing 分析根治 Robot 隨機停止問題。',
      summaryEn: 'Led PLC/HMI integration and 100% commissioning for 96 AMHS sets; resolved robot random stops via scan timing RCA.',
      impactVal: '96 套 · 100%',
      impactDescZh: '全數驗收上線 · 跨 AMAT / TEL / Daifuku 機台對接',
      impactDescEn: '100% commissioning · AMAT / TEL / Daifuku handshakes',
      tags: ['MELSEC Q', 'GOT2000', 'CC-Link IE', 'Scan Timing RCA'],
      detailZh: {
        problem: '晶圓廠自動搬送設備須與多家國際主流製程設備及自動倉儲精準握手交握，現場偶發 Robot 間歇性隨機停機影響產線稼動。',
        role: [
          '使用 Mitsubishi MELSEC Q Series PLC 與 GOT2000 HMI 開發控制與人機介面',
          '建置 CC-Link / CC-Link IE 與 Ethernet/SECS、I/O Signal 通訊握手，對接 Applied Materials、Tokyo Electron (TEL) 與 Daifuku Stocker',
          '獨立完成 96 套設備軟體測試、功能驗證與現場 Commissioning，並執行 PLC Scan Timing 與 I/O 時序分析排除 Robot 隨機停止問題'
        ],
        results: [
          '96 套 LD/ULD 設備達成 100% 現場驗收順利上線',
          '徹底根除間歇性 Robot 停止異常，顯著提升搬送穩定度'
        ]
      },
      detailEn: {
        problem: 'Automated wafer handling systems required deterministic handshakes with Tier-1 process tools while eliminating intermittent robot stalls on site.',
        role: [
          'Developed control logic and operator screens on Mitsubishi MELSEC Q PLC and GOT2000 HMI',
          'Integrated CC-Link / CC-Link IE and Ethernet/SECS handshakes with Applied Materials, TEL, and Daifuku Stocker',
          'Owned software testing and on-site commissioning for 96 sets; executed PLC scan timing analysis to isolate random robot stops'
        ],
        results: [
          'Completed 100% on-site commissioning across all 96 LD/ULD systems',
          'Eliminated intermittent robot stoppages and stabilized material handling throughput'
        ]
      }
    },
    {
      id: 'entron-hw',
      track: 'eq',
      num: 'PROJECT 06',
      badgeZh: '硬體設計與降本',
      badgeEn: 'Hardware Optimization',
      badgeClass: 'badge-eq',
      titleZh: 'ENTRON 濺鍍設備硬體電路優化與成本降低',
      titleEn: 'ENTRON Sputtering Hardware Cost & Reliability Optimization',
      summaryZh: '運用 OrCAD 與 Altium Designer 重新設計 NAND/NOR 電路與元件模組化，兼顧降本 10% 與維護便利性。',
      summaryEn: 'Redesigned NAND/NOR circuits and modularized components in OrCAD/Altium to cut hardware cost by 10%.',
      impactVal: '-10% 成本',
      impactDescZh: '硬體模組成本降低 · 維護時間↓ · 標準化↑',
      impactDescEn: '10% hardware cost cut · Lower MTTR · Standardized design',
      tags: ['OrCAD', 'Altium Designer', 'NAND/NOR Circuit', 'BOM Optimization'],
      detailZh: {
        problem: '既有濺鍍設備電控硬體元件組成複雜、採購成本偏高且現場維護檢修耗時。',
        role: [
          '分析既有用料架構與可靠度痛點，主導元件替代評估與模組標準化',
          '使用 OrCAD 與 Altium Designer 進行電路設計（含 NAND/NOR 邏輯電路優化）與 PCB Layout 審查',
          '同步結合 C# / Delphi 設備操作軟體與 NA-1300 光學檢查設備整合驗證'
        ],
        results: [
          '成功達成約 10% 硬體模組成本降低',
          '縮短設備維護時間並建立標準化模組設計規範'
        ]
      },
      detailEn: {
        problem: 'Legacy sputtering equipment control panels suffered from high component cost, complex wiring, and time-consuming field servicing.',
        role: [
          'Audited hardware BOM and failure points to drive component substitution and modularization',
          'Redesigned NAND/NOR logic circuits and reviewed PCB layouts in OrCAD and Altium Designer',
          'Supported C#/Delphi PC-based equipment control software and NA-1300 optical inspection tool integration'
        ],
        results: [
          'Achieved ~10% hardware module cost reduction',
          'Improved maintainability and established standardized electrical modules'
        ]
      }
    }
  ];

  const journeyData = [
    {
      period: '2022 / 07 – Present',
      companyZh: '聯華電子股份有限公司 (UMC)',
      companyEn: 'United Microelectronics Corp. (UMC)',
      roleZh: '廠務監控整合工程師 · OT 架構 & AI 數位轉型',
      roleEn: 'Facility / OT System Integration Engineer',
      bulletsZh: [
        '規劃 12 個廠區廠務控制系統 PLC 架構，參與新建廠約 40 套冗餘系統技術協作',
        '導入 S7-410-5H + ET200SP HA R1 雙環 PROFINET，單一 PLC 故障停機／報廢 0 件/年',
        '擔任 Siemens / Mitsubishi / Rockwell 技術窗口（評估、Firmware、生命週期與 RCA）',
        '主導 AI / RPA / n8n 推廣至海內外 12+ 廠區（年省 10 人力當量）與 Cupola360 智慧巡檢（-67% 工時），獲選 2025 全公司優良講師'
      ],
      bulletsEn: [
        'Planned facility PLC control architecture across 12 fabs and collaborated on ~40 greenfield redundant systems',
        'Deployed S7-410-5H + ET200SP HA R1 dual-ring PROFINET achieving 0 single-PLC-failure shutdowns/year',
        'Vendor technical liaison for Siemens, Mitsubishi, and Rockwell on product evaluation, firmware, lifecycle, and RCA',
        'Scaled n8n/RPA/AI across 12+ sites (10 MP/year saved) and Cupola360 (-67% inspection time); named 2025 Company Excellent Instructor'
      ]
    },
    {
      period: '2020 / 03 – 2022 / 06',
      companyZh: '日商優貝克科技 (ULVAC Technology)',
      companyEn: 'ULVAC Technology',
      roleZh: '設備整合工程師 · PC 軟體 / 電路硬體 / CAD',
      roleEn: 'Equipment Integration Engineer',
      bulletsZh: [
        '使用 C# 與 Delphi 開發及維護 PC-Based 半導體設備操作軟體與 PLC 通訊整合',
        '參與 NA-1300 光學檢查設備操作介面設計、功能開發與現場除錯',
        '主導 ENTRON 濺鍍設備電路架構與 CAD 設計（OrCAD / Altium Designer）',
        '透過元件替代與電路模組化設計，降低約 10% 硬體成本並提升可靠度'
      ],
      bulletsEn: [
        'Developed and maintained C# / Delphi PC-based semiconductor equipment control software and PLC integration',
        'Designed HMI/UI functions and debugged NA-1300 optical inspection equipment on site',
        'Led electrical architecture and CAD design (OrCAD / Altium Designer) for ENTRON sputtering tools',
        'Cut hardware cost by ~10% via component substitution and circuit modularization'
      ]
    },
    {
      period: '2017 / 10 – 2020 / 02',
      companyZh: '亞邦國際科技 (ABON International)',
      companyEn: 'ABON International Technology',
      roleZh: '自動化工程師 · 設備控制 / 通訊 / Commissioning',
      roleEn: 'Automation Engineer',
      bulletsZh: [
        '開發 Mitsubishi MELSEC Q Series PLC 與 GOT2000 HMI，整合 CC-Link / CC-Link IE',
        '獨立負責 96 套 LD/ULD 自動搬送設備軟體測試、功能驗證與現場 Commissioning',
        '對接 Applied Materials、Tokyo Electron (TEL)、Daifuku Stocker 通訊協定',
        '透過 PLC Scan Timing 分析解決 Robot 隨機停止問題，提升設備穩定度'
      ],
      bulletsEn: [
        'Programmed Mitsubishi MELSEC Q PLCs, GOT2000 HMIs, and CC-Link / CC-Link IE networks',
        'Independently delivered software verification and commissioning for 96 LD/ULD automated material handling systems',
        'Implemented tool handshakes with Applied Materials, Tokyo Electron (TEL), and Daifuku Stocker',
        'Solved intermittent robot stops via PLC scan timing and communication diagnostics'
      ]
    }
  ];

  const certsData = [
    { year: '2026-08', zh: 'Siemens SIMIT 數位孿生 (Digital Twin) Training 證書', en: 'Siemens SIMIT Digital Twin Training Certificate' },
    { year: '2025-07', zh: 'UMC 聯華電子全公司優良講師（廠務 AI 工具推廣種子講師）', en: 'UMC Company Excellent Instructor (Facility AI Seed Instructor)' },
    { year: '2023-10', zh: 'Siemens STEP 7 S7-400 Training 證書', en: 'Siemens STEP 7 S7-400 Training Certificate' },
    { year: '2017-03', zh: '中華民國技術士 — 室內配線乙級證照', en: 'Level B Indoor Wiring Technician License' },
    { year: '2015-06', zh: '國立臺北科技大學 電機工程學系 學士 (2011–2015)', en: 'B.S. in Electrical Engineering, National Taipei Univ. of Tech.' },
    { year: '2011-02', zh: '中華民國技術士 — 電腦硬體裝修乙級證照', en: 'Level B Computer Hardware Repair License' },
    { year: '2010-04', zh: '中華民國技術士 — 電腦軟體應用丙級證照', en: 'Level C Computer Software Application License' }
  ];

  const stackData = [
    {
      titleZh: 'PLC / OT 控制與冗餘架構',
      titleEn: 'PLC / OT Control & Redundancy',
      items: ['Siemens S7-410-5H', 'ET200SP HA R1', 'STEP 7', 'SIMIT Digital Twin', 'Mitsubishi MELSEC Q', 'GOT2000', 'Rockwell Automation']
    },
    {
      titleZh: '工業網路與設備通訊',
      titleEn: 'Industrial Networks & Handshakes',
      items: ['PROFINET Dual Ring', 'PROFIBUS DP', 'CC-Link / CC-Link IE', 'Ethernet / SECS', 'AMAT / TEL / Daifuku Handshake']
    },
    {
      titleZh: 'AI / RPA 與資料工程',
      titleEn: 'AI, RPA & Data Integration',
      items: ['n8n', 'Python / Flask', 'RPA', 'REST API', 'SQL Server', 'Power BI', 'ProfetAI', 'GE Csense', 'Cupola360', 'AI-CCTV']
    },
    {
      titleZh: '設備軟體與硬體 CAD',
      titleEn: 'Equipment Software & Hardware CAD',
      items: ['C#', 'Delphi', 'OrCAD', 'Altium Designer (PCB)', 'Circuit Modularization']
    }
  ];

  let currentLang = 'zh';
  let currentLens = 'all';
  let currentTier = 4;
  let currentSim = 'normal';
  let currentFilter = 'all';

  function updateStaticTranslations() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hant' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    updateLensCallout();
  }

  function updateLensCallout() {
    const dict = i18n[currentLang];
    const callout = document.getElementById('lensCallout');
    const map = {
      all: [dict.calloutAllTitle, dict.calloutAllBody],
      ot: [dict.calloutOtTitle, dict.calloutOtBody],
      ai: [dict.calloutAiTitle, dict.calloutAiBody],
      eq: [dict.calloutEqTitle, dict.calloutEqBody]
    };
    const [title, body] = map[currentLens];
    callout.innerHTML = `<strong>${title}</strong><span>${body}</span>`;

    document.querySelectorAll('.kpi-card').forEach((card) => {
      const track = card.getAttribute('data-track');
      card.classList.remove('kpi-highlight', 'kpi-dim');
      if (currentLens === 'all') {
        if (track === 'ot') card.classList.add('kpi-highlight');
      } else if (track === currentLens) {
        card.classList.add('kpi-highlight');
      } else {
        card.classList.add('kpi-dim');
      }
    });
  }

  function renderTierDetail() {
    const data = tierDetails[currentTier][currentLang];
    const panel = document.getElementById('tierDetailPanel');
    panel.innerHTML = `
      <div>
        <div class="detail-kicker">${data.kicker}</div>
        <h3>${data.title}</h3>
        <p>${data.desc}</p>
        <ul class="detail-list">
          ${data.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-chips">
        ${data.chips.map((c) => `<span class="chip">${c}</span>`).join('')}
      </div>
    `;
  }

  function updateSimulator() {
    const otSvg = document.getElementById('otSvg');
    const migView = document.getElementById('migrationView');
    const cpuARect = document.querySelector('#nodeCpuA rect');
    const cpuBRect = document.querySelector('#nodeCpuB rect');
    const cpuAText = document.getElementById('cpuAStatusText');
    const cpuBText = document.getElementById('cpuBStatusText');
    const pathRingA = document.getElementById('pathRingA');
    const pathRingA2 = document.getElementById('pathRingA2');
    const dropA = document.getElementById('dropA');
    const ioStatusText = document.getElementById('ioStatusText');
    const ioRack = document.getElementById('ioRack');

    if (currentSim === 'migration') {
      otSvg.style.display = 'none';
      migView.hidden = false;
    } else {
      otSvg.style.display = 'block';
      migView.hidden = true;

      // Reset default colors
      cpuARect.setAttribute('stroke', '#10B981');
      cpuARect.setAttribute('fill', '#102A43');
      cpuBRect.setAttribute('stroke', '#38BDF8');
      cpuBRect.setAttribute('fill', '#102A43');
      cpuAText.textContent = 'MASTER · ACTIVE';
      cpuAText.setAttribute('fill', '#34D399');
      cpuBText.textContent = 'STANDBY · HOT SYNC';
      cpuBText.setAttribute('fill', '#38BDF8');
      pathRingA.setAttribute('stroke', '#10B981');
      pathRingA2.setAttribute('stroke', '#10B981');
      dropA.setAttribute('stroke', '#10B981');
      ioRack.setAttribute('stroke', '#10B981');
      ioStatusText.textContent = 'R1 ACTIVE · FIELD CONTROL CONTINUOUS (0 ms PROCESS LOSS)';
      ioStatusText.setAttribute('fill', '#34D399');

      if (currentSim === 'cpu_fault') {
        cpuARect.setAttribute('stroke', '#EF4444');
        cpuARect.setAttribute('fill', '#3B1219');
        cpuAText.textContent = 'FAULT · ISOLATED';
        cpuAText.setAttribute('fill', '#FCA5A5');
        cpuBRect.setAttribute('stroke', '#10B981');
        cpuBRect.setAttribute('fill', '#064E3B');
        cpuBText.textContent = 'MASTER · TAKEOVER OK';
        cpuBText.setAttribute('fill', '#6EE7B7');
        pathRingA.setAttribute('stroke', '#475569');
        ioStatusText.textContent = 'FAILOVER COMPLETE · CPU B DRIVING FIELD I/O (0 DOWNTIME)';
        ioStatusText.setAttribute('fill', '#FCD34D');
      } else if (currentSim === 'ring_fault') {
        pathRingA.setAttribute('stroke', '#EF4444');
        pathRingA2.setAttribute('stroke', '#EF4444');
        dropA.setAttribute('stroke', '#EF4444');
        ioStatusText.textContent = 'RING A BREAK ISOLATED · RING B MAINTAINING 100% I/O';
        ioStatusText.setAttribute('fill', '#FCD34D');
      }
    }

    const cfg = simConfigs[currentSim][currentLang];
    const telemetry = document.getElementById('simTelemetry');
    telemetry.innerHTML = `
      <div>
        <div class="tel-status ${cfg.statusClass}">${cfg.statusText}</div>
        <h3>${cfg.title}</h3>
        <p>${cfg.desc}</p>
      </div>
      <div class="tel-metrics">
        ${cfg.metrics
          .map(([k, v]) => `<div class="tel-row"><span>${k}</span><strong>${v}</strong></div>`)
          .join('')}
      </div>
    `;
  }

  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const filtered =
      currentFilter === 'all' ? projectsData : projectsData.filter((p) => p.track === currentFilter);

    grid.innerHTML = filtered
      .map((p) => {
        const badge = currentLang === 'zh' ? p.badgeZh : p.badgeEn;
        const title = currentLang === 'zh' ? p.titleZh : p.titleEn;
        const summary = currentLang === 'zh' ? p.summaryZh : p.summaryEn;
        const impactDesc = currentLang === 'zh' ? p.impactDescZh : p.impactDescEn;
        const btnText = currentLang === 'zh' ? '查看架構與完整細節 →' : 'View Problem & Architecture →';

        return `
          <article class="project-card">
            <div>
              <div class="proj-meta-row">
                <span class="proj-num">${p.num}</span>
                <span class="proj-badge ${p.badgeClass}">${badge}</span>
              </div>
              <h3>${title}</h3>
              <p class="proj-summary">${summary}</p>
              <div class="proj-impact-box">
                <div class="proj-impact-val">${p.impactVal}</div>
                <div class="proj-impact-desc">${impactDesc}</div>
              </div>
              <div class="proj-tags">
                ${p.tags.map((t) => `<span class="proj-tag">${t}</span>`).join('')}
              </div>
            </div>
            <button type="button" class="proj-btn" data-project-id="${p.id}">${btnText}</button>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.proj-btn').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-id')));
    });
  }

  function openProjectModal(id) {
    const proj = projectsData.find((p) => p.id === id);
    if (!proj) return;
    const modal = document.getElementById('projectModal');
    const body = document.getElementById('modalBody');
    const isZh = currentLang === 'zh';
    const d = isZh ? proj.detailZh : proj.detailEn;

    body.innerHTML = `
      <span class="proj-badge ${proj.badgeClass}">${isZh ? proj.badgeZh : proj.badgeEn}</span>
      <h2 id="modalTitle" style="margin:10px 0 6px;">${isZh ? proj.titleZh : proj.titleEn}</h2>
      <p style="margin:0;color:#475569;">${isZh ? proj.summaryZh : proj.summaryEn}</p>

      <div class="modal-section">
        <h4>${isZh ? '📌 專案痛點與挑戰 (Problem)' : '📌 Problem & Context'}</h4>
        <p style="margin:0;color:#334155;">${d.problem}</p>
      </div>

      <div class="modal-section">
        <h4>${isZh ? '🔧 我的角色與技術作為 (Role & Architecture)' : '🔧 My Role & Execution'}</h4>
        <ul>${d.role.map((item) => `<li>${item}</li>`).join('')}</ul>
      </div>

      <div class="modal-section">
        <h4>${isZh ? '📈 量化成效 (Verified Impact)' : '📈 Verified Impact'}</h4>
        <ul>${d.results.map((item) => `<li><strong>${item}</strong></li>`).join('')}</ul>
      </div>

      <div class="modal-section">
        <h4>${isZh ? '🛠️ 核心技術關鍵字' : '🛠️ Key Technologies'}</h4>
        <div class="proj-tags" style="margin-bottom:0;">
          ${proj.tags.map((t) => `<span class="proj-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function renderTimeline() {
    const container = document.getElementById('timelineContainer');
    const isZh = currentLang === 'zh';
    container.innerHTML = journeyData
      .map(
        (j) => `
        <article class="timeline-card">
          <div class="timeline-period">${j.period}</div>
          <h3>${isZh ? j.companyZh : j.companyEn}</h3>
          <div class="timeline-role">${isZh ? j.roleZh : j.roleEn}</div>
          <ul>
            ${(isZh ? j.bulletsZh : j.bulletsEn).map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');
  }

  function renderCredentials() {
    const isZh = currentLang === 'zh';
    document.getElementById('certsList').innerHTML = certsData
      .map(
        (c) => `
        <li>
          <span>${isZh ? c.zh : c.en}</span>
          <span class="cred-year">${c.year}</span>
        </li>
      `
      )
      .join('');

    document.getElementById('stackGroups').innerHTML = stackData
      .map(
        (s) => `
        <div class="stack-group">
          <h4>${isZh ? s.titleZh : s.titleEn}</h4>
          <div class="stack-pills">
            ${s.items.map((item) => `<span class="stack-pill">${item}</span>`).join('')}
          </div>
        </div>
      `
      )
      .join('');
  }

  function renderAll() {
    updateStaticTranslations();
    renderTierDetail();
    updateSimulator();
    renderProjects();
    renderTimeline();
    renderCredentials();
  }

  // Event Listeners
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLang = btn.getAttribute('data-lang');
      document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderAll();
    });
  });

  document.querySelectorAll('.lens-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLens = btn.getAttribute('data-lens');
      document.querySelectorAll('.lens-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updateLensCallout();
      if (currentLens !== 'all') {
        currentFilter = currentLens;
        document.querySelectorAll('.filter-tab').forEach((t) => {
          t.classList.toggle('active', t.getAttribute('data-filter') === currentFilter);
        });
        renderProjects();
      }
    });
  });

  document.querySelectorAll('.tier-card').forEach((card) => {
    card.addEventListener('click', () => {
      currentTier = Number(card.getAttribute('data-tier'));
      document.querySelectorAll('.tier-card').forEach((c) => c.classList.toggle('active', c === card));
      renderTierDetail();
    });
  });

  document.querySelectorAll('.sim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSim = btn.getAttribute('data-mode');
      document.querySelectorAll('.sim-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updateSimulator();
    });
  });

  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentFilter = tab.getAttribute('data-filter');
      document.querySelectorAll('.filter-tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderProjects();
    });
  });

  document.getElementById('modalClose').addEventListener('click', closeProjectModal);
  document.getElementById('projectModal').addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  menuToggle.addEventListener('click', () => {
    const nextHidden = !mobileNav.hidden;
    mobileNav.hidden = nextHidden;
    menuToggle.setAttribute('aria-expanded', String(!nextHidden));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  renderAll();
})();
