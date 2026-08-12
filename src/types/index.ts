export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  nameEn: string;
  email: string;
  role: string;
  roleEn: string;
  avatar: string;
  department: string;
}

export type ClientType = 'VIP Corporate' | 'Private Resident' | 'Commercial Developer';

export interface Client {
  id: string;
  name: string;
  nameEn: string;
  companyName?: string;
  phone: string;
  email: string;
  address?: string;
  type: ClientType;
  typeAr: string;
  notes?: string;
  activeProjectsCount: number;
  totalValue: number;
  avatar: string;
}

export type ProjectStatus = 'Planning' | 'Design' | 'In Progress' | 'On Hold' | 'Completed' | 'Cancelled';

export interface ProjectTeamMember {
  id: string;
  name: string;
  nameEn: string;
  role: string;
  roleAr: string;
  avatar: string;
  assignmentStatus: 'Assigned' | 'Unassigned';
}

export interface ProjectStage {
  id: string;
  projectId: string;
  name: string;
  nameEn: string;
  status: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  statusAr: string;
  progress: number; // 0 - 100
  startDate: string;
  expectedEndDate: string;
}

export interface Project {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  clientId: string;
  clientName: string;
  clientNameEn: string;
  category: 'Interior Design' | 'Architecture' | 'Decoration' | 'Turnkey Construction';
  categoryAr: string;
  projectType?: string;
  location: string;
  contractValue: number;
  initialBudget: number;
  startDate: string;
  expectedCompletion: string;
  status: ProjectStatus;
  statusAr: string;
  progress: number; // 0 - 100
  description: string;
  responsibleEngineerId: string;
  responsibleEngineerName: string;
  assignedTeam: ProjectTeamMember[];
  archived?: boolean;
}

export type DesignTaskStatus = 'To Do' | 'In Progress' | 'Review' | 'Approved' | 'Completed';
export type DesignTaskPriority = 'Low' | 'Medium' | 'High';

export interface DesignTask {
  id: string;
  projectId: string;
  projectName: string;
  name: string;
  nameEn: string;
  assignedDesignerId: string;
  assignedDesignerName: string;
  assignedDesignerAvatar: string;
  dueDate: string;
  priority: DesignTaskPriority;
  priorityAr: string;
  status: DesignTaskStatus;
  statusAr: string;
  progress: number;
  description: string;
}

export interface DesignFile {
  id: string;
  taskId: string;
  projectId: string;
  name: string;
  version: string;
  fileType: '3D Render' | 'CAD Drawing' | 'Specification' | 'Moodboard';
  fileTypeAr: string;
  url: string;
  previewImage?: string;
  uploadDate: string;
  isCurrent: boolean;
  isApproved: boolean;
  notes?: string;
}

// SPRINT 2 TYPES
export type WorkerType = 'Site Engineer' | 'Technician' | 'Worker' | 'Craftsman';
export type WorkerStatus = 'Available' | 'Assigned' | 'Checked In' | 'Off-site';

export interface Employee {
  id: string;
  name: string;
  nameEn: string;
  role: string;
  roleAr: string;
  phone: string;
  email: string;
  workerType: WorkerType;
  workerTypeAr: string;
  trade?: string;
  status: WorkerStatus;
  statusAr: string;
  avatar: string;
  currentProjectId?: string | null;
  currentProjectName?: string | null;
}

export type AttendanceStatus = 'Present' | 'Late' | 'Checked Out' | 'Absent';
export type AttendanceType = 'Site' | 'Office';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeRole: string;
  employeeAvatar: string;
  projectId?: string;
  projectName?: string;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
  location: string;
  gpsStatus: 'Verified' | 'Pending' | 'Outside Radius';
  coordinates?: string;
  status: AttendanceStatus;
  statusAr: string;
  type: AttendanceType;
}

export interface SiteUpdate {
  id: string;
  projectId: string;
  projectName: string;
  date: string;
  engineerId: string;
  engineerName: string;
  engineerAvatar: string;
  summary: string;
  progress: number;
  notes?: string;
  photoIds?: string[];
}

export interface WorkActivity {
  id: string;
  siteUpdateId: string;
  projectId: string;
  trade: string;
  title: string;
  progress: number;
  status: 'In Progress' | 'Completed';
  statusAr: string;
}

export interface SitePhoto {
  id: string;
  projectId: string;
  siteUpdateId?: string;
  url: string;
  caption: string;
  uploadDate: string;
  uploadedByName: string;
}

export type IssuePriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type IssueStatus = 'Open' | 'In Progress' | 'Resolved';

export interface ProjectIssue {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  description: string;
  priority: IssuePriority;
  priorityAr: string;
  status: IssueStatus;
  statusAr: string;
  assignedToId?: string;
  assignedToName: string;
  createdDate: string;
}

// SPRINT 3 TYPES: PROCUREMENT, EXPENSES & BUDGET CONTROL

export type SupplierCategory = 'Electrical' | 'Plumbing' | 'Marble & Tiles' | 'HVAC' | 'Finishing' | 'General Supplies';

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  category: SupplierCategory;
  categoryAr: string;
  notes?: string;
}

export type PurchaseRequestStatus = 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected' | 'Purchased' | 'Cancelled';

