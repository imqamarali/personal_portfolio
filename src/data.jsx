// All portfolio content lives here, so text can be updated without touching the layout components.

export const profile = {
  name: 'Qamar Ali',
  eyebrow: 'Software Engineer · Portfolio',
  role: 'Software Engineer',
  focus: 'Enterprise ERP, Finance & Business Automation Systems',
  tagline: 'Turning complex business operations into simple, secure and intelligent software.',
  photo: '/profile.webp',
  email: 'qamaralizaine786@gmail.com',
  phone: '+92 318 5657457',
  phoneHref: 'tel:+923185657457',
  linkedin: 'https://www.linkedin.com/in/imqamarali/',
  github: 'https://github.com/imqamarali',
  location: 'Islamabad, Pakistan',
  cv: '/Qamar-Ali-CV.pdf', // one-page CV (copy of D:\docs\CV\Qamar Ali.pdf)
}

export const pills = [
  'Enterprise ERP & CRM', 'Finance & Accounting Systems', 'Workflow Automation',
  'Secure Integrations', 'Web · Desktop · Mobile',
]

export const stats = [
  ['auto:experience', 'Building production business software'], // filled in live, see src/experience.js
  ['12+', 'Production systems & apps shipped'],
  ['11+', 'Client organisations served'],
  ['238', 'Controllers in the flagship ERP'],
  ['37', 'Financial reports built'],
  ['≤70%', 'Less manual operational overhead'],
]

export const nav = [
  ['about', 'About'], ['experience', 'Experience'], ['clients', 'Clients'], ['erp', 'Super System ERP'],
  ['screens', 'Live screens'], ['finance', 'Finance & Accounting'], ['projects', 'Other systems'],
  ['practices', 'How I work'], ['contact', 'Contact'],
]

// [label, level, percent, green?]
export const skills = [
  ['PHP · Yii2 (MVC)', 'Expert', 95],
  ['MySQL · Database design', 'Expert', 92],
  ['Finance & accounting systems', 'Expert', 91, true],
  ['REST API design & integration', 'Expert', 90],
  ['JavaScript · jQuery · AJAX', 'Advanced', 86],
  ['Flutter · Dart', 'Advanced', 80],
  ['Firebase · Auth · Firestore · FCM', 'Advanced', 79],
  ['Python · FastAPI', 'Advanced', 78],
  ['React.js · TypeScript', 'Proficient', 72],
  ['Node.js · PostgreSQL · MongoDB', 'Working', 60],
]

export const chipGroups = [
  { title: 'Finance & accounting', tone: 'gr', items: ['Double-entry accounting', 'Chart of Accounts', 'Debit / Credit vouchers', 'General Ledger', 'Trial Balance', 'Balance Sheet', 'Profit & Loss', 'Cash Flow', 'Bank reconciliation', 'Financial imports', 'Payment types', 'Voucher approvals', 'Receivables & recovery', 'Payroll accounting'] },
  { title: 'Integrations & platforms', tone: 'b', items: ['Payment gateways', 'Banking APIs', '1Link bill payment', 'Fingerprint SDK (WBF)', 'WhatsApp API', 'SMS broadcast', 'Webhooks', 'OCR · RapidOCR', 'TCPDF', 'Excel / Word export', 'Firebase', 'WebSockets'] },
  { title: 'Tools & DevOps', tone: '', items: ['Git / GitHub', 'Postman', 'cPanel / WHM', 'SSL / HTTPS', 'Apache', 'WAMP / XAMPP', 'Cron jobs', 'Android Studio', 'Gradle', 'Windows installers', 'ServiceNow ITSM', 'Agile / Scrum'] },
]

export const education = {
  degree: 'BS Computer Science',
  school: 'Barani Institute of Information Technology, Rawalpindi',
  meta: '2019 – 2023 · CGPA 3.35',
  certs: [['Complete SQL Mastery', 'Google'], ['Back-end Development', 'Udemy'], ['Introduction to Python', 'Udemy']],
}

export const services = ['Custom Software', 'Web Development', 'Mobile Apps', 'Database Development', 'IT Consulting', 'Project Management']

