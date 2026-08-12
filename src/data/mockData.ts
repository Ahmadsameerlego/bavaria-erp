import {
  Project,
  Client,
  ProjectStage,
  ProjectTeamMember,
  DesignTask,
  DesignFile,
  Employee,
  AttendanceRecord,
  SiteUpdate,
  WorkActivity,
  SitePhoto,
  ProjectIssue,
  Supplier,
  PurchaseRequest,
  Purchase,
  ExpenseRequest,
  PaymentRecord,
  ClientCertificate,
  ClientPaymentRecord,
  ContractorPayment,
  ContractorPaymentRecord,
  Activity,
  NotificationItem,
  User
} from '../types';

export const INITIAL_USER: User = {
  id: 'usr-1',
  name: 'المهندس سفيان الشريف',
  nameEn: 'Arch. Sufyan El-Sherif',
  email: 'admin@bavaria-id.com',
  role: 'مدير المشاريع والرئيس التنفيذي للتصميم',
  roleEn: 'Chief Design Officer & Project Director',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  department: 'الإدارة الهندسية'
};

export const MOCK_ENGINEERS: ProjectTeamMember[] = [
  {
    id: 'eng-1',
    name: 'م. سفيان الشريف',
    nameEn: 'Arch. Sufyan El-Sherif',
    role: 'رئيس قسم الهندسة المعمارية',
    roleAr: 'رئيس قسم الهندسة المعمارية',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    assignmentStatus: 'Assigned'
  },
  {
    id: 'eng-2',
    name: 'م. كريم الشناوي',
    nameEn: 'Eng. Kareem El-Shennawy',
    role: 'مهندس تنفيذ موقعي رئيسي',
    roleAr: 'مهندس تنفيذ موقعي رئيسي',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    assignmentStatus: 'Assigned'
  },
  {
    id: 'eng-3',
    name: 'م. زياد فهمي',
    nameEn: 'Eng. Ziyad Fahmy',
    role: 'استشاري الإشراف المعماري',
    roleAr: 'استشاري الإشراف المعماري',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
    assignmentStatus: 'Assigned'
  }
];

