import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Client,
  Project,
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
  ProjectFinancialSummary,
  Activity
} from '../types';
import {
  INITIAL_CLIENTS,
  INITIAL_PROJECTS,
  INITIAL_STAGES,
  INITIAL_DESIGN_TASKS,
  INITIAL_DESIGN_FILES,
  INITIAL_EMPLOYEES,
  INITIAL_ATTENDANCE,
  INITIAL_SITE_UPDATES,
  INITIAL_WORK_ACTIVITIES,
  INITIAL_SITE_PHOTOS,
  INITIAL_PROJECT_ISSUES,
  INITIAL_SUPPLIERS,
  INITIAL_PURCHASE_REQUESTS,
  INITIAL_PURCHASES,
  INITIAL_EXPENSE_REQUESTS,
  INITIAL_PAYMENT_RECORDS,
  INITIAL_CERTIFICATES,
  INITIAL_CLIENT_PAYMENTS,
  INITIAL_CONTRACTOR_PAYMENTS,
  INITIAL_CONTRACTOR_PAYMENT_RECORDS,
  MOCK_ENGINEERS,
  MOCK_DESIGNERS,
  MOCK_ACTIVITIES
} from '../data/mockData';

interface AppContextType {
  clients: Client[];
  projects: Project[];
  stages: ProjectStage[];
  designTasks: DesignTask[];
  designFiles: DesignFile[];
  engineers: ProjectTeamMember[];
  designers: ProjectTeamMember[];
  activities: Activity[];

  // SPRINT 2 STATE
  employees: Employee[];
  attendance: AttendanceRecord[];
  siteUpdates: SiteUpdate[];
  workActivities: WorkActivity[];
  sitePhotos: SitePhoto[];
  projectIssues: ProjectIssue[];

  // SPRINT 3 STATE: PROCUREMENT, EXPENSES & BUDGET CONTROL
  suppliers: Supplier[];
  purchaseRequests: PurchaseRequest[];
  purchases: Purchase[];
  expenseRequests: ExpenseRequest[];
  paymentRecords: PaymentRecord[];

  // SPRINT 4 STATE: CERTIFICATES, COLLECTIONS & CONTRACTOR PAYMENTS
  certificates: ClientCertificate[];
  contractorPayments: ContractorPayment[];

  // Client CRUD
  addClient: (clientData: Omit<Client, 'id' | 'activeProjectsCount' | 'totalValue' | 'avatar'>) => Client;
  updateClient: (client: Client) => void;
  deleteClient: (id: string) => void;

  // Project CRUD & Operations
  addProject: (projectData: Omit<Project, 'id' | 'code' | 'progress' | 'assignedTeam'>) => Project;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  archiveProject: (id: string) => void;
  assignTeamMember: (projectId: string, member: ProjectTeamMember) => void;
  removeTeamMember: (projectId: string, memberId: string) => void;

  // Project Stages
  addStage: (stageData: Omit<ProjectStage, 'id'>) => ProjectStage;
  updateStage: (stage: ProjectStage) => void;
  deleteStage: (id: string) => void;

  // Design Tasks
  addDesignTask: (taskData: Omit<DesignTask, 'id' | 'progress' | 'assignedDesignerName' | 'assignedDesignerAvatar'>) => DesignTask;
  updateDesignTask: (task: DesignTask) => void;
  deleteDesignTask: (id: string) => void;

  // Design Files & Versioning
  addDesignFile: (fileData: Omit<DesignFile, 'id' | 'uploadDate'>) => DesignFile;
  updateDesignFile: (file: DesignFile) => void;
  deleteDesignFile: (id: string) => void;
  setCurrentVersion: (fileId: string) => void;
  setApprovedVersion: (fileId: string, approved: boolean) => void;

  // SPRINT 2 WORKFORCE & EMPLOYEES
  addEmployee: (employeeData: Omit<Employee, 'id' | 'status' | 'statusAr' | 'avatar'>) => Employee;
  updateEmployee: (employee: Employee) => void;
  deleteEmployee: (id: string) => void;
  assignWorkerToProject: (workerId: string, projectId: string) => void;
  unassignWorkerFromProject: (workerId: string) => void;

  // SPRINT 2 ATTENDANCE (SITE CHECK-IN / CHECK-OUT)
  checkInWorker: (workerId: string, projectId: string, locationName?: string, coordinates?: string) => AttendanceRecord;
  checkOutWorker: (attendanceId: string) => void;

  // SPRINT 2 DAILY SITE UPDATES & WORK ACTIVITIES
  addSiteUpdate: (updateData: Omit<SiteUpdate, 'id' | 'date'>) => SiteUpdate;
  updateSiteUpdate: (siteUpdate: SiteUpdate) => void;
  deleteSiteUpdate: (id: string) => void;
  addWorkActivity: (activityData: Omit<WorkActivity, 'id'>) => WorkActivity;
  updateWorkActivity: (activity: WorkActivity) => void;

  // SPRINT 2 SITE PHOTOS
  addSitePhoto: (photoData: Omit<SitePhoto, 'id' | 'uploadDate'>) => SitePhoto;
  deleteSitePhoto: (id: string) => void;

  // SPRINT 2 PROJECT ISSUES
  addProjectIssue: (issueData: Omit<ProjectIssue, 'id' | 'createdDate'>) => ProjectIssue;
  updateProjectIssue: (issue: ProjectIssue) => void;
  deleteProjectIssue: (id: string) => void;
  resolveProjectIssue: (id: string) => void;

  // SPRINT 3 SUPPLIERS
  addSupplier: (supplierData: Omit<Supplier, 'id'>) => Supplier;
  updateSupplier: (supplier: Supplier) => void;
  deleteSupplier: (id: string) => void;

  // SPRINT 3 PURCHASE REQUESTS
  addPurchaseRequest: (requestData: Omit<PurchaseRequest, 'id' | 'code' | 'status' | 'statusAr'>) => PurchaseRequest;
  updatePurchaseRequest: (request: PurchaseRequest) => void;
  deletePurchaseRequest: (id: string) => void;
  submitPurchaseRequest: (id: string) => void;
  approvePurchaseRequest: (id: string, approvedByName?: string) => void;
  rejectPurchaseRequest: (id: string, reason: string) => void;
  convertToPurchase: (requestId: string, supplierId: string) => Purchase;