export const about = [
  <>I engineer intelligent software that turns complex business operations into seamless, secure and scalable digital systems. As a software engineer with 3+ years of experience, I architect and build enterprise-grade <b>ERP, CRM, finance &amp; accounting, HRMS, LMS and POS</b> platforms that automate workflows, improve performance and drive operational excellence.</>,
  <>I own systems end to end: database schema and query tuning, Yii2 backends and REST APIs, responsive admin dashboards, Flutter desktop and mobile clients, and hardware and third-party integrations such as fingerprint readers, banks, payment gateways and WhatsApp/SMS. I then deploy, secure and support them in production.</>,
  <>My approach combines clean architecture, automation, security and scalability, so the software solves today's problems and grows with the business.</>,
]

export const industries = ['Real Estate & Housing', 'Facilities', 'Education', 'Healthcare', 'Clubs & Memberships', 'E-commerce', 'Banking / FinTech', 'Retail']

export const achievements = [
  <>Built and run <b>Super System</b>, a <b>238-controller real-estate ERP</b> used in production by 7+ housing societies across Islamabad and Rawalpindi.</>,
  <>Built a full <b>double-entry accounting engine</b> with 37 financial reports, from Trial Balance and General Ledger to Balance Sheet, P&amp;L and Cash Flow.</>,
  <><b>Removed manual attendance entry</b> by linking fingerprint readers directly to payroll.</>,
  <>Delivered a <b>FastAPI banking layer</b> that lets banks query and collect bills directly from the ERP.</>,
  <>Designed a <b>configurable multi-level approval engine</b> with send-back and live notifications.</>,
  <>Shipped a <b>multi-school SaaS LMS</b> with online fees, WhatsApp alerts and a student app.</>,
  <>Built in-house <b>security and load-testing tooling</b> and an <b>offline OCR "digital employee"</b>.</>,
]

export const currentJob = {
  title: 'Full Stack Developer', when: 'Dec 2026 – Present', company: 'HBCS · Business Setup & Accounting Services, UAE',
  url: 'https://hbcsuae.com', logo: 'hbcs', tagline: 'The GPS for your business journey.',
  points: [
    'Build and maintain the web platforms and internal systems behind HBCS business setup, accounting and outsourcing services in the UAE.',
    'Develop client, consultation and service-request workflows that connect the website, WhatsApp and the operations team.',
    'Bring my ERP and double-entry accounting experience to bookkeeping, VAT and financial reporting tools for HBCS clients.',
    'Own features end to end, from database design and APIs to responsive English/Arabic interfaces, deployment and security.',
  ],
}

export const jobs = [
  {
    title: 'Senior Software Developer', when: 'Apr 2024 – Dec 2026', company: 'Creative Garage Pvt Ltd · Islamabad',
    url: 'http://creativegarage.org/', logo: 'creative-garage', logoWide: true,
    points: [
      "Architect and maintain the company's real-estate ERP and CRM covering property, sales, finance, HR, payroll, attendance and reporting.",
      'Built the finance and accounting module: chart of accounts, double-entry vouchers, ledgers, financial statements and bank reconciliation.',
      'Integrated biometric fingerprint devices and automated HR workflows, removing manual attendance and reducing payroll errors.',
      'Implemented payment gateways, bank bill-inquiry APIs and automated WhatsApp/SMS campaigns, both scheduled and manual.',
      'Built the dynamic approval engine, real-time notifications, bulk import with validation and document templates.',
      'Run security reviews and stress tests; handle SSL and cPanel/WHM deployments; clone the platform for new clients.',
    ],
  },
  {
    title: 'Full Stack Developer', when: 'Apr 2023 – Mar 2024', company: 'Dione Software',
    url: 'https://dione.software/', logo: 'dione',
    points: [
      'Built and shipped full-stack features across 3+ client projects, owning React.js frontends and PHP/REST backends from spec to deployment.',
      'Developed cross-platform mobile and web apps with Flutter and React, improving load times and API response handling.',
      'Contributed to the Healthpill healthcare app: ordering, delivery tracking, doctor consultations and payments.',
      "Ran peer code reviews and wrote technical documentation that standardised the team's coding practices.",
    ],
  },
]