export const MOCK_DESIGNERS: ProjectTeamMember[] = [
  {
    id: 'des-1',
    name: 'م. سارة الجمال',
    nameEn: 'Arch. Sarah El-Gammal',
    role: 'كبير مصممي الديكور الداخلي',
    roleAr: 'كبير مصممي الديكور الداخلي',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    assignmentStatus: 'Assigned'
  },
  {
    id: 'des-2',
    name: 'م. نورهان صبري',
    nameEn: 'Arch. Nourhan Sabry',
    role: 'مصممة 3D & VR Moodboards',
    roleAr: 'مصممة 3D & VR Moodboards',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    assignmentStatus: 'Assigned'
  },
  {
    id: 'des-3',
    name: 'م. فريدة عبدالحميد',
    nameEn: 'Arch. Farida Abdelhamid',
    role: 'أخصائية إضاءة وخامات معمارية',
    roleAr: 'أخصائية إضاءة وخامات معمارية',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    assignmentStatus: 'Assigned'
  }
];

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'cli-1',
    name: 'المهندس أحمد فؤاد الشريف',
    nameEn: 'Eng. Ahmed Fouad El-Sherif',
    companyName: 'مجموعة الشريف الاستثمارية',
    phone: '+20 100 987 6543',
    email: 'ahmed.elsherif@private-office.eg',
    address: 'القاهرة - التجمع الخامس - شارع التسعين الشمالي',
    type: 'Private Resident',
    typeAr: 'عميل سكني خاص',
    notes: 'عميل VIP يفضل طراز النيوكلاسيك الفاخر والرخام الإيطالي Calacatta.',
    activeProjectsCount: 1,
    totalValue: 18200000,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-2',
    name: 'شركة النيل للتطوير العقاري',
    nameEn: 'Nile Real Estate Development',
    companyName: 'مجموعة النيل القابضة',
    phone: '+20 120 123 4567',
    email: 'info@nile-dev.eg',
    address: 'القاهرة - المعادي - كورنيش النيل برج النيل ط 18',
    type: 'VIP Corporate',
    typeAr: 'شركات كبرى VIP',
    notes: 'مطور عقاري تجاري رئيسي لأبراج ومجمعات مكاتب العاصمة الإدارية والتجمع.',
    activeProjectsCount: 2,
    totalValue: 34500000,
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-3',
    name: 'الدكتور شريف منصور',
    nameEn: 'Dr. Sherif Mansour',
    phone: '+20 110 444 3322',
    email: 's.mansour@medcenter.eg',
    address: 'الشيخ زايد - كمبوند أليجريا - بنتهاوس 08',
    type: 'Commercial Developer',
    typeAr: 'تطوير تجاري وسكني',
    notes: 'يفضل الطراز المودرن المينيمالي مع أنظمة المنزل الذكي (Smart Home).',
    activeProjectsCount: 1,
    totalValue: 8900000,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-4',
    name: 'مجموعة الأهرام القابضة',
    nameEn: 'Al-Ahram Holding Group',
    companyName: 'الأهرام للاستثمار العقاري',
    phone: '+20 101 777 8899',
    email: 'contact@alahram-group.eg',
    address: '6 أكتوبر - المحور المركزي',
    type: 'VIP Corporate',
    typeAr: 'شركات كبرى VIP',
    notes: 'مجموعة استثمارية رائدة تتطلع لتطوير فيلات سكنية فاخرة.',
    activeProjectsCount: 1,
    totalValue: 14500000,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-5',
    name: 'الأستاذة نورهان الألفي',
    nameEn: 'Nourhan El-Alfy',
    phone: '+20 122 111 2233',
    email: 'n.elalfy@design-art.eg',
    address: 'الإسكندرية - كفر عبده',
    type: 'Private Resident',
    typeAr: 'عميل سكني خاص',
    notes: 'شاليه ساحلي فندقي بطراز مديترينيان عالي الفخامة بالساحل الشمالي.',
    activeProjectsCount: 0,
    totalValue: 9200000,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'prj-1',
    code: 'PRJ-2026-001',
    name: 'فيلّا المهندس أحمد الشريف - التجمع الخامس',
    nameEn: 'Villa Ahmed El-Sherif - Fifth Settlement',
    clientId: 'cli-1',
    clientName: 'المهندس أحمد فؤاد الشريف',
    clientNameEn: 'Eng. Ahmed Fouad El-Sherif',
    category: 'Interior Design',
    categoryAr: 'تصميم داخلي وتنفيذي',
    projectType: 'Luxury Neoclassical Villa',
    location: 'القاهرة - التجمع الخامس - النرجس',
    contractValue: 18200000,
    initialBudget: 14500000,
    startDate: '2026-01-10',
    expectedCompletion: '2026-11-30',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 63,
    description: 'مشروع تصميم وتنفيذ داخلي كلي لقصـر سكني يقع في التجمع الخامس بالقاهرة على مساحة 1,400 متر مربع بالطراز النيوكلاسيكي الملكي.',
    responsibleEngineerId: 'eng-1',
    responsibleEngineerName: 'م. سفيان الشريف',
    assignedTeam: [MOCK_ENGINEERS[0], MOCK_ENGINEERS[1], MOCK_DESIGNERS[0], MOCK_DESIGNERS[1]],
    archived: false
  },
  {
    id: 'prj-2',
    code: 'PRJ-2026-002',
    name: 'مقر شركة النيل - العاصمة الإدارية',
    nameEn: 'Nile HQ - New Administrative Capital',
    clientId: 'cli-2',
    clientName: 'شركة النيل للتطوير العقاري',
    clientNameEn: 'Nile Real Estate Development',
    category: 'Architecture',
    categoryAr: 'هندسة معمارية وتكتلية',
    projectType: 'Commercial Corporate HQ',
    location: 'العاصمة الإدارية - حي المال والأعمال',
    contractValue: 12500000,
    initialBudget: 9600000,
    startDate: '2025-09-15',
    expectedCompletion: '2026-04-15',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 78,
    description: 'تأثيث وتجهيز المقر الرئيسي لشركة النيل على طابقين كاملين ببرج العاصمة الإدارية.',
    responsibleEngineerId: 'eng-2',
    responsibleEngineerName: 'م. كريم الشناوي',
    assignedTeam: [MOCK_ENGINEERS[1], MOCK_DESIGNERS[2]],
    archived: false
  },
  {
    id: 'prj-3',
    code: 'PRJ-2026-003',
    name: 'بنتهاوس أليجريا - الشيخ زايد',
    nameEn: 'Allegria Penthouse 08 - Sheikh Zayed',
    clientId: 'cli-3',
    clientName: 'الدكتور شريف منصور',
    clientNameEn: 'Dr. Sherif Mansour',
    category: 'Decoration',
    categoryAr: 'ديكور وتأثيث فاخر',
    projectType: 'High-end Modern Penthouse',
    location: 'الشيخ زايد - كمبوند أليجريا',
    contractValue: 8900000,
    initialBudget: 7000000,
    startDate: '2025-11-01',
    expectedCompletion: '2026-03-01',
    status: 'Design',
    statusAr: 'قيد التصميم',
    progress: 45,
    description: 'تصميم بنتهاوس فاخر يطل على الجولف بالشيخ زايد بأسلوب المودرن المعاصر.',
    responsibleEngineerId: 'eng-1',
    responsibleEngineerName: 'م. سفيان الشريف',
    assignedTeam: [MOCK_ENGINEERS[0], MOCK_DESIGNERS[1]],
    archived: false
  },
  {
    id: 'prj-4',
    code: 'PRJ-2026-004',
    name: 'منتجع مارينا الساحل - الساحل الشمالي',
    nameEn: 'Marina Coastal Resort - North Coast',
    clientId: 'cli-2',
    clientName: 'شركة النيل للتطوير العقاري',
    clientNameEn: 'Nile Real Estate Development',
    category: 'Turnkey Construction',
    categoryAr: 'تسليم مفتاح ومقاولات',
    projectType: 'Coastal Resort',
    location: 'الساحل الشمالي - رأس الحكمة',
    contractValue: 28000000,
    initialBudget: 22500000,
    startDate: '2026-02-01',
    expectedCompletion: '2027-06-30',
    status: 'Planning',
    statusAr: 'قيد التخطيط',
    progress: 15,
    description: 'تطوير معماري متكامل لمنتجع ساحلي يتضمن 12 شاليه فاخر.',
    responsibleEngineerId: 'eng-3',
    responsibleEngineerName: 'م. زياد فهمي',
    assignedTeam: [MOCK_ENGINEERS[2], MOCK_DESIGNERS[0]],
    archived: false
  },
  {
    id: 'prj-5',
    code: 'PRJ-2026-005',
    name: 'فيلّا الأهرام السكنية - 6 أكتوبر',
    nameEn: 'Al-Ahram Private Villa - 6th of October',
    clientId: 'cli-4',
    clientName: 'مجموعة الأهرام القابضة',
    clientNameEn: 'Al-Ahram Holding Group',
    category: 'Interior Design',
    categoryAr: 'تصميم داخلي وتنفيذي',
    projectType: 'Private Villa',
    location: '6 أكتوبر - غرب سوميد',
    contractValue: 14500000,
    initialBudget: 11100000,
    startDate: '2026-03-01',
    expectedCompletion: '2026-12-15',
    status: 'Planning',
    statusAr: 'قيد التخطيط',
    progress: 10,
    description: 'تصميم وتنفيذ فيلا سكنية فاخرة بالطراز الأندلسي المودرن.',
    responsibleEngineerId: 'eng-1',
    responsibleEngineerName: 'م. سفيان الشريف',
    assignedTeam: [MOCK_ENGINEERS[0], MOCK_DESIGNERS[2]],
    archived: false
  }
];