export interface PurchaseRequest {
  id: string;
  code: string;
  projectId: string;
  projectName: string;
  requestedById: string;
  requestedByName: string;
  category: string;
  description: string;
  quantity: number;
  estimatedAmount: number;
  requiredDate: string;
  supplierId?: string;
  supplierName?: string;
  notes?: string;
  status: PurchaseRequestStatus;
  statusAr: string;
  approvedByName?: string;
  approvalDate?: string;
  rejectionReason?: string;
}

export type PurchasePaymentStatus = 'Unpaid' | 'Partially Paid' | 'Paid';

export interface PurchaseItem {
  name: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface Purchase {
  id: string;
  code: string;
  requestId?: string;
  projectId: string;
  projectName: string;
  supplierId: string;
  supplierName: string;
  items: PurchaseItem[];
  totalAmount: number;
  purchaseDate: string;
  paymentStatus: PurchasePaymentStatus;
  paymentStatusAr: string;
  invoiceUrl?: string;
  receiptUrl?: string;
  notes?: string;
}

export type ExpenseCategory = 'Transportation' | 'Site Hospitality' | 'Small Tools' | 'Government Permits' | 'Misc';

export type ExpenseRequestStatus = 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected' | 'Paid' | 'Cancelled';

export interface ExpenseRequest {
  id: string;
  code: string;
  projectId: string;
  projectName: string;
  requestedById: string;
  requestedByName: string;
  category: ExpenseCategory;
  categoryAr: string;
  description: string;
  amount: number;
  date: string;
  notes?: string;
  receiptUrl?: string;
  status: ExpenseRequestStatus;
  statusAr: string;
  approvedByName?: string;
  approvalDate?: string;
  rejectionReason?: string;
}

export type PaymentMethod = 'Cash' | 'Bank Transfer' | 'Cheque';
export type TreasurySource = 'Main Cash' | 'CIB Bank Account';

export interface PaymentRecord {
  id: string;
  purchaseId?: string;
  expenseId?: string;
  projectId: string;
  date: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentMethodAr: string;
  treasurySource: TreasurySource;
  treasurySourceAr: string;
  notes?: string;
}

// SPRINT 4 TYPES: PROJECT CERTIFICATES, CLIENT COLLECTIONS & CONTRACTOR PAYMENTS

export interface ClientPaymentRecord {
  id: string;
  certificateId: string;
  projectId: string;
  date: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentMethodAr: string;
  destinationAccount: TreasurySource;
  destinationAccountAr: string;
  notes?: string;
}

export type ClientCertificateStatus = 'Draft' | 'Submitted' | 'Approved' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Cancelled';

export interface ClientCertificate {
  id: string;
  code: string;
  projectId: string;
  projectName: string;
  clientId: string;
  clientName: string;
  stageId?: string;
  stageName?: string;
  description: string;
  completionPercent: number;
  grossAmount: number;
  deductions: number;
  netAmount: number;
  paidAmount: number;
  remainingAmount: number;
  issueDate: string;
  dueDate: string;
  status: ClientCertificateStatus;
  statusAr: string;
  paymentHistory: ClientPaymentRecord[];
}

export interface ContractorPaymentRecord {
  id: string;
  contractorPaymentId: string;
  projectId: string;
  date: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentMethodAr: string;
  treasurySource: TreasurySource;
  treasurySourceAr: string;
  notes?: string;
}

export type ContractorPaymentStatus = 'Draft' | 'Pending Approval' | 'Approved' | 'Partially Paid' | 'Paid' | 'Rejected' | 'Cancelled';

export interface ContractorPayment {
  id: string;
  code: string;
  projectId: string;
  projectName: string;
  stageId?: string;
  stageName?: string;
  workerId: string;
  workerName: string;
  workerRole: string;
  workDescription: string;
  completionPercent: number;
  agreedAmount: number;
  dueAmount: number;
  paidAmount: number;
  remainingAmount: number;
  date: string;
  status: ContractorPaymentStatus;
  statusAr: string;
  approvedByName?: string;
  approvalDate?: string;
  rejectionReason?: string;
  paymentHistory: ContractorPaymentRecord[];
}

export interface ProjectFinancialSummary {
  projectId: string;
  projectName: string;
  contractValue: number;
  collectedAmount: number;
  outstandingReceivables: number;
  initialBudget: number;
  actualCost: number;
  committedCost: number;
  remainingBudget: number;
  budgetUsedPercent: number;
}

export interface Activity {
  id: string;
  user: string;
  avatar: string;
  action: string;
  actionEn: string;
  target: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  titleEn: string;
  message: string;
  messageEn: string;
  timestamp: string;
  read: boolean;
  type: 'project' | 'design' | 'task' | 'finance' | 'attendance' | 'issue';
}

export interface GlobalSearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: 'project' | 'client' | 'task' | 'employee' | 'purchase_request' | 'purchase' | 'supplier' | 'certificate' | 'contractor_payment';
  route: string;
}

export type RoutePath =
  | '/dashboard'
  | '/projects'
  | '/design'
  | '/tasks'
  | '/finance-overview'
  | '/certificates'
  | '/collections'
  | '/contractor-payments'
  | '/purchase-requests'
  | '/purchases'
  | '/expenses'
  | '/suppliers'
  | '/procurement'
  | '/treasury'
  | '/invoices'
  | '/employees'
  | '/attendance'
  | '/clients'
  | '/client-portal'
  | '/reports'
  | '/settings'
  | '/login'
  | '/forgot-password';