// tone 'g' = custom business software (beige chips); default = real-estate ERP / CRM (blue chips)
export const clients = [
  { name: 'Faisal Town', url: 'https://www.linkedin.com/company/faisal-town-rec/', logo: 'faisal-town', sub: 'Real estate · Islamabad · Authorised sales partner', tags: ['ERP', 'CRM', 'Biometric'] },
  { name: 'Etihad Town Marketing', url: 'https://www.linkedin.com/company/etihad-town-marketing/', logo: 'etihad-town-logo-v2', sub: 'Real estate · Housing project marketing', tags: ['ERP', 'Dealer ledger & reports'] },
  { name: 'RUDN Enclave', url: 'https://www.linkedin.com/company/rudn-enclave-official/', logo: 'rudn-enclave', sub: 'Real estate · Rawalpindi · "Gateway of Luxury Living"', tags: ['Real-estate ERP', 'CRM'] },
  { name: 'Nova City', url: 'https://www.linkedin.com/company/novacityofficial/', logo: 'nova-city', sub: 'Real estate · Islamabad · "Upgrading Lifestyle"', tags: ['Real-estate ERP', 'CRM'] },
  { name: 'Forest Town', url: 'https://www.linkedin.com/company/forest-town-official/', logo: 'forest-town', sub: 'Real estate · Islamabad · Biophilic housing', tags: ['Real-estate ERP', 'CRM'] },
  { name: 'City Housing 512', url: 'https://www.linkedin.com/company/city-housing-512/', logo: 'city-housing', sub: 'Real estate · Housing projects', tags: ['Real-estate ERP', 'CRM'] },
  { name: 'Savvyions', url: 'https://www.linkedin.com/company/savvyions/', logo: 'savvyions', sub: 'Property, facilities, EdTech & AI · Dubai', tags: ['Property & facilities software'] },
  { name: 'Anchorage, Islamabad', logo: 'anchorage', sub: 'Housing society · Islamabad', tags: ['ERP', 'Member portal', 'Biometric'] },
  { name: 'iGate Technologies Pakistan', url: 'https://www.linkedin.com/company/igate-technologies-pakistan/', logo: 'igate', sub: 'E-commerce outsourcing · Islamabad · 201-500 staff', tags: ['Custom business software'], tone: 'g' },
  { name: 'Gun & Country Club', url: 'https://gcclub.org.pk/', logo: 'gcclub', sub: 'Sports & members club · Islamabad', tags: ['Membership & club management'], tone: 'g' },
  { name: 'Hair Club', url: 'https://www.hairclub.com.pk/', logo: 'hairclub', sub: 'Healthcare clinic chain · Islamabad', tags: ['Clinic & business software'], tone: 'g' },
]