export const INITIAL_STAGES: ProjectStage[] = [
  // Stages for Villa Ahmed (prj-1)
  {
    id: 'stg-1-1',
    projectId: 'prj-1',
    name: '1. التصميم المعماري واعتماد المخططات (Design Phase)',
    nameEn: '1. Architectural Design & Layouts',
    status: 'Completed',
    statusAr: 'مكتملة',
    progress: 100,
    startDate: '2026-01-10',
    expectedEndDate: '2026-02-28'
  },
  {
    id: 'stg-1-2',
    projectId: 'prj-1',
    name: '2. التأسيس الكهربائي وتوزيع الإضاءة (Electrical Setup)',
    nameEn: '2. Electrical Setup & Lighting',
    status: 'Completed',
    statusAr: 'مكتملة',
    progress: 100,
    startDate: '2026-03-01',
    expectedEndDate: '2026-04-15'
  },
  {
    id: 'stg-1-3',
    projectId: 'prj-1',
    name: '3. السباكة والصرف وتكييف HVAC (Plumbing & HVAC)',
    nameEn: '3. Plumbing & HVAC Layout',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 75,
    startDate: '2026-04-16',
    expectedEndDate: '2026-06-30'
  },
  {
    id: 'stg-1-4',
    projectId: 'prj-1',
    name: '4. تركيب الرخام والتشطيبات الداخلية (Finishing)',
    nameEn: '4. Interior Marble & Finishing',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 40,
    startDate: '2026-07-01',
    expectedEndDate: '2026-10-15'
  },
  {
    id: 'stg-1-5',
    projectId: 'prj-1',
    name: '5. الفرش النهائي والاستلام الملكي (Final Handover)',
    nameEn: '5. Furniture & Final Handover',
    status: 'Not Started',
    statusAr: 'لم تبدأ بعد',
    progress: 0,
    startDate: '2026-10-16',
    expectedEndDate: '2026-11-30'
  },

  // Stages for Office 21 (prj-2)
  {
    id: 'stg-2-1',
    projectId: 'prj-2',
    name: '1. إزالة القواطع والمخطط التنفيذي',
    nameEn: '1. Demolition & Executive Blueprint',
    status: 'Completed',
    statusAr: 'مكتملة',
    progress: 100,
    startDate: '2025-09-15',
    expectedEndDate: '2025-10-30'
  },
  {
    id: 'stg-2-2',
    projectId: 'prj-2',
    name: '2. تشطيب الزجاج والنجارة وتغطية الأسقف',
    nameEn: '2. Glass Partitions & Ceiling Fitout',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 70,
    startDate: '2025-11-01',
    expectedEndDate: '2026-04-15'
  }
];

export const INITIAL_DESIGN_TASKS: DesignTask[] = [
  {
    id: 'tsk-1',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد الشريف',
    name: 'تصميم ورندر مجلس الضيوف 360 VR',
    nameEn: 'Guest Majlis 360 VR Render',
    assignedDesignerId: 'des-1',
    assignedDesignerName: 'م. سارة الجمال',
    assignedDesignerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100',
    dueDate: '2026-08-20',
    priority: 'High',
    priorityAr: 'عالية',
    status: 'Approved',
    statusAr: 'معتمدة من المالك',
    progress: 100,
    description: 'تجهيز لقطات الـ 3D والريندر التفاعلي لمجلس الضيوف الرئيسي بالطراز النيوكلاسيكي مع عينات الرخام والجبس.'
  },
  {
    id: 'tsk-2',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد الشريف',
    name: 'مخطط توزيع الإضاءة المخفية والتكييف (HVAC Layout)',
    nameEn: 'Hidden Lighting & HVAC Layout Drawings',
    assignedDesignerId: 'des-2',
    assignedDesignerName: 'م. نورهان صبري',
    assignedDesignerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
    dueDate: '2026-08-25',
    priority: 'High',
    priorityAr: 'عالية',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 60,
    description: 'إصدار مخططات CAD الموقعية لتوزيع فتحات التكييف الدائرية والإضاءات المخفية الكوف.'
  },
  {
    id: 'tsk-3',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد الشريف',
    name: 'لوحة الخامات Moodboard وتنسيق الرخام الإيطالي',
    nameEn: 'Calacatta Marble & Wood Moodboard',
    assignedDesignerId: 'des-1',
    assignedDesignerName: 'م. سارة الجمال',
    assignedDesignerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100',
    dueDate: '2026-08-28',
    priority: 'Medium',
    priorityAr: 'متوسطة',
    status: 'Review',
    statusAr: 'قيد مراجعة المهندس',
    progress: 90,
    description: 'تأمين عينات الرخام الإيطالي الكالاكاتا مع التكسيات الخشبية الجوز لمراجعة المالك.'
  },
  {
    id: 'tsk-4',
    projectId: 'prj-2',
    projectName: 'مقر شركة النيل',
    name: 'تصميم المكاتب التنفيذية وقاعة الاجتماعات',
    nameEn: 'Executive Offices & Conference Room Design',
    assignedDesignerId: 'des-3',
    assignedDesignerName: 'م. فريدة عبدالحميد',
    assignedDesignerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100',
    dueDate: '2026-08-30',
    priority: 'Medium',
    priorityAr: 'متوسطة',
    status: 'In Progress',
    statusAr: 'قيد التنفيذ',
    progress: 75,
    description: 'تنسيق النجارة المخصصة وقواطع الزجاج الذكي لغرفة الاجتماعات الرئيسية.'
  }
];