  // SPRINT 3 PURCHASES
  addPurchase: (purchaseData: Omit<Purchase, 'id' | 'code' | 'paymentStatus' | 'paymentStatusAr'>) => Purchase;
  updatePurchase: (purchase: Purchase) => void;
  deletePurchase: (id: string) => void;
  attachPurchaseReceipt: (purchaseId: string, receiptUrl: string) => void;

  // SPRINT 3 EXPENSE REQUESTS
  addExpenseRequest: (expenseData: Omit<ExpenseRequest, 'id' | 'code' | 'date' | 'status' | 'statusAr'>) => ExpenseRequest;
  updateExpenseRequest: (expense: ExpenseRequest) => void;
  deleteExpenseRequest: (id: string) => void;
  submitExpenseRequest: (id: string) => void;
  approveExpenseRequest: (id: string, approvedByName?: string) => void;
  rejectExpenseRequest: (id: string, reason: string) => void;

  // SPRINT 3 PAYMENTS & FINANCIAL CALCULATIONS
  recordPayment: (paymentData: Omit<PaymentRecord, 'id' | 'date'>) => PaymentRecord;

  // SPRINT 4 CLIENT CERTIFICATES & COLLECTIONS
  addCertificate: (certData: Omit<ClientCertificate, 'id' | 'code' | 'status' | 'statusAr' | 'paidAmount' | 'remainingAmount' | 'netAmount' | 'paymentHistory'>) => ClientCertificate;
  updateCertificate: (cert: ClientCertificate) => void;
  deleteCertificate: (id: string) => void;
  submitCertificate: (id: string) => void;
  approveCertificate: (id: string) => void;
  recordClientPayment: (paymentData: Omit<ClientPaymentRecord, 'id' | 'date'>) => ClientPaymentRecord;

  // SPRINT 4 CONTRACTOR PAYMENTS
  addContractorPayment: (cpData: Omit<ContractorPayment, 'id' | 'code' | 'status' | 'statusAr' | 'paidAmount' | 'remainingAmount' | 'date' | 'paymentHistory'>) => ContractorPayment;
  updateContractorPayment: (cp: ContractorPayment) => void;
  deleteContractorPayment: (id: string) => void;
  submitContractorPayment: (id: string) => void;
  approveContractorPayment: (id: string, approvedByName?: string) => void;
  rejectContractorPayment: (id: string, reason: string) => void;
  recordContractorPayment: (paymentData: Omit<ContractorPaymentRecord, 'id' | 'date'>) => ContractorPaymentRecord;

  getProjectFinancials: (projectId: string) => ProjectFinancialSummary;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('luxnest_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('luxnest_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [stages, setStages] = useState<ProjectStage[]>(() => {
    const saved = localStorage.getItem('luxnest_stages');
    return saved ? JSON.parse(saved) : INITIAL_STAGES;
  });

  const [designTasks, setDesignTasks] = useState<DesignTask[]>(() => {
    const saved = localStorage.getItem('luxnest_design_tasks');
    return saved ? JSON.parse(saved) : INITIAL_DESIGN_TASKS;
  });

  const [designFiles, setDesignFiles] = useState<DesignFile[]>(() => {
    const saved = localStorage.getItem('luxnest_design_files');
    return saved ? JSON.parse(saved) : INITIAL_DESIGN_FILES;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('luxnest_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('luxnest_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [siteUpdates, setSiteUpdates] = useState<SiteUpdate[]>(() => {
    const saved = localStorage.getItem('luxnest_site_updates');
    return saved ? JSON.parse(saved) : INITIAL_SITE_UPDATES;
  });

  const [workActivities, setWorkActivities] = useState<WorkActivity[]>(() => {
    const saved = localStorage.getItem('luxnest_work_activities');
    return saved ? JSON.parse(saved) : INITIAL_WORK_ACTIVITIES;
  });

  const [sitePhotos, setSitePhotos] = useState<SitePhoto[]>(() => {
    const saved = localStorage.getItem('luxnest_site_photos');
    return saved ? JSON.parse(saved) : INITIAL_SITE_PHOTOS;
  });

  const [projectIssues, setProjectIssues] = useState<ProjectIssue[]>(() => {
    const saved = localStorage.getItem('luxnest_project_issues');
    return saved ? JSON.parse(saved) : INITIAL_PROJECT_ISSUES;
  });

  // SPRINT 3 STATE
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const saved = localStorage.getItem('luxnest_suppliers');
    return saved ? JSON.parse(saved) : INITIAL_SUPPLIERS;
  });

  const [purchaseRequests, setPurchaseRequests] = useState<PurchaseRequest[]>(() => {
    const saved = localStorage.getItem('luxnest_purchase_requests');
    return saved ? JSON.parse(saved) : INITIAL_PURCHASE_REQUESTS;
  });

  const [purchases, setPurchases] = useState<Purchase[]>(() => {
    const saved = localStorage.getItem('luxnest_purchases');
    return saved ? JSON.parse(saved) : INITIAL_PURCHASES;
  });

  const [expenseRequests, setExpenseRequests] = useState<ExpenseRequest[]>(() => {
    const saved = localStorage.getItem('luxnest_expense_requests');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSE_REQUESTS;
  });

  const [paymentRecords, setPaymentRecords] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem('luxnest_payment_records');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENT_RECORDS;
  });

  // SPRINT 4 STATE
  const [certificates, setCertificates] = useState<ClientCertificate[]>(() => {
    const saved = localStorage.getItem('luxnest_certificates');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });

  const [contractorPayments, setContractorPayments] = useState<ContractorPayment[]>(() => {
    const saved = localStorage.getItem('luxnest_contractor_payments');
    return saved ? JSON.parse(saved) : INITIAL_CONTRACTOR_PAYMENTS;
  });

  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('luxnest_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('luxnest_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('luxnest_stages', JSON.stringify(stages));
  }, [stages]);

  useEffect(() => {
    localStorage.setItem('luxnest_design_tasks', JSON.stringify(designTasks));
  }, [designTasks]);

  useEffect(() => {
    localStorage.setItem('luxnest_design_files', JSON.stringify(designFiles));
  }, [designFiles]);

  useEffect(() => {
    localStorage.setItem('luxnest_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('luxnest_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('luxnest_site_updates', JSON.stringify(siteUpdates));
  }, [siteUpdates]);

  useEffect(() => {
    localStorage.setItem('luxnest_work_activities', JSON.stringify(workActivities));
  }, [workActivities]);

  useEffect(() => {
    localStorage.setItem('luxnest_site_photos', JSON.stringify(sitePhotos));
  }, [sitePhotos]);

  useEffect(() => {
    localStorage.setItem('luxnest_project_issues', JSON.stringify(projectIssues));
  }, [projectIssues]);

  useEffect(() => {
    localStorage.setItem('luxnest_suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('luxnest_purchase_requests', JSON.stringify(purchaseRequests));
  }, [purchaseRequests]);

  useEffect(() => {
    localStorage.setItem('luxnest_purchases', JSON.stringify(purchases));
  }, [purchases]);

  useEffect(() => {
    localStorage.setItem('luxnest_expense_requests', JSON.stringify(expenseRequests));
  }, [expenseRequests]);

  useEffect(() => {
    localStorage.setItem('luxnest_payment_records', JSON.stringify(paymentRecords));
  }, [paymentRecords]);

  useEffect(() => {
    localStorage.setItem('luxnest_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('luxnest_contractor_payments', JSON.stringify(contractorPayments));
  }, [contractorPayments]);

  // Recalculate Project Progress based on stages
  const recalculateProjectProgress = (projectId: string, currentStages: ProjectStage[]) => {
    const projStages = currentStages.filter(s => s.projectId === projectId);
    let newProgress = 0;
    if (projStages.length > 0) {
      const sum = projStages.reduce((acc, s) => acc + (s.progress || 0), 0);
      newProgress = Math.round(sum / projStages.length);
    }

    setProjects(prevProjects =>
      prevProjects.map(p => {
        if (p.id === projectId) {
          let newStatus = p.status;
          let newStatusAr = p.statusAr;
          if (newProgress === 100 && p.status !== 'Completed') {
            newStatus = 'Completed';
            newStatusAr = 'مكتمل ومسلم';
          }
          return { ...p, progress: newProgress, status: newStatus, statusAr: newStatusAr };
        }
        return p;
      })
    );
  };

  // SPRINT 4 FINANCIAL & COLLECTION CALCULATIONS HELPER
  const getProjectFinancials = (projectId: string): ProjectFinancialSummary => {
    const project = projects.find(p => p.id === projectId);
    const contractValue = project ? (project.contractValue || project.initialBudget || 0) : 0;
    const initialBudget = contractValue;

    // Client Collections & Receivables
    const projCertificates = certificates.filter(c => c.projectId === projectId);
    const collectedAmount = projCertificates.reduce((sum, c) => sum + (c.paidAmount || 0), 0);
    const approvedCertsNetTotal = projCertificates
      .filter(c => c.status === 'Approved' || c.status === 'Partially Paid' || c.status === 'Paid')
      .reduce((sum, c) => sum + (c.netAmount || 0), 0);
    const outstandingReceivables = Math.max(0, approvedCertsNetTotal - collectedAmount);

    // Actual Cost = Paid Purchases + Paid Expenses + Paid Contractor Payments
    const paidPurchasesTotal = purchases
      .filter(p => p.projectId === projectId && p.paymentStatus === 'Paid')
      .reduce((sum, p) => sum + (p.totalAmount || 0), 0);

    const paidExpensesTotal = expenseRequests
      .filter(e => e.projectId === projectId && e.status === 'Paid')
      .reduce((sum, e) => sum + (e.amount || 0), 0);

    const paidContractorTotal = contractorPayments
      .filter(cp => cp.projectId === projectId)
      .reduce((sum, cp) => sum + (cp.paidAmount || 0), 0);

    const actualCost = paidPurchasesTotal + paidExpensesTotal + paidContractorTotal;

    // Committed Cost = Approved Unpaid POs + Approved PRs + Approved Unpaid Contractor Dues
    const unpaidPurchasesTotal = purchases
      .filter(p => p.projectId === projectId && p.paymentStatus !== 'Paid')
      .reduce((sum, p) => sum + (p.totalAmount || 0), 0);

    const approvedRequestsTotal = purchaseRequests
      .filter(r => r.projectId === projectId && r.status === 'Approved')
      .reduce((sum, r) => sum + (r.estimatedAmount || 0), 0);

    const unpaidContractorDuesTotal = contractorPayments
      .filter(cp => cp.projectId === projectId && (cp.status === 'Approved' || cp.status === 'Partially Paid'))
      .reduce((sum, cp) => sum + (cp.remainingAmount || 0), 0);

    const committedCost = unpaidPurchasesTotal + approvedRequestsTotal + unpaidContractorDuesTotal;

    const remainingBudget = Math.max(0, initialBudget - (actualCost + committedCost));
    const budgetUsedPercent = initialBudget > 0 ? Math.min(100, Math.round(((actualCost + committedCost) / initialBudget) * 100)) : 0;

    return {
      projectId,
      projectName: project ? project.name : '',
      contractValue,
      collectedAmount,
      outstandingReceivables,
      initialBudget,
      actualCost,
      committedCost,
      remainingBudget,
      budgetUsedPercent
    };
  };

  // CLIENT ACTIONS
  const addClient = (clientData: Omit<Client, 'id' | 'activeProjectsCount' | 'totalValue' | 'avatar'>): Client => {
    const newClient: Client = {
      ...clientData,
      id: `cli-${Date.now()}`,
      activeProjectsCount: 0,
      totalValue: 0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    };
    setClients(prev => [newClient, ...prev]);
    return newClient;
  };

  const updateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
    setProjects(prev => prev.map(p => p.clientId === updatedClient.id ? { ...p, clientName: updatedClient.name, clientNameEn: updatedClient.nameEn } : p));
  };

  const deleteClient = (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  // PROJECT ACTIONS
  const addProject = (projectData: Omit<Project, 'id' | 'code' | 'progress' | 'assignedTeam'>): Project => {
    const codeNumber = projects.length + 1;
    const code = `PRJ-2026-00${codeNumber}`;
    const newProject: Project = {
      ...projectData,
      id: `prj-${Date.now()}`,
      code,
      progress: 0,
      assignedTeam: [MOCK_ENGINEERS[0], MOCK_DESIGNERS[0]],
      archived: false
    };
    setProjects(prev => [newProject, ...prev]);

    setClients(prev => prev.map(c => {
      if (c.id === projectData.clientId) {
        return {
          ...c,
          activeProjectsCount: c.activeProjectsCount + 1,
          totalValue: c.totalValue + projectData.contractValue
        };
      }
      return c;
    }));

    const defaultStages: ProjectStage[] = [
      { id: `stg-${Date.now()}-1`, projectId: newProject.id, name: '1. التصميم المعماري والمخططات', nameEn: '1. Design & Blueprints', status: 'In Progress', statusAr: 'قيد التنفيذ', progress: 10, startDate: projectData.startDate, expectedEndDate: projectData.expectedCompletion },
      { id: `stg-${Date.now()}-2`, projectId: newProject.id, name: '2. التأسيس الكهربائي والسباكة', nameEn: '2. Electrical & Plumbing', status: 'Not Started', statusAr: 'لم تبدأ بعد', progress: 0, startDate: projectData.startDate, expectedEndDate: projectData.expectedCompletion },
      { id: `stg-${Date.now()}-3`, projectId: newProject.id, name: '3. التشطيبات الداخلية والتسليم', nameEn: '3. Finishing & Handover', status: 'Not Started', statusAr: 'لم تبدأ بعد', progress: 0, startDate: projectData.startDate, expectedEndDate: projectData.expectedCompletion }
    ];
    setStages(prev => [...prev, ...defaultStages]);

    return newProject;
  };

  const updateProject = (updatedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    setStages(prev => prev.filter(s => s.projectId !== id));
    setDesignTasks(prev => prev.filter(t => t.projectId !== id));
    setDesignFiles(prev => prev.filter(f => f.projectId !== id));
  };

  const archiveProject = (id: string) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, archived: true, status: 'Completed', statusAr: 'مؤرشف' } : p));
  };

  const assignTeamMember = (projectId: string, member: ProjectTeamMember) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        const exists = p.assignedTeam.some(m => m.id === member.id);
        if (exists) return p;
        return { ...p, assignedTeam: [...p.assignedTeam, { ...member, assignmentStatus: 'Assigned' }] };
      }
      return p;
    }));
  };

  const removeTeamMember = (projectId: string, memberId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, assignedTeam: p.assignedTeam.filter(m => m.id !== memberId) };
      }
      return p;
    }));
  };

  // STAGE ACTIONS
  const addStage = (stageData: Omit<ProjectStage, 'id'>): ProjectStage => {
    const newStage: ProjectStage = {
      ...stageData,
      id: `stg-${Date.now()}`
    };
    const updatedStages = [...stages, newStage];
    setStages(updatedStages);
    recalculateProjectProgress(stageData.projectId, updatedStages);
    return newStage;
  };

  const updateStage = (updatedStage: ProjectStage) => {
    const updatedStages = stages.map(s => s.id === updatedStage.id ? updatedStage : s);
    setStages(updatedStages);
    recalculateProjectProgress(updatedStage.projectId, updatedStages);
  };

  const deleteStage = (id: string) => {
    const targetStage = stages.find(s => s.id === id);
    const updatedStages = stages.filter(s => s.id !== id);
    setStages(updatedStages);
    if (targetStage) {
      recalculateProjectProgress(targetStage.projectId, updatedStages);
    }
  };

  // DESIGN TASK ACTIONS
  const addDesignTask = (taskData: Omit<DesignTask, 'id' | 'progress' | 'assignedDesignerName' | 'assignedDesignerAvatar'>): DesignTask => {
    const designer = MOCK_DESIGNERS.find(d => d.id === taskData.assignedDesignerId) || MOCK_DESIGNERS[0];
    const project = projects.find(p => p.id === taskData.projectId);

    const newTask: DesignTask = {
      ...taskData,
      id: `tsk-${Date.now()}`,
      projectName: project ? project.name : '',
      progress: 0,
      assignedDesignerName: designer.name,
      assignedDesignerAvatar: designer.avatar
    };

    setDesignTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateDesignTask = (updatedTask: DesignTask) => {
    setDesignTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const deleteDesignTask = (id: string) => {
    setDesignTasks(prev => prev.filter(t => t.id !== id));
    setDesignFiles(prev => prev.filter(f => f.taskId !== id));
  };

  // DESIGN FILE & VERSION ACTIONS
  const addDesignFile = (fileData: Omit<DesignFile, 'id' | 'uploadDate'>): DesignFile => {
    const newFile: DesignFile = {
      ...fileData,
      id: `fil-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0]
    };

    let updatedFiles = [...designFiles];
    if (fileData.isCurrent) {
      updatedFiles = updatedFiles.map(f => f.taskId === fileData.taskId ? { ...f, isCurrent: false } : f);
    }

    setDesignFiles([newFile, ...updatedFiles]);
    return newFile;
  };

  const updateDesignFile = (updatedFile: DesignFile) => {
    setDesignFiles(prev => prev.map(f => f.id === updatedFile.id ? updatedFile : f));
  };

  const deleteDesignFile = (id: string) => {
    setDesignFiles(prev => prev.filter(f => f.id !== id));
  };

  const setCurrentVersion = (fileId: string) => {
    const target = designFiles.find(f => f.id === fileId);
    if (!target) return;
    setDesignFiles(prev =>
      prev.map(f => {
        if (f.taskId === target.taskId) {
          return { ...f, isCurrent: f.id === fileId };
        }
        return f;
      })
    );
  };

  const setApprovedVersion = (fileId: string, approved: boolean) => {
    const target = designFiles.find(f => f.id === fileId);
    if (!target) return;

    setDesignFiles(prev =>
      prev.map(f => {
        if (f.id === fileId) {
          return { ...f, isApproved: approved, isCurrent: approved ? true : f.isCurrent };
        }
        if (approved && f.taskId === target.taskId && f.id !== fileId) {
          return { ...f, isCurrent: false };
        }
        return f;
      })
    );

    if (approved) {
      const project = projects.find(p => p.id === target.projectId);
      const newActivity: Activity = {
        id: `act-${Date.now()}`,
        user: 'المهندس أحمد فؤاد الشريف',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
        action: `قام باعتتماد النسخة المعمارية ${target.version} (${target.name})`,
        actionEn: `Approved architectural version ${target.version} (${target.name})`,
        target: project ? project.name : '',
        timestamp: 'الآن'
      };
      setActivities(prev => [newActivity, ...prev]);
    }
  };

  // SPRINT 2 WORKFORCE ACTIONS
  const addEmployee = (employeeData: Omit<Employee, 'id' | 'status' | 'statusAr' | 'avatar'>): Employee => {
    const newEmployee: Employee = {
      ...employeeData,
      id: `emp-${Date.now()}`,
      status: 'Available',
      statusAr: 'متاح للعمل',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
    };
    setEmployees(prev => [newEmployee, ...prev]);
    return newEmployee;
  };

  const updateEmployee = (updatedEmployee: Employee) => {
    setEmployees(prev => prev.map(e => e.id === updatedEmployee.id ? updatedEmployee : e));
  };

  const deleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };

  const assignWorkerToProject = (workerId: string, projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    setEmployees(prev => prev.map(emp => {
      if (emp.id === workerId) {
        return {
          ...emp,
          status: 'Assigned',
          statusAr: 'مسند للمشروع',
          currentProjectId: project.id,
          currentProjectName: project.name
        };
      }
      return emp;
    }));
  };

  const unassignWorkerFromProject = (workerId: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === workerId) {
        return {
          ...emp,
          status: 'Available',
          statusAr: 'متاح للعمل',
          currentProjectId: null,
          currentProjectName: null
        };
      }
      return emp;
    }));
  };

  // SPRINT 2 ATTENDANCE ACTIONS
  const checkInWorker = (workerId: string, projectId: string, locationName?: string, coordinates?: string): AttendanceRecord => {
    const worker = employees.find(e => e.id === workerId);
    const project = projects.find(p => p.id === projectId);

    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toISOString().split('T')[0];

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId: workerId,
      employeeName: worker ? worker.name : 'عامل موقع',
      employeeRole: worker ? worker.roleAr : 'عامل',
      employeeAvatar: worker ? worker.avatar : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      projectId: projectId,
      projectName: project ? project.name : '',
      date: dateStr,
      checkInTime: timeStr,
      location: locationName || (project ? project.location : 'موقع المشروع'),
      gpsStatus: 'Verified',
      coordinates: coordinates || '30.0274° N, 31.4913° E',
      status: 'Present',
      statusAr: 'حاضر بالموقع',
      type: 'Site'
    };

    setAttendance(prev => [newRecord, ...prev]);

    setEmployees(prev => prev.map(e => e.id === workerId ? { ...e, status: 'Checked In', statusAr: 'حاضر بالموقع', currentProjectId: projectId, currentProjectName: project ? project.name : '' } : e));

    return newRecord;
  };

  const checkOutWorker = (attendanceId: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    let workerIdToFree: string | null = null;

    setAttendance(prev => prev.map(att => {
      if (att.id === attendanceId) {
        workerIdToFree = att.employeeId;
        return {
          ...att,
          checkOutTime: timeStr,
          status: 'Checked Out',
          statusAr: 'انصرف من الموقع'
        };
      }
      return att;
    }));

    if (workerIdToFree) {
      setEmployees(prev => prev.map(e => e.id === workerIdToFree ? { ...e, status: 'Assigned', statusAr: 'مسند للمشروع' } : e));
    }
  };

  // SPRINT 2 SITE UPDATES & WORK ACTIVITIES
  const addSiteUpdate = (updateData: Omit<SiteUpdate, 'id' | 'date'>): SiteUpdate => {
    const dateStr = new Date().toISOString().split('T')[0];
    const newUpdate: SiteUpdate = {
      ...updateData,
      id: `upd-${Date.now()}`,
      date: dateStr
    };
    setSiteUpdates(prev => [newUpdate, ...prev]);
    return newUpdate;
  };

  const updateSiteUpdate = (updated: SiteUpdate) => {
    setSiteUpdates(prev => prev.map(u => u.id === updated.id ? updated : u));
  };

  const deleteSiteUpdate = (id: string) => {
    setSiteUpdates(prev => prev.filter(u => u.id !== id));
    setWorkActivities(prev => prev.filter(a => a.siteUpdateId !== id));
  };

  const addWorkActivity = (activityData: Omit<WorkActivity, 'id'>): WorkActivity => {
    const newActivity: WorkActivity = {
      ...activityData,
      id: `act-w${Date.now()}`
    };
    setWorkActivities(prev => [...prev, newActivity]);
    return newActivity;
  };

  const updateWorkActivity = (updated: WorkActivity) => {
    setWorkActivities(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  // SPRINT 2 SITE PHOTOS
  const addSitePhoto = (photoData: Omit<SitePhoto, 'id' | 'uploadDate'>): SitePhoto => {
    const dateStr = new Date().toISOString().split('T')[0];
    const newPhoto: SitePhoto = {
      ...photoData,
      id: `pho-${Date.now()}`,
      uploadDate: dateStr
    };
    setSitePhotos(prev => [newPhoto, ...prev]);
    return newPhoto;
  };

  const deleteSitePhoto = (id: string) => {
    setSitePhotos(prev => prev.filter(p => p.id !== id));
  };

  // SPRINT 2 PROJECT ISSUES
  const addProjectIssue = (issueData: Omit<ProjectIssue, 'id' | 'createdDate'>): ProjectIssue => {
    const dateStr = new Date().toISOString().split('T')[0];
    const newIssue: ProjectIssue = {
      ...issueData,
      id: `iss-${Date.now()}`,
      createdDate: dateStr
    };
    setProjectIssues(prev => [newIssue, ...prev]);
    return newIssue;
  };

  const updateProjectIssue = (updated: ProjectIssue) => {
    setProjectIssues(prev => prev.map(i => i.id === updated.id ? updated : i));
  };

  const deleteProjectIssue = (id: string) => {
    setProjectIssues(prev => prev.filter(i => i.id !== id));
  };

  const resolveProjectIssue = (id: string) => {
    setProjectIssues(prev => prev.map(i => i.id === id ? { ...i, status: 'Resolved', statusAr: 'تم الحل وإغلاق الملاحظة' } : i));
  };

  // SPRINT 3 SUPPLIERS
  const addSupplier = (supplierData: Omit<Supplier, 'id'>): Supplier => {
    const newSupplier: Supplier = {
      ...supplierData,
      id: `sup-${Date.now()}`
    };
    setSuppliers(prev => [newSupplier, ...prev]);
    return newSupplier;
  };

  const updateSupplier = (updated: Supplier) => {
    setSuppliers(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteSupplier = (id: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
  };

  // SPRINT 3 PURCHASE REQUESTS
  const addPurchaseRequest = (requestData: Omit<PurchaseRequest, 'id' | 'code' | 'status' | 'statusAr'>): PurchaseRequest => {
    const num = purchaseRequests.length + 1;
    const project = projects.find(p => p.id === requestData.projectId);
    const supplier = suppliers.find(s => s.id === requestData.supplierId);

    const newRequest: PurchaseRequest = {
      ...requestData,
      id: `pr-${Date.now()}`,
      code: `PR-2026-00${num}`,
      projectName: project ? project.name : '',
      supplierName: supplier ? supplier.name : requestData.supplierName,
      status: 'Pending Approval',
      statusAr: 'قيد مراجعة الاعتماد (Pending)'
    };
    setPurchaseRequests(prev => [newRequest, ...prev]);
    return newRequest;
  };

  const updatePurchaseRequest = (updated: PurchaseRequest) => {
    setPurchaseRequests(prev => prev.map(r => r.id === updated.id ? updated : r));
  };

  const deletePurchaseRequest = (id: string) => {
    setPurchaseRequests(prev => prev.filter(r => r.id !== id));
  };

  const submitPurchaseRequest = (id: string) => {
    setPurchaseRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Pending Approval', statusAr: 'قيد مراجعة الاعتماد (Pending)' } : r));
  };

  const approvePurchaseRequest = (id: string, approvedByName = 'المهندس سفيان الشريف') => {
    const dateStr = new Date().toISOString().split('T')[0];
    setPurchaseRequests(prev => prev.map(r => r.id === id ? {
      ...r,
      status: 'Approved',
      statusAr: 'معتمد (Approved)',
      approvedByName,
      approvalDate: dateStr
    } : r));
  };

  const rejectPurchaseRequest = (id: string, reason: string) => {
    setPurchaseRequests(prev => prev.map(r => r.id === id ? {
      ...r,
      status: 'Rejected',
      statusAr: 'مرفوض (Rejected)',
      rejectionReason: reason
    } : r));
  };

  const convertToPurchase = (requestId: string, supplierId: string): Purchase => {
    const req = purchaseRequests.find(r => r.id === requestId);
    const supplier = suppliers.find(s => s.id === supplierId);
    const project = projects.find(p => p?.id === req?.projectId);

    const num = purchases.length + 1;
    const poCode = `PO-2026-00${num}`;
    const dateStr = new Date().toISOString().split('T')[0];

    const newPurchase: Purchase = {
      id: `po-${Date.now()}`,
      code: poCode,
      requestId: requestId,
      projectId: req ? req.projectId : (project ? project.id : 'prj-1'),
      projectName: req ? req.projectName : (project ? project.name : ''),
      supplierId: supplierId,
      supplierName: supplier ? supplier.name : (req?.supplierName || 'مورد معتمد'),
      items: [
        { name: req ? req.description : 'مستلزمات شراء معتمدة', qty: req ? req.quantity : 1, unitPrice: req ? req.estimatedAmount : 10000, total: req ? req.estimatedAmount : 10000 }
      ],
      totalAmount: req ? req.estimatedAmount : 10000,
      purchaseDate: dateStr,
      paymentStatus: 'Unpaid',
      paymentStatusAr: 'غير مسدد (Unpaid / Committed)',
      notes: `أمر شراء محول بناءً على طلب الشراء المعتمد ${req ? req.code : ''}`
    };

    setPurchases(prev => [newPurchase, ...prev]);

    // Update request status to Purchased
    setPurchaseRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'Purchased', statusAr: 'تم الشراء (Purchased)' } : r));

    return newPurchase;
  };

  // SPRINT 3 PURCHASES
  const addPurchase = (purchaseData: Omit<Purchase, 'id' | 'code' | 'paymentStatus' | 'paymentStatusAr'>): Purchase => {
    const num = purchases.length + 1;
    const project = projects.find(p => p.id === purchaseData.projectId);
    const supplier = suppliers.find(s => s.id === purchaseData.supplierId);

    const newPurchase: Purchase = {
      ...purchaseData,
      id: `po-${Date.now()}`,
      code: `PO-2026-00${num}`,
      projectName: project ? project.name : purchaseData.projectName,
      supplierName: supplier ? supplier.name : purchaseData.supplierName,
      paymentStatus: 'Unpaid',
      paymentStatusAr: 'غير مسدد (Unpaid / Committed)'
    };
    setPurchases(prev => [newPurchase, ...prev]);
    return newPurchase;
  };

  const updatePurchase = (updated: Purchase) => {
    setPurchases(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const deletePurchase = (id: string) => {
    setPurchases(prev => prev.filter(p => p.id !== id));
  };

  const attachPurchaseReceipt = (purchaseId: string, receiptUrl: string) => {
    setPurchases(prev => prev.map(p => p.id === purchaseId ? { ...p, receiptUrl, invoiceUrl: receiptUrl } : p));
  };

  // SPRINT 3 EXPENSE REQUESTS
  const addExpenseRequest = (expenseData: Omit<ExpenseRequest, 'id' | 'code' | 'date' | 'status' | 'statusAr'>): ExpenseRequest => {
    const num = expenseRequests.length + 1;
    const project = projects.find(p => p.id === expenseData.projectId);
    const dateStr = new Date().toISOString().split('T')[0];

    const categoryArMap: Record<string, string> = {
      'Transportation': 'انتقالات ونثريات موقعية',
      'Site Hospitality': 'ضيافة وإعاشة الموقع',
      'Small Tools': 'أدوات ومستلزمات حفر دقيقة',
      'Government Permits': 'تصاريح وتراخيص موقعية',
      'Misc': 'مصاريف أخرى'
    };

    const newExpense: ExpenseRequest = {
      ...expenseData,
      id: `exp-${Date.now()}`,
      code: `EXP-2026-00${num}`,
      date: dateStr,
      projectName: project ? project.name : expenseData.projectName,
      categoryAr: categoryArMap[expenseData.category] || 'نثريات',
      status: 'Pending Approval',
      statusAr: 'قيد الاعتماد (Pending)'
    };

    setExpenseRequests(prev => [newExpense, ...prev]);
    return newExpense;
  };

  const updateExpenseRequest = (updated: ExpenseRequest) => {
    setExpenseRequests(prev => prev.map(e => e.id === updated.id ? updated : e));
  };

  const deleteExpenseRequest = (id: string) => {
    setExpenseRequests(prev => prev.filter(e => e.id !== id));
  };

  const submitExpenseRequest = (id: string) => {
    setExpenseRequests(prev => prev.map(e => e.id === id ? { ...e, status: 'Pending Approval', statusAr: 'قيد الاعتماد (Pending)' } : e));
  };

  const approveExpenseRequest = (id: string, approvedByName = 'المهندس سفيان الشريف') => {
    const dateStr = new Date().toISOString().split('T')[0];
    setExpenseRequests(prev => prev.map(e => e.id === id ? {
      ...e,
      status: 'Approved',
      statusAr: 'معتمد (Approved)',
      approvedByName,
      approvalDate: dateStr
    } : e));
  };

  const rejectExpenseRequest = (id: string, reason: string) => {
    setExpenseRequests(prev => prev.map(e => e.id === id ? {
      ...e,
      status: 'Rejected',
      statusAr: 'مرفوض (Rejected)',
      rejectionReason: reason
    } : e));
  };

  // SPRINT 3 PAYMENTS & FINANCIAL CALCULATIONS
  const recordPayment = (paymentData: Omit<PaymentRecord, 'id' | 'date'>): PaymentRecord => {
    const dateStr = new Date().toISOString().split('T')[0];

    const methodArMap: Record<string, string> = {
      'Cash': 'نقداً (Cash)',
      'Bank Transfer': 'تحويل بنكي (Bank Transfer)',
      'Cheque': 'شيك (Cheque)'
    };

    const treasuryArMap: Record<string, string> = {
      'Main Cash': 'الخزينة الرئيسية',
      'CIB Bank Account': 'حساب البنك التجاري الدولي CIB'
    };

    const newPayment: PaymentRecord = {
      ...paymentData,
      id: `pay-${Date.now()}`,
      date: dateStr,
      paymentMethodAr: methodArMap[paymentData.paymentMethod] || paymentData.paymentMethod,
      treasurySourceAr: treasuryArMap[paymentData.treasurySource] || paymentData.treasurySource
    };

    setPaymentRecords(prev => [newPayment, ...prev]);

    // If payment is for a Purchase, update Purchase paymentStatus to Paid
    if (paymentData.purchaseId) {
      setPurchases(prev => prev.map(p => p.id === paymentData.purchaseId ? { ...p, paymentStatus: 'Paid', paymentStatusAr: 'مسدد بالكامل (Paid)' } : p));
    }

    // If payment is for an ExpenseRequest, update status to Paid
    if (paymentData.expenseId) {
      setExpenseRequests(prev => prev.map(e => e.id === paymentData.expenseId ? { ...e, status: 'Paid', statusAr: 'مدفوع (Paid)' } : e));
    }

    return newPayment;
  };

  // SPRINT 4 CLIENT CERTIFICATES & COLLECTIONS
  const addCertificate = (certData: Omit<ClientCertificate, 'id' | 'code' | 'status' | 'statusAr' | 'paidAmount' | 'remainingAmount' | 'netAmount' | 'paymentHistory'>): ClientCertificate => {
    const num = certificates.length + 1;
    const code = `CERT-2026-00${num}`;
    const project = projects.find(p => p.id === certData.projectId);
    const client = clients.find(c => c.id === certData.clientId);
    const stage = stages.find(s => s.id === certData.stageId);

    const netAmount = Math.max(0, certData.grossAmount - (certData.deductions || 0));

    const newCert: ClientCertificate = {
      ...certData,
      id: `cert-${Date.now()}`,
      code,
      projectName: project ? project.name : certData.projectName,
      clientName: client ? client.name : certData.clientName,
      stageName: stage ? stage.name : certData.stageName,
      netAmount,
      paidAmount: 0,
      remainingAmount: netAmount,
      status: 'Submitted',
      statusAr: 'مرفوع للعميل (Submitted)',
      paymentHistory: []
    };

    setCertificates(prev => [newCert, ...prev]);
    return newCert;
  };

  const updateCertificate = (updated: ClientCertificate) => {
    setCertificates(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const deleteCertificate = (id: string) => {
    setCertificates(prev => prev.filter(c => c.id !== id));
  };

  const submitCertificate = (id: string) => {
    setCertificates(prev => prev.map(c => c.id === id ? { ...c, status: 'Submitted', statusAr: 'مرفوع للعميل (Submitted)' } : c));
  };

  const approveCertificate = (id: string) => {
    setCertificates(prev => prev.map(c => c.id === id ? { ...c, status: 'Approved', statusAr: 'معتمد من العميل (Approved)' } : c));
  };

  const recordClientPayment = (paymentData: Omit<ClientPaymentRecord, 'id' | 'date'>): ClientPaymentRecord => {
    const dateStr = new Date().toISOString().split('T')[0];

    const methodArMap: Record<string, string> = {
      'Cash': 'نقداً (Cash)',
      'Bank Transfer': 'تحويل بنكي (Bank Transfer)',
      'Cheque': 'شيك (Cheque)'
    };

    const destArMap: Record<string, string> = {
      'Main Cash': 'الخزينة الرئيسية',
      'CIB Bank Account': 'حساب البنك التجاري الدولي CIB'
    };

    const newPayment: ClientPaymentRecord = {
      ...paymentData,
      id: `cpay-${Date.now()}`,
      date: dateStr,
      paymentMethodAr: methodArMap[paymentData.paymentMethod] || paymentData.paymentMethod,
      destinationAccountAr: destArMap[paymentData.destinationAccount] || paymentData.destinationAccount
    };

    setCertificates(prev => prev.map(cert => {
      if (cert.id === paymentData.certificateId) {
        const newPaid = cert.paidAmount + paymentData.amount;
        const newRemaining = Math.max(0, cert.netAmount - newPaid);
        let newStatus = cert.status;
        let newStatusAr = cert.statusAr;

        if (newRemaining === 0) {
          newStatus = 'Paid';
          newStatusAr = 'مسدد بالكامل (Paid)';
        } else if (newPaid > 0) {
          newStatus = 'Partially Paid';
          newStatusAr = 'مستلم جزئياً (Partially Paid)';
        }

        return {
          ...cert,
          paidAmount: newPaid,
          remainingAmount: newRemaining,
          status: newStatus,
          statusAr: newStatusAr,
          paymentHistory: [newPayment, ...(cert.paymentHistory || [])]
        };
      }
      return cert;
    }));

    return newPayment;
  };

  // SPRINT 4 CONTRACTOR PAYMENTS
  const addContractorPayment = (cpData: Omit<ContractorPayment, 'id' | 'code' | 'status' | 'statusAr' | 'paidAmount' | 'remainingAmount' | 'date' | 'paymentHistory'>): ContractorPayment => {
    const num = contractorPayments.length + 1;
    const code = `CP-2026-00${num}`;
    const project = projects.find(p => p.id === cpData.projectId);
    const stage = stages.find(s => s.id === cpData.stageId);
    const worker = employees.find(e => e.id === cpData.workerId);
    const dateStr = new Date().toISOString().split('T')[0];

    const dueAmount = Math.round(cpData.agreedAmount * (cpData.completionPercent / 100));

    const newCp: ContractorPayment = {
      ...cpData,
      id: `cp-${Date.now()}`,
      code,
      date: dateStr,
      projectName: project ? project.name : cpData.projectName,
      stageName: stage ? stage.name : cpData.stageName,
      workerName: worker ? worker.name : cpData.workerName,
      workerRole: worker ? worker.roleAr : cpData.workerRole,
      dueAmount,
      paidAmount: 0,
      remainingAmount: dueAmount,
      status: 'Pending Approval',
      statusAr: 'قيد الاعتماد (Pending)',
      paymentHistory: []
    };

    setContractorPayments(prev => [newCp, ...prev]);
    return newCp;
  };

  const updateContractorPayment = (updated: ContractorPayment) => {
    setContractorPayments(prev => prev.map(cp => cp.id === updated.id ? updated : cp));
  };

  const deleteContractorPayment = (id: string) => {
    setContractorPayments(prev => prev.filter(cp => cp.id !== id));
  };

  const submitContractorPayment = (id: string) => {
    setContractorPayments(prev => prev.map(cp => cp.id === id ? { ...cp, status: 'Pending Approval', statusAr: 'قيد الاعتماد (Pending)' } : cp));
  };

  const approveContractorPayment = (id: string, approvedByName = 'المهندس سفيان الشريف') => {
    const dateStr = new Date().toISOString().split('T')[0];
    setContractorPayments(prev => prev.map(cp => cp.id === id ? {
      ...cp,
      status: 'Approved',
      statusAr: 'معتمد (Approved)',
      approvedByName,
      approvalDate: dateStr
    } : cp));
  };

  const rejectContractorPayment = (id: string, reason: string) => {
    setContractorPayments(prev => prev.map(cp => cp.id === id ? {
      ...cp,
      status: 'Rejected',
      statusAr: 'مرفوض (Rejected)',
      rejectionReason: reason
    } : cp));
  };

  const recordContractorPayment = (paymentData: Omit<ContractorPaymentRecord, 'id' | 'date'>): ContractorPaymentRecord => {
    const dateStr = new Date().toISOString().split('T')[0];

    const methodArMap: Record<string, string> = {
      'Cash': 'نقداً (Cash)',
      'Bank Transfer': 'تحويل بنكي (Bank Transfer)',
      'Cheque': 'شيك (Cheque)'
    };

    const treasuryArMap: Record<string, string> = {
      'Main Cash': 'الخزينة الرئيسية',
      'CIB Bank Account': 'حساب البنك التجاري الدولي CIB'
    };

    const newPayment: ContractorPaymentRecord = {
      ...paymentData,
      id: `wpay-${Date.now()}`,
      date: dateStr,
      paymentMethodAr: methodArMap[paymentData.paymentMethod] || paymentData.paymentMethod,
      treasurySourceAr: treasuryArMap[paymentData.treasurySource] || paymentData.treasurySource
    };

    setContractorPayments(prev => prev.map(cp => {
      if (cp.id === paymentData.contractorPaymentId) {
        const newPaid = cp.paidAmount + paymentData.amount;
        const newRemaining = Math.max(0, cp.dueAmount - newPaid);
        let newStatus = cp.status;
        let newStatusAr = cp.statusAr;

        if (newRemaining === 0) {
          newStatus = 'Paid';
          newStatusAr = 'مسدد بالكامل (Paid)';
        } else if (newPaid > 0) {
          newStatus = 'Partially Paid';
          newStatusAr = 'مرفوع ومسدد جزئياً (Partially Paid)';
        }

        return {
          ...cp,
          paidAmount: newPaid,
          remainingAmount: newRemaining,
          status: newStatus,
          statusAr: newStatusAr,
          paymentHistory: [newPayment, ...(cp.paymentHistory || [])]
        };
      }
      return cp;
    }));

    return newPayment;
  };

  return (
    <AppContext.Provider
      value={{
        clients,
        projects,
        stages,
        designTasks,
        designFiles,
        engineers: MOCK_ENGINEERS,
        designers: MOCK_DESIGNERS,
        activities,
        employees,
        attendance,
        siteUpdates,
        workActivities,
        sitePhotos,
        projectIssues,
        suppliers,
        purchaseRequests,
        purchases,
        expenseRequests,
        paymentRecords,
        certificates,
        contractorPayments,
        addClient,
        updateClient,
        deleteClient,
        addProject,
        updateProject,
        deleteProject,
        archiveProject,
        assignTeamMember,
        removeTeamMember,
        addStage,
        updateStage,
        deleteStage,
        addDesignTask,
        updateDesignTask,
        deleteDesignTask,
        addDesignFile,
        updateDesignFile,
        deleteDesignFile,
        setCurrentVersion,
        setApprovedVersion,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        assignWorkerToProject,
        unassignWorkerFromProject,
        checkInWorker,
        checkOutWorker,
        addSiteUpdate,
        updateSiteUpdate,
        deleteSiteUpdate,
        addWorkActivity,
        updateWorkActivity,
        addSitePhoto,
        deleteSitePhoto,
        addProjectIssue,
        updateProjectIssue,
        deleteProjectIssue,
        resolveProjectIssue,
        addSupplier,
        updateSupplier,
        deleteSupplier,
        addPurchaseRequest,
        updatePurchaseRequest,
        deletePurchaseRequest,
        submitPurchaseRequest,
        approvePurchaseRequest,
        rejectPurchaseRequest,
        convertToPurchase,
        addPurchase,
        updatePurchase,
        deletePurchase,
        attachPurchaseReceipt,
        addExpenseRequest,
        updateExpenseRequest,
        deleteExpenseRequest,
        submitExpenseRequest,
        approveExpenseRequest,
        rejectExpenseRequest,
        recordPayment,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        submitCertificate,
        approveCertificate,
        recordClientPayment,
        addContractorPayment,
        updateContractorPayment,
        deleteContractorPayment,
        submitContractorPayment,
        approveContractorPayment,
        rejectContractorPayment,
        recordContractorPayment,
        getProjectFinancials
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