export const erp = {
  intro: <><b>Super System</b> is a complete ERP for housing societies and real-estate developers. It runs daily operations for live projects at Faisal Town, Etihad Town, RUDN Enclave, Nova City, Forest Town, City Housing, Anchorage and others. It covers the whole property lifecycle, from land acquisition and plot inventory through booking, allotment, installments, balloting, transfers and NOCs to after-sales services. HR, payroll, finance, procurement, legal, GIS and member self-service are built in. A multi-instance manager runs several projects from one installation, and every sensitive action passes through a configurable approval workflow.</>,
  kpis: [['238', 'Controllers'], ['388', 'Models / tables'], ['20+', 'Top-level modules'], ['3', 'Portals: admin, member, dealer']],
  modules: [
    ['Property & Inventory', 'Projects, sectors, blocks, towers, floors, plots & units, size categories, plot status tracking'],
    ['Membership & Allotment', 'Booking, reservation, allotment, installment plans, balloting, transfer, cancellation, refunds'],
    ['CRM, Deals & Dealers', 'Leads, deal pipeline, deal finance approval, dealer portal, commission, dealer NOC & ledger'],
    ['Recovery', 'Receivables, overdue aging, collection rate, recovery officers, follow-ups, due lists'],
    ['HRMS & Payroll', 'Employee 360°, biometric attendance, leave policy, overtime, loans, pay scales, evaluations'],
    ['Land & GIS', 'Khasra / Khewat, Malkiyat & Khana Kasht, area conversion, map drawing & mutation shapes'],
    ['Vendors & Purchase', 'Demand → quotation → PR → PO → invoice → payment, with aging and approval pipeline'],
    ['Litigation & Documents', 'Courts, cases, hearings, lawyers; document management, templates, NDC & NOC requests'],
    ['BCS & Services', 'Help-desk tickets, rentals, tenants, maintenance, NUC and service charges'],
    ['Member Portal & Online Payments', 'Statements, pay-online, payment proofs, profile print, notices'],
    ['Workflow & Permissions', 'Dynamic multi-stage approvals with send-back; role, module, project, report and dashboard permissions'],
    ['Broadcasting & Alerts', 'WhatsApp & SMS campaigns (manual and scheduled), reminders, navbar & dashboard alerts'],
  ],
  highlights: [
    'Executive, finance, recovery and purchase dashboards with live KPIs and 12-month trends.',
    'Bulk Excel import with progress tracking, row-level validation and duplicate prevention.',
    'Payment gateway and bank bill/voucher APIs with duplicate-charge prevention.',
    'Production security reviews, stress testing, SSL and WHM/cPanel deployment, and multi-client cloning.',
  ],
  stack: ['PHP 7/8', 'Yii2', 'MySQL', 'jQuery / AJAX', 'Bootstrap', 'Charts', 'REST APIs', 'Payment gateways', 'WhatsApp API', 'Biometrics', 'TCPDF', 'Cron'],
}

// [file, title, description, wide?]
export const screens = [
  ['overall-overview', 'Executive overview', 'Inventory, receivables, transfers, NOC and BCS KPIs across all systems'],
  ['main-dashboard', 'Operations dashboard', 'Pending approvals, plot status by development stage, NOC & transfer overview'],
  ['finance-dashboard', 'Finance dashboard', 'Receipts vs payments, net cash flow, voucher types and approval queues'],
  ['recovery-dashboard', 'Recovery dashboard', 'Receivable, outstanding, overdue, collection rate and approval-stage aging'],
  ['allotments-list', 'Allotments', 'Status tabs, biometric verification flag, tower, floor and project filters'],
  ['vendor-purchase', 'Vendor & purchase', 'Demand → quotation → PR → PO → invoice pipeline with aging charts'],
  ['finance-reports', 'Finance reports centre', '37 reports: statements, ledgers, journals, trial balance, receiving & recovery', true],
  ['transactions', 'Vouchers & receivings', 'Installment receipts, payments, salary, JV, multiple receipts, adjustments and reversals', true],
  ['biometric-dashboard', 'CG Biometric — workstation', 'Server, scanner and session status, with member registration, allotment and transfer verification'],
  ['biometric-verification', 'CG Biometric — allotment check', 'File + CNIC lookup, live fingerprint scan and 1:N match against the saved print'],
]

export const biometric = {
  title: 'CG Biometric — fingerprint verification for the ERP',
  intro: 'A Windows desktop app I built in Flutter that plugs DigitalPersona U.are.U fingerprint readers into Super System, so no file can be allotted or transferred without the real owner present.',
  steps: [
    ['Register once', "The member's fingerprint is captured and saved against their CNIC, with image-quality checks before it is accepted."],
    ['Verify by file or transfer', 'Staff enter the file number and CNIC; the app pulls the member, plot and approval status from the ERP.'],
    ['Scan to match', 'A live scan is matched 1:N against the saved template through Windows Biometric Framework (Dart FFI); the result is logged back to the ERP.'],
  ],
  points: [
    'Templates stay on the secure server; the desktop app only holds a 5-hour session token.',
    'Server and scanner heartbeat every 30 s, with clear "plug in the reader" and offline states.',
    'Shipped as a branded installer per housing society (Anchorage, Faisal Town and others).',
    'Stops impersonation and proxy transfers, and removed manual attendance and identity checks.',
  ],
}