export const INITIAL_DESIGN_FILES: DesignFile[] = [
  {
    id: 'fil-1',
    taskId: 'tsk-1',
    projectId: 'prj-1',
    name: 'رندر مجلس الضيوف الرئيسي - المنظور الأول (V1)',
    version: 'V1',
    fileType: '3D Render',
    fileTypeAr: 'رندر 3D ثلاثي الأبعاد',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    previewImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400',
    uploadDate: '2026-07-15',
    isCurrent: false,
    isApproved: false,
    notes: 'النسخة الأولى المبدئية قبل تعديل توزيع الثريات بناء على طلب المهندس أحمد.'
  },
  {
    id: 'fil-2',
    taskId: 'tsk-1',
    projectId: 'prj-1',
    name: 'رندر مجلس الضيوف الملكي - المعتمد 360 VR (V2)',
    version: 'V2',
    fileType: '3D Render',
    fileTypeAr: 'رندر 3D ثلاثي الأبعاد',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    previewImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=400',
    uploadDate: '2026-08-01',
    isCurrent: true,
    isApproved: true,
    notes: 'النسخة النهائية المعتمدة من المالك بعد إضافة التكسيات الخشبية والإضاءة المخفية.'
  },
  {
    id: 'fil-3',
    taskId: 'tsk-3',
    projectId: 'prj-1',
    name: 'جدول مواصفات الرخام الإيطالي Calacatta Gold (V1)',
    version: 'V1',
    fileType: 'Specification',
    fileTypeAr: 'كراسة المواصفات والخامات',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
    previewImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=400',
    uploadDate: '2026-08-05',
    isCurrent: true,
    isApproved: true,
    notes: 'عينة الرخام الإيطالي المعتمدة لأرضيات المدخل والمجلس.'
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    user: 'م. سارة الجمال',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100',
    action: 'قامت برفع النسخة المعتمدة V2 لرندر مجلس الضيوف',
    actionEn: 'Uploaded approved V2 render for Guest Majlis',
    target: 'فيلّا المهندس أحمد - PRJ-2026-001',
    timestamp: 'منذ 15 دقيقة'
  },
  {
    id: 'act-2',
    user: 'المهندس أحمد فؤاد الشريف',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
    action: 'اعتمد لوحة مواصفات الرخام الإيطالي Calacatta',
    actionEn: 'Approved Calacatta Italian marble specs sheet',
    target: 'فيلّا المهندس أحمد - PRJ-2026-001',
    timestamp: 'منذ ساعتين'
  },
  {
    id: 'act-3',
    user: 'م. كريم الشناوي',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    action: 'حدّث نسبة إنجاز مرحلة السباكة والتكييف إلى 75%',
    actionEn: 'Updated Plumbing & HVAC stage progress to 75%',
    target: 'فيلّا المهندس أحمد - PRJ-2026-001',
    timestamp: 'منذ 4 ساعات'
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'اعتماد المالك للرندر النهائي',
    titleEn: 'Client 3D Render Sign-off',
    message: 'قام المهندس أحمد الشريف باعتتماد النسخة V2 لمجلس الضيوف.',
    messageEn: 'Eng. Ahmed El-Sherif approved Guest Majlis V2 render.',
    timestamp: 'منذ 15 دقيقة',
    read: false,
    type: 'design'
  },
  {
    id: 'not-2',
    title: 'تحديث نسبة إنجاز المشروع',
    titleEn: 'Project Progress Update',
    message: 'ارتفعت نسبة الإنجاز الكلية لـ فيلّا المهندس أحمد إلى 63%.',
    messageEn: 'Overall progress for Villa Ahmed increased to 63%.',
    timestamp: 'منذ ساعتين',
    read: false,
    type: 'project'
  }
];

