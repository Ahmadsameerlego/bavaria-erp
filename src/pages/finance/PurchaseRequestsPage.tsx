import React, { useState } from 'react';
import {
  FileText,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  XCircle,
  ShoppingBag,
  Edit2,
  Trash2,
  Building2,
  Clock,
  UserCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { PurchaseRequest, PurchaseRequestStatus, RoutePath } from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { PurchaseRequestModal } from './PurchaseRequestModal';
import { ApprovalModal } from './ApprovalModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface PurchaseRequestsPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const PurchaseRequestsPage: React.FC<PurchaseRequestsPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language, dir } = useLanguage();
  const {
    purchaseRequests,
    projects,
    suppliers,
    deletePurchaseRequest,
    submitPurchaseRequest,
    convertToPurchase
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [requestToEdit, setRequestToEdit] = useState<PurchaseRequest | null>(null);

  const [approvalModalTarget, setApprovalModalTarget] = useState<PurchaseRequest | null>(null);
  const [requestToDelete, setRequestToDelete] = useState<PurchaseRequest | null>(null);

  const filteredRequests = purchaseRequests.filter(r => {
    const matchesQuery =
      r.code.toLowerCase().includes(query.toLowerCase()) ||
      r.description.toLowerCase().includes(query.toLowerCase()) ||
      r.projectName.toLowerCase().includes(query.toLowerCase()) ||
      r.requestedByName.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || r.projectId === selectedProjectId;
    const matchesStatus = selectedStatus === 'ALL' || r.status === selectedStatus;

    return matchesQuery && matchesProject && matchesStatus;
  });

  const handleConvertToPurchase = (req: PurchaseRequest) => {
    const supplierId = req.supplierId || suppliers[0]?.id || 'sup-1';
    const po = convertToPurchase(req.id, supplierId);
    onShowToast(
      language === 'ar' ? `تم تحويل طلب الشراء إلى أمر شراء (${po.code})` : `Converted to PO ${po.code}`,
      language === 'ar' ? 'يمكنك الآن إرفاق الفاتورة وتسجيل السداد' : 'PO created successfully'
    );
    onNavigate('/purchases');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#5A0718] dark:text-[#F3EEE4]" />
            <span>طلبات الشراء والاعتماد (Purchase Requests)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            دورة طلب الميزانيات والمواد الموقعية، والاعتماد الإداري والتحويل لأوامر شراء
          </p>
        </div>

        <button
          onClick={() => {
            setRequestToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all shadow-md cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إنشاء طلب شراء جديد</span>
        </button>
      </div>

      {/* Toolbar Search & Filter */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث برقم الطلب، الوصف، أو اسم المشروع..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#5A0718]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          >
            <option value="ALL">جميع المشاريع</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#5A0718]"
          >
            <option value="ALL">جميع الحالات</option>
            <option value="Pending Approval">Pending Approval (قيد الاعتماد)</option>
            <option value="Approved">Approved (معتمد)</option>
            <option value="Purchased">Purchased (تم الشراء)</option>
            <option value="Rejected">Rejected (مرفوض)</option>
          </select>
        </div>
      </div>

      {/* Purchase Requests Table */}
      {filteredRequests.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على طلبات شراء"
          description="جرّب تعديل البحث أو قم بإنشاء طلب شراء جديد"
          actionLabel="إنشاء طلب شراء"
          onAction={() => {
            setRequestToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] font-semibold">
                  <th className="py-3 px-4">رقم الطلب</th>
                  <th className="py-3 px-4">المشروع والمادة المطلوبة</th>
                  <th className="py-3 px-4">طالب الشراء</th>
                  <th className="py-3 px-4">التكلفة التقديرية</th>
                  <th className="py-3 px-4">الحالة والاعتماد</th>
                  <th className="py-3 px-4">الإجراء والتحويل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#5A0718] dark:text-[#F3EEE4]">
                      {req.code}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[var(--text-main)]">{req.description}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-semibold mt-0.5">
                        {req.projectName} • <span className="font-mono">{req.category}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-[var(--text-main)]">
                      <div>{req.requestedByName}</div>
                      <div className="text-[10px] text-[var(--text-muted)] font-mono">تاريخ الاحتياج: {req.requiredDate}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-sm text-[var(--text-main)]">
                      {req.estimatedAmount.toLocaleString()} ج.م
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        req.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-600' :
                        req.status === 'Purchased' ? 'bg-blue-500/10 text-blue-600' :
                        req.status === 'Rejected' ? 'bg-rose-500/10 text-rose-600' :
                        'bg-amber-500/10 text-amber-600'
                      }`}>
                        {req.statusAr}
                      </span>
                      {req.approvedByName && (
                        <div className="text-[9px] text-[var(--text-muted)] mt-1">بواسطة: {req.approvedByName}</div>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {req.status === 'Pending Approval' && (
                          <button
                            onClick={() => setApprovalModalTarget(req)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
                          >
                            مراجعة والاعتماد
                          </button>
                        )}

                        {req.status === 'Approved' && (
                          <button
                            onClick={() => handleConvertToPurchase(req)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-[#5A0718] hover:bg-[#72091F] cursor-pointer flex items-center gap-1"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>تحويل لأمر شراء</span>
                          </button>
                        )}

                        {req.status === 'Purchased' && (
                          <span className="text-[11px] font-mono text-emerald-600 font-bold">تم التحويل لـ PO</span>
                        )}

                        <button
                          onClick={() => {
                            setRequestToEdit(req);
                            setIsFormModalOpen(true);
                          }}
                          className="p-1 text-[var(--text-muted)] hover:text-[#5A0718]"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setRequestToDelete(req)}
                          className="p-1 text-rose-600 hover:bg-rose-500/10 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modals */}
      <PurchaseRequestModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        requestToEdit={requestToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ApprovalModal
        isOpen={!!approvalModalTarget}
        onClose={() => setApprovalModalTarget(null)}
        purchaseRequest={approvalModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ConfirmDialog
        isOpen={!!requestToDelete}
        onClose={() => setRequestToDelete(null)}
        onConfirm={() => {
          if (requestToDelete) {
            deletePurchaseRequest(requestToDelete.id);
            onShowToast(language === 'ar' ? 'تم حذف طلب الشراء' : 'Request deleted');
            setRequestToDelete(null);
          }
        }}
        title="تأكيد حذف طلب شراء"
        message={`هل أنت تأكد من رغبتك في حذف طلب الشراء "${requestToDelete?.code}"؟`}
        confirmLabel="حذف الطلب"
        variant="danger"
      />
    </div>
  );
};