export const finance = {
  intro: <>I designed and built the accounting engine behind the ERP. Every receipt, payment, salary, commission, charge and adjustment posts a <b>balanced double-entry voucher</b> into a multi-level <b>Chart of Accounts</b>. Each voucher passes through staged approvals and feeds a full set of financial statements, by project or consolidated.</>,
  kpis: [['37', 'Financial reports'], ['8+', 'Voucher types'], ['2-stage', 'Voucher approvals'], ['Dr = Cr', 'Enforced on every posting'], ['Multi-project', 'Project & cost-centre books'], ['12-month', 'Cash-flow trend dashboards']],
  modules: [
    ['⊞', 'Chart of Accounts', 'Multi-level hierarchy: account groups → categories → control accounts → sub-accounts across assets, liabilities, equity, income and expense.'],
    ['⇄', 'Double-Entry Engine', 'Every transaction posts balanced Dr/Cr lines. Sales, installments, payroll, commission and procurement post automatically.'],
    ['±', 'Debit / Credit Vouchers', 'Cash and bank receipts, cash and bank payments, journal vouchers, adjustments, multiple receipts, salary payments, and a reversal list with full audit.'],
    ['▤', 'General Ledger', 'Account-wise running balances with opening and closing figures and drill-down to the voucher, plus vendor, project and cost-centre ledgers.'],
    ['⚖', 'Trial Balance', 'Period and cumulative trial balance, grouped or detailed, with an automatic debits-equal-credits integrity check.'],
    ['▥', 'Balance Sheet', 'Assets, liabilities and equity as at any date, project-wise or consolidated.'],
    ['↗', 'Profit & Loss Statement', 'Income versus expenditure by period, with an income and expenditure summary and comparison to the previous period.'],
    ['≈', 'Cash Flow', 'Cash and bank statements, receipts versus payments, and net cash flow with 12-month trends.'],
    ['✓', 'Monthly Reconciliation', 'Bank statements matched against book entries, cleared and uncleared cheques, and month-end reconciliation reports.'],
    ['⇪', 'Financial Import System', 'Bulk Excel import of opening balances, vouchers and installment receipts, with validation, progress tracking and duplicate prevention.'],
    ['₨', 'Attached Payment Types', 'Cash, bank deposit, cheque, pay order, online gateway and 1Link bank bill payment, each with an attached payment proof and mapped to the right account.'],
    ['⛨', 'Approvals & Controls', 'Stage-1 and stage-2 approvals with send-back and waiting-time aging. Separate queues for receiving, payments, charges, commission, payroll, POs and land.'],
  ],
  reports: [
    ['Daily, cash & statements · 10', ['Balance Sheet', 'Daily Report', 'Receiving Report', 'P&L Statement', 'Adjustment Report', 'Cash & Bank Statement', 'Cash Flow', 'Income & Expenditure']],
    ['Ledgers, journals & trial balance · 7', ['General Ledger', 'Project Summary', 'Trial Balance', 'Vendor Report', 'Cost Center Report', 'General Journal']],
    ['Receiving & recovery · 13', ['Daily Receiving', 'Other Charges', 'All Vouchers', 'Booking & Receivable', 'Income Report', 'Quarterly Receiving', 'Recovery Summary', 'Refund Reports']],
  ],
}

export const projectFilters = [['all', 'All'], ['edu', 'Education'], ['app', 'Mobile & Desktop'], ['api', 'APIs & FinTech'], ['tools', 'Automation & Tools'], ['biz', 'Business']]