// SPRINT 2 INITIAL DATASETS: WORKFORCE, ATTENDANCE, SITE UPDATES, PHOTOS, ISSUES

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    name: 'م. كريم الشناوي',
    nameEn: 'Eng. Kareem El-Shennawy',
    role: 'مهندس موقع تنفيذي رئيسي',
    roleAr: 'مهندس موقع تنفيذي رئيسي',
    phone: '+20 100 111 2233',
    email: 'kareem.shennawy@bavaria-id.com',
    workerType: 'Site Engineer',
    workerTypeAr: 'مهندس موقع',
    trade: 'General Supervision',
    status: 'Checked In',
    statusAr: 'حاضر بالموقع',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    currentProjectId: 'prj-1',
    currentProjectName: 'فيلّا المهندس أحمد - التجمع الخامس'
  },
  {
    id: 'emp-2',
    name: 'محمد علي النجار',
    nameEn: 'Mohamed Ali',
    role: 'فني كهرباء وحساسات ذكية',
    roleAr: 'فني كهرباء وحساسات ذكية',
    phone: '+20 101 222 3344',
    email: 'mohamed.ali@bavaria-id.com',
    workerType: 'Technician',
    workerTypeAr: 'فني متخصص',
    trade: 'Electrical',
    status: 'Checked In',
    statusAr: 'حاضر بالموقع',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    currentProjectId: 'prj-1',
    currentProjectName: 'فيلّا المهندس أحمد - التجمع الخامس'
  },
  {
    id: 'emp-3',
    name: 'علي مصطفى السيد',
    nameEn: 'Ali Mostafa',
    role: 'فني تكييف HVAC وتمديدات',
    roleAr: 'فني تكييف HVAC وتمديدات',
    phone: '+20 102 333 4455',
    email: 'ali.mostafa@bavaria-id.com',
    workerType: 'Technician',
    workerTypeAr: 'فني متخصص',
    trade: 'HVAC',
    status: 'Assigned',
    statusAr: 'مسند للمشروع',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    currentProjectId: 'prj-1',
    currentProjectName: 'فيلّا المهندس أحمد - التجمع الخامس'
  },
  {
    id: 'emp-4',
    name: 'عمر حسن عبدالرحمن',
    nameEn: 'Omar Hassan',
    role: 'فني سباكة وصرف صحي',
    roleAr: 'فني سباكة وصرف صحي',
    phone: '+20 103 444 5566',
    email: 'omar.hassan@bavaria-id.com',
    workerType: 'Craftsman',
    workerTypeAr: 'حرفي ماهِر',
    trade: 'Plumbing',
    status: 'Checked In',
    statusAr: 'حاضر بالموقع',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    currentProjectId: 'prj-1',
    currentProjectName: 'فيلّا المهندس أحمد - التجمع الخامس'
  },
  {
    id: 'emp-5',
    name: 'محمود كريم الجيار',
    nameEn: 'Mahmoud Karim',
    role: 'معلم تركيب رخام وبورسلين',
    roleAr: 'معلم تركيب رخام وبورسلين',
    phone: '+20 104 555 6677',
    email: 'mahmoud.karim@bavaria-id.com',
    workerType: 'Craftsman',
    workerTypeAr: 'حرفي ماهِر',
    trade: 'Finishing',
    status: 'Assigned',
    statusAr: 'مسند للمشروع',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    currentProjectId: 'prj-1',
    currentProjectName: 'فيلّا المهندس أحمد - التجمع الخامس'
  },
  {
    id: 'emp-6',
    name: 'يوسف إبراهيم زكي',
    nameEn: 'Youssef Ibrahim',
    role: 'فني دهانات وديكورات جدارية',
    roleAr: 'فني دهانات وديكورات جدارية',
    phone: '+20 105 666 7788',
    email: 'youssef.ibrahim@bavaria-id.com',
    workerType: 'Worker',
    workerTypeAr: 'عامل موقع',
    trade: 'Painting',
    status: 'Available',
    statusAr: 'متاح للعمل',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'emp-7',
    name: 'م. زياد فهمي',
    nameEn: 'Eng. Ziyad Fahmy',
    role: 'استشاري موقع ومقاولات',
    roleAr: 'استشاري موقع ومقاولات',
    phone: '+20 106 777 8899',
    email: 'ziyad.fahmy@bavaria-id.com',
    workerType: 'Site Engineer',
    workerTypeAr: 'مهندس موقع',
    trade: 'Construction',
    status: 'Assigned',
    statusAr: 'مسند للمشروع',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    currentProjectId: 'prj-4',
    currentProjectName: 'منتجع مارينا الساحل'
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-1',
    employeeId: 'emp-1',
    employeeName: 'م. كريم الشناوي',
    employeeRole: 'مهندس موقع تنفيذي رئيسي',
    employeeAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    date: '2026-08-11',
    checkInTime: '08:12 AM',
    location: 'فيلّا التجمع الخامس - النرجس',
    gpsStatus: 'Verified',
    coordinates: '30.0274° N, 31.4913° E',
    status: 'Present',
    statusAr: 'حاضر بالموقع',
    type: 'Site'
  },
  {
    id: 'att-2',
    employeeId: 'emp-2',
    employeeName: 'محمد علي النجار',
    employeeRole: 'فني كهرباء وحساسات',
    employeeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    date: '2026-08-11',
    checkInTime: '08:25 AM',
    location: 'فيلّا التجمع الخامس - النرجس',
    gpsStatus: 'Verified',
    coordinates: '30.0274° N, 31.4913° E',
    status: 'Present',
    statusAr: 'حاضر بالموقع',
    type: 'Site'
  },
  {
    id: 'att-3',
    employeeId: 'emp-4',
    employeeName: 'عمر حسن عبدالرحمن',
    employeeRole: 'فني سباكة وصرف صحي',
    employeeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    date: '2026-08-11',
    checkInTime: '08:40 AM',
    location: 'فيلّا التجمع الخامس - النرجس',
    gpsStatus: 'Verified',
    coordinates: '30.0274° N, 31.4913° E',
    status: 'Late',
    statusAr: 'متأخر 10 د',
    type: 'Site'
  }
];

export const INITIAL_SITE_UPDATES: SiteUpdate[] = [
  {
    id: 'upd-1',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    date: '2026-08-11',
    engineerId: 'emp-1',
    engineerName: 'م. كريم الشناوي',
    engineerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    summary: 'إتمام التأسيس الكهربائي ومواسير التكييف بالدور الأرضي بنسبة 70%، وبدء تجهيز أرضيات الرخام.',
    progress: 70,
    notes: 'تم فحص استقامة اللوحات الكهربائية الرئيسية ومراجعة عينات الرخام الموردة للموقع.'
  }
];

export const INITIAL_WORK_ACTIVITIES: WorkActivity[] = [
  {
    id: 'act-w1',
    siteUpdateId: 'upd-1',
    projectId: 'prj-1',
    trade: 'Electrical',
    title: 'تأسيس مواسير وسحب أسلاك اللوحات بالدور الأرضي',
    progress: 70,
    status: 'In Progress',
    statusAr: 'قيد التنفيذ'
  },
  {
    id: 'act-w2',
    siteUpdateId: 'upd-1',
    projectId: 'prj-1',
    trade: 'HVAC',
    title: 'تركيب فتحات التكييف الدائرية الجانبية بالمجلس',
    progress: 85,
    status: 'In Progress',
    statusAr: 'قيد التنفيذ'
  },
  {
    id: 'act-w3',
    siteUpdateId: 'upd-1',
    projectId: 'prj-1',
    trade: 'Plumbing',
    title: 'اختبار ضغط شبكة تغذية المياه بالحمامات الرئيسية',
    progress: 100,
    status: 'Completed',
    statusAr: 'مكتملة'
  }
];

export const INITIAL_SITE_PHOTOS: SitePhoto[] = [
  {
    id: 'pho-1',
    projectId: 'prj-1',
    siteUpdateId: 'upd-1',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80&w=800',
    caption: 'معاينة أعمال التأسيس الكهربائي وتمديد الخراطيم بالموقع - التجمع الخامس',
    uploadDate: '2026-08-11',
    uploadedByName: 'م. كريم الشناوي'
  },
  {
    id: 'pho-2',
    projectId: 'prj-1',
    siteUpdateId: 'upd-1',
    url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    caption: 'فحص عينات الرخام الإيطالي Calacatta المورد للمدخل الرئيسي',
    uploadDate: '2026-08-11',
    uploadedByName: 'م. كريم الشناوي'
  }
];

export const INITIAL_PROJECT_ISSUES: ProjectIssue[] = [
  {
    id: 'iss-1',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    title: 'تأخر توريد أسلاك السويدي الكهربائية للموقع',
    description: 'تأخر شحنة كابلات الكهرباء 6 مم الخاصة باللوحات الفرعية من المورد لمدة 3 أيام مما يهدد إغلاق خراطيم الدور الأول.',
    priority: 'High',
    priorityAr: 'عالية (High)',
    status: 'Open',
    statusAr: 'قيد المتابعة (Open)',
    assignedToId: 'emp-1',
    assignedToName: 'م. كريم الشناوي',
    createdDate: '2026-08-11'
  }
];

// SPRINT 3 INITIAL DATASETS: SUPPLIERS, PURCHASE REQUESTS, PURCHASES, EXPENSES, PAYMENTS

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    name: 'شركة الأهرام للتوريدات الكهربائية والكابلات',
    contactPerson: 'المهندس مدحت الأهرامي',
    phone: '+20 100 999 8877',
    email: 'sales@ahram-electric.eg',
    category: 'Electrical',
    categoryAr: 'توريدات كهربائية وتمديدات',
    notes: 'مورد معتمد لكابلات ومواسير السويدي الأصلية مع ضمان 10 سنوات.'
  },
  {
    id: 'sup-2',
    name: 'مجموعة كليوباترا للرخام والبورسلين الإيطالي',
    contactPerson: 'الأستاذ سامح عبدالمجيد',
    phone: '+20 101 888 7766',
    email: 'info@cleopatra-marble.com',
    category: 'Marble & Tiles',
    categoryAr: 'رخام وبورسلين وسيراميك',
    notes: 'مورد رخام Calacatta Gold وتركيبات الأرضيات الملكية.'
  },
  {
    id: 'sup-3',
    name: 'الشركة الوطنية لأعمال السباكة ومحابس الهانزجروهي',
    contactPerson: 'م. حسام الدين',
    phone: '+20 102 777 6655',
    email: 'orders@national-plumbing.eg',
    category: 'Plumbing',
    categoryAr: 'سباكة وأطقم حمامات',
    notes: 'وكيل معتمد لأطقم الخلاطات الألمانية والأنظمة الدفينة.'
  },
  {
    id: 'sup-4',
    name: 'شركة الأندلس لأنظمة التكييف والتهوية HVAC',
    contactPerson: 'م. طارق الأندلسي',
    phone: '+20 103 666 5544',
    email: 'projects@andalus-hvac.com',
    category: 'HVAC',
    categoryAr: 'أنظمة تكييف وتهوية',
    notes: 'متخصصون في التكييف الكونسيلد والدكت المخفي.'
  },
  {
    id: 'sup-5',
    name: 'مؤسسة النيل للدهانات والديكورات الحديثة',
    contactPerson: 'الأستاذ وائل خيري',
    phone: '+20 104 555 4433',
    email: 'nile.paints@gmail.com',
    category: 'Finishing',
    categoryAr: 'دهانات ومواد تشطيب',
    notes: 'مورد دهانات جوتن والتكسيات الخشبية البديلة.'
  }
];