export const projects = [
  { c: 'app', type: 'Windows desktop · Hardware', title: 'CG Biometric — Fingerprint Attendance & Verification', desc: 'A Flutter desktop app that connects DigitalPersona U.are.U readers to the ERP, shipped as a branded installer for each site.', points: ['Enrolment, image capture and 1:N verification through Windows Biometric Framework (Dart FFI).', 'Single JSON gateway API, 5-hour tokens and a status heartbeat every 30 s.', 'Offline/online detection, activity logs and role-based screens.'], stack: ['Flutter', 'Dart FFI', 'Provider', 'PHP API'] },
  { c: 'api', type: 'Microservices · FinTech', title: 'Banking API Integration Layer', desc: 'RESTful microservices that let partner banks query and pay ERP customer bills in real time.', points: ['Bill inquiry, voucher inquiry and payment-posting endpoints for multiple banks.', 'Formal integration docs and security/readiness assessments against vendor requirements.', 'Faster bank onboarding and compliance sign-off.'], stack: ['Python', 'FastAPI', 'REST', 'MySQL'] },
  { c: 'edu', type: 'SaaS · Education', title: 'Multi-School Management System (LMS)', desc: 'One installation runs many schools, with data isolated per school.', points: ['Students, academics, exams, calendar, online classes and courses.', 'Syllabus mapping (class → subject → chapter → topic → hours), lesson plans and progress tracking.', 'Fees with online payments, webhooks and reminder batches; HR, recruitment, inventory, CRM, chat and WhatsApp.', 'Flutter student-portal app for students and parents.'], stack: ['Yii2', 'MySQL', 'Payments', 'Cron', 'Flutter'] },
  { c: 'edu', type: 'E-learning platform', title: 'Online Quran Academy', desc: 'A management platform for an online academy, hosted as SaaS under WebixPK.', points: ['Student enrolment and live online-class scheduling.', 'Teacher HR, fee collection and calendar.', 'Support ticketing, reporting, backups and in-app documentation.'], stack: ['PHP', 'Yii2', 'MySQL', 'Bootstrap 5'] },
  { c: 'biz', type: 'Retail · POS', title: 'POS & Inventory Management', desc: 'Point-of-sale and stock control for retail businesses.', points: ['Products, purchases, sales, suppliers and customers.', 'Stock levels, stock audits, finance and reports.', 'PDF invoices and receipts, notifications, multi-module settings.'], stack: ['Yii2', 'MySQL', 'TCPDF', 'Toastr'] },
  { c: 'app', type: 'Mobile · Healthcare', title: 'Healthpill — Healthcare App', desc: 'A patient app used across Pakistan.', points: ['Medicine ordering and delivery tracking.', 'Online doctor consultations.', 'Payment gateway, real-time updates and a PHP admin dashboard on an API-driven backend.'], stack: ['Flutter', 'PHP', 'MySQL', 'REST'] },
  { c: 'app', type: 'Mobile · Android', title: 'Sales Dialer with Two-Way Call Recording', desc: 'An Android dialer for sales and CRM teams.', points: ['Two-way call recording with in-app playback.', 'Built for lead follow-up and quality review.', 'Shipped as a signed release APK.'], stack: ['Flutter', 'Android', 'Gradle'] },
  { c: 'tools', type: 'Desktop · AI automation', title: 'Digital Employee — OCR Document Automation', desc: 'An offline desktop "digital worker" for repetitive data entry.', points: ['Watches folders, reads receipt and document images with OCR and extracts fields by template.', 'Stores results in SQLite and posts them to business endpoints.', 'Live highlight view, charts, database viewer, cURL builder and a plug-in module system.'], stack: ['Python', 'Tkinter', 'RapidOCR', 'SQLite'] },
  { c: 'tools', type: 'Security · QA tooling', title: 'StressScope — Web Security & Load Testing', desc: 'Audits a web app in four phases:', points: ['Directory exposure scan for configs, dumps, keys and backups.', 'Crawl with security-header checks and a read-only SQL-injection probe.', 'Form and upload validation, then a concurrency stress ramp with Excel/Word reports.'], stack: ['FastAPI', 'WebSockets', 'Playwright', 'httpx'] },
]

export const practices = [
  ['Architecture first', 'MVC/MVVM, modular controllers, a reusable approval engine and multi-tenant data isolation.'],
  ['Data & financial integrity', 'Normalised schemas, balanced double-entry postings, validated imports, duplicate prevention, backups and audit logs.'],
  ['Security by default', 'Role and permission checks, token APIs, restricted admin access, SSL and regular scanning.'],
  ['Automate the routine', 'Cron reminders, WhatsApp/SMS broadcasts, biometric sync, OCR entry and real-time notifications.'],
]