export const INITIAL_PURCHASE_REQUESTS: PurchaseRequest[] = [
  {
    id: 'pr-1',
    code: 'PR-2026-001',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    requestedById: 'emp-1',
    requestedByName: 'م. كريم الشناوي',
    category: 'معدات وكابلات كهربائية',
    description: 'توريد كابلات أسلاك السويدي 6 مم ولوحات التوزيع الفرعية للدور الأرضي',
    quantity: 1,
    estimatedAmount: 35000,
    requiredDate: '2026-08-15',
    supplierId: 'sup-1',
    supplierName: 'شركة الأهرام للتوريدات الكهربائية',
    notes: 'طلب عاجل لاستكمال تأسيس خراطيم الدور الأول.',
    status: 'Approved',
    statusAr: 'معتمد (Approved)',
    approvedByName: 'المهندس سفيان الشريف',
    approvalDate: '2026-08-11'
  },
  {
    id: 'pr-2',
    code: 'PR-2026-002',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    requestedById: 'emp-4',
    requestedByName: 'عمر حسن عبدالرحمن',
    category: 'أطقم سباكة دفينة',
    description: 'توريد قواعد ومحابس هانزجروهي الدفينة للحمامات الرئيسية',
    quantity: 4,
    estimatedAmount: 48000,
    requiredDate: '2026-08-18',
    supplierId: 'sup-3',
    supplierName: 'الشركة الوطنية لأعمال السباكة',
    notes: 'توريد الدفعة الأولى من التأسيسات الصحية.',
    status: 'Pending Approval',
    statusAr: 'قيد مراجعة الاعتماد (Pending)'
  },
  {
    id: 'pr-3',
    code: 'PR-2026-003',
    projectId: 'prj-2',
    projectName: 'مقر شركة النيل للتطوير - العاصمة الإدارية',
    requestedById: 'emp-7',
    requestedByName: 'م. زياد فهمي',
    category: 'بلاطات رخام Calacatta',
    description: 'تأمين 250 متر رخام إيطالي كاليكاتا للبهو الرئيسي للمقر',
    quantity: 250,
    estimatedAmount: 180000,
    requiredDate: '2026-08-20',
    supplierId: 'sup-2',
    supplierName: 'مجموعة كليوباترا للرخام',
    status: 'Approved',
    statusAr: 'معتمد (Approved)',
    approvedByName: 'المهندس سفيان الشريف',
    approvalDate: '2026-08-10'
  }
];

export const INITIAL_PURCHASES: Purchase[] = [
  {
    id: 'po-1',
    code: 'PO-2026-001',
    requestId: 'pr-1',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    supplierId: 'sup-1',
    supplierName: 'شركة الأهرام للتوريدات الكهربائية',
    items: [
      { name: 'لفة كابلات السويدي 6 مم أحمر/أسود', qty: 10, unitPrice: 2500, total: 25000 },
      { name: 'لوحة توزيع فرعية شنايدر 24 خط', qty: 2, unitPrice: 5000, total: 10000 }
    ],
    totalAmount: 35000,
    purchaseDate: '2026-08-11',
    paymentStatus: 'Paid',
    paymentStatusAr: 'مسدد بالكامل (Paid)',
    invoiceUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    notes: 'تم استلام الفاتورة الضريبية وإثبات السداد نقداً.'
  },
  {
    id: 'po-2',
    code: 'PO-2026-002',
    requestId: 'pr-3',
    projectId: 'prj-2',
    projectName: 'مقر شركة النيل للتطوير - العاصمة الإدارية',
    supplierId: 'sup-2',
    supplierName: 'مجموعة كليوباترا للرخام',
    items: [
      { name: 'بلاطات رخام Calacatta Gold 60x120', qty: 250, unitPrice: 720, total: 180000 }
    ],
    totalAmount: 180000,
    purchaseDate: '2026-08-10',
    paymentStatus: 'Unpaid',
    paymentStatusAr: 'غير مسدد (Unpaid / Committed)',
    notes: 'أمر شراء معتمد ومورد للموقع في انتظار إصدار الدفعة المالية.'
  }
];

export const INITIAL_EXPENSE_REQUESTS: ExpenseRequest[] = [
  {
    id: 'exp-1',
    code: 'EXP-2026-001',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    requestedById: 'emp-1',
    requestedByName: 'م. كريم الشناوي',
    category: 'Transportation',
    categoryAr: 'انتقالات ونثريات موقعية',
    description: 'مصاريف شحن ونقل عينات الرخام والمعدات لموقع التجمع الخامس',
    amount: 2500,
    date: '2026-08-11',
    notes: 'إيصال نقل عاجل.',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    status: 'Paid',
    statusAr: 'مدفوع (Paid)',
    approvedByName: 'المهندس سفيان الشريف',
    approvalDate: '2026-08-11'
  },
  {
    id: 'exp-2',
    code: 'EXP-2026-002',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    requestedById: 'emp-2',
    requestedByName: 'محمد علي النجار',
    category: 'Small Tools',
    categoryAr: 'أدوات ومستلزمات حفر دقيقة',
    description: 'شراء ريش حفر هيلتي وصناديق تجميع خراطيم إضافية',
    amount: 1400,
    date: '2026-08-11',
    status: 'Pending Approval',
    statusAr: 'قيد الاعتماد (Pending)'
  }
];

export const INITIAL_PAYMENT_RECORDS: PaymentRecord[] = [
  {
    id: 'pay-1',
    purchaseId: 'po-1',
    projectId: 'prj-1',
    date: '2026-08-11',
    amount: 35000,
    paymentMethod: 'Cash',
    paymentMethodAr: 'نقداً (Cash)',
    treasurySource: 'Main Cash',
    treasurySourceAr: 'الخزينة الرئيسية',
    notes: 'سداد قيمة أمر شراء كابلات الكهرباء PO-2026-001 بالكامل.'
  },
  {
    id: 'pay-2',
    expenseId: 'exp-1',
    projectId: 'prj-1',
    date: '2026-08-11',
    amount: 2500,
    paymentMethod: 'Cash',
    paymentMethodAr: 'نقداً (Cash)',
    treasurySource: 'Main Cash',
    treasurySourceAr: 'الخزينة الرئيسية',
    notes: 'صرف نثريات ونقل عينات الرخام لموقع التجمع.'
  }
];

// SPRINT 4 INITIAL DATASETS: CLIENT CERTIFICATES, CLIENT PAYMENTS, CONTRACTOR PAYMENTS

export const INITIAL_CLIENT_PAYMENTS: ClientPaymentRecord[] = [
  {
    id: 'cpay-1',
    certificateId: 'cert-1',
    projectId: 'prj-1',
    date: '2026-08-10',
    amount: 150000,
    paymentMethod: 'Bank Transfer',
    paymentMethodAr: 'تحويل بنكي (Bank Transfer)',
    destinationAccount: 'CIB Bank Account',
    destinationAccountAr: 'حساب البنك التجاري الدولي CIB',
    notes: 'دفعة أولى تحت حساب مستخلص أعمال التأسيسات الكهربائية 70%'
  }
];

export const INITIAL_CERTIFICATES: ClientCertificate[] = [
  {
    id: 'cert-1',
    code: 'CERT-2026-001',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    clientId: 'cli-1',
    clientName: 'المهندس أحمد فؤاد الشريف',
    stageId: 'stg-prj-1-2',
    stageName: '2. التأسيس الكهربائي والسباكة',
    description: 'مستخلص جاري #001 عن إنجاز 70% من أعمال تأسيس شبكات الكهرباء والسباكة',
    completionPercent: 70,
    grossAmount: 250000,
    deductions: 0,
    netAmount: 250000,
    paidAmount: 150000,
    remainingAmount: 100000,
    issueDate: '2026-08-08',
    dueDate: '2026-08-25',
    status: 'Partially Paid',
    statusAr: 'مستلم جزئياً (Partially Paid)',
    paymentHistory: [INITIAL_CLIENT_PAYMENTS[0]]
  },
  {
    id: 'cert-2',
    code: 'CERT-2026-002',
    projectId: 'prj-2',
    projectName: 'مقر شركة النيل للتطوير - العاصمة الإدارية',
    clientId: 'cli-2',
    clientName: 'شركة النيل للتطوير العقاري',
    stageId: 'stg-prj-2-1',
    stageName: '1. المخططات المعمارية والديكور',
    description: 'مستخلص ختامي عن اعتماد المخططات المعمارية والتنفيذية 100%',
    completionPercent: 100,
    grossAmount: 450000,
    deductions: 0,
    netAmount: 450000,
    paidAmount: 450000,
    remainingAmount: 0,
    issueDate: '2026-08-01',
    dueDate: '2026-08-10',
    status: 'Paid',
    statusAr: 'مسدد بالكامل (Paid)',
    paymentHistory: []
  }
];

export const INITIAL_CONTRACTOR_PAYMENT_RECORDS: ContractorPaymentRecord[] = [
  {
    id: 'wpay-1',
    contractorPaymentId: 'cp-1',
    projectId: 'prj-1',
    date: '2026-08-11',
    amount: 30000,
    paymentMethod: 'Cash',
    paymentMethodAr: 'نقداً (Cash)',
    treasurySource: 'Main Cash',
    treasurySourceAr: 'الخزينة الرئيسية',
    notes: 'سداد دفعة أولى للصنايعي أحمد الكهربائي عن تمديد المواسير والخراطيم'
  }
];

export const INITIAL_CONTRACTOR_PAYMENTS: ContractorPayment[] = [
  {
    id: 'cp-1',
    code: 'CP-2026-001',
    projectId: 'prj-1',
    projectName: 'فيلّا المهندس أحمد - التجمع الخامس',
    stageId: 'stg-prj-1-2',
    stageName: '2. التأسيس الكهربائي والسباكة',
    workerId: 'emp-2',
    workerName: 'أحمد محمود (صنايعي كهرباء)',
    workerRole: 'صنايعي كهربائي موقع',
    workDescription: 'أعمال تجميع الخراطيم وتأسيس العلب واللوحات الفرعية للدور الأول',
    completionPercent: 70,
    agreedAmount: 80000,
    dueAmount: 56000,
    paidAmount: 30000,
    remainingAmount: 26000,
    date: '2026-08-11',
    status: 'Partially Paid',
    statusAr: 'مرفوع ومسدد جزئياً (Partially Paid)',
    approvedByName: 'المهندس سفيان الشريف',
    approvalDate: '2026-08-11',
    paymentHistory: [INITIAL_CONTRACTOR_PAYMENT_RECORDS[0]]
  }
];



