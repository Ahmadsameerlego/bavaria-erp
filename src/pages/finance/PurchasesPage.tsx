import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Plus,
  Filter,
  DollarSign,
  FileCheck,
  Upload,
  Edit2,
  Trash2,
  Building2,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Purchase, RoutePath } from '../../types';
import { PaymentRecordModal } from './PaymentRecordModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

interface PurchasesPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const PurchasesPage: React.FC<PurchasesPageProps> = ({ onNavigate, onShowToast }) => {
  const { t, language } = useLanguage();
  const { purchases, projects, suppliers, deletePurchase, attachPurchaseReceipt } = useApp();

  const [query, setQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState<string>('ALL');

  const [paymentModalTarget, setPaymentModalTarget] = useState<Purchase | null>(null);
  const [viewItemsTarget, setViewItemsTarget] = useState<Purchase | null>(null);
  const [purchaseToDelete, setPurchaseToDelete] = useState<Purchase | null>(null);

  const [attachReceiptTarget, setAttachReceiptTarget] = useState<Purchase | null>(null);
  const [receiptUrlInput, setReceiptUrlInput] = useState('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800');

  const filteredPurchases = purchases.filter(p => {
    const matchesQuery =
      p.code.toLowerCase().includes(query.toLowerCase()) ||
      p.supplierName.toLowerCase().includes(query.toLowerCase()) ||
      p.projectName.toLowerCase().includes(query.toLowerCase());

    const matchesProject = selectedProjectId === 'ALL' || p.projectId === selectedProjectId;
    const matchesStatus = selectedPaymentStatus === 'ALL' || p.paymentStatus === selectedPaymentStatus;

    return matchesQuery && matchesProject && matchesStatus;
  });

  const handleAttachReceiptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!attachReceiptTarget || !receiptUrlInput.trim()) return;

    attachPurchaseReceipt(attachReceiptTarget.id, receiptUrlInput);
    onShowToast(language === 'ar' ? 'تم إرفاق الفاتورة / الإيصال بنجاح!' : 'Invoice receipt attached!');
    setAttachReceiptTarget(null);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>أوامر الشراء والتوريد (Purchase Orders - POs)</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            سجل التوريدات المعتمدة، الفواتير الضريبية المرفقة، وسداد المستحقات المالية للموردين
          </p>
        </div>
      </div>

      {/* Toolbar Search & Filters */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث برقم الأمر PO، اسم المورد، أو المشروع..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع المشاريع</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            value={selectedPaymentStatus}
            onChange={(e) => setSelectedPaymentStatus(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع حالات السداد</option>
            <option value="Unpaid">Unpaid (غير مسدد / ملتزم به)</option>
            <option value="Paid">Paid (مسدد بالكامل)</option>
          </select>
        </div>
      </div>

      {/* Purchases Grid */}
      {filteredPurchases.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على أوامر شراء"
          description="قم بتحويل طلبات الشراء المعتمدة إلى أوامر شراء مسددة"
          actionLabel="عرض طلبات الشراء"
          onAction={() => onNavigate('/purchase-requests')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPurchases.map((po) => (
            <div
              key={po.id}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/40 shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#008B8B] dark:text-[#F3EEE4]">{po.code}</span>
                    <h3 className="text-xs font-bold text-[var(--text-main)] mt-0.5">{po.supplierName}</h3>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    po.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  }`}>
                    {po.paymentStatusAr}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-[var(--text-muted)] mb-3">
                  <div className="flex items-center justify-between">
                    <span>المشروع:</span>
                    <strong className="text-[var(--text-main)]">{po.projectName}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>تاريخ الشراء:</span>
                    <span className="font-mono">{po.purchaseDate}</span>
                  </div>
                </div>

                {/* Amount Gauge */}
                <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text-muted)]">إجمالي أمر الشراء:</span>
                  <span className="font-mono font-bold text-base text-[var(--text-main)]">{po.totalAmount.toLocaleString()} ج.م</span>
                </div>

                {/* Invoice Attachment Status */}
                <div className="mt-3 text-xs">
                  {po.receiptUrl ? (
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1">
                        <FileCheck className="w-3.5 h-3.5" />
                        <span>الفاتورة الضريبية مرفقة ✅</span>
                      </span>
                      <a href={po.receiptUrl} target="_blank" rel="noreferrer" className="underline">معاينة</a>
                    </div>
                  ) : (
                    <button
                      onClick={() => setAttachReceiptTarget(po)}
                      className="w-full py-1.5 rounded-lg border border-dashed border-[var(--border-strong)] text-[11px] font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                      <span>إرفاق الفاتورة / الإيصال</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <button
                  onClick={() => setViewItemsTarget(po)}
                  className="text-xs font-bold text-[#008B8B] dark:text-[#F3EEE4] hover:underline"
                >
                  تفاصيل البنود ({po.items.length})
                </button>

                {po.paymentStatus !== 'Paid' ? (
                  <button
                    onClick={() => setPaymentModalTarget(po)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
                  >
                    تسجيل السداد
                  </button>
                ) : (
                  <span className="text-[11px] font-mono text-emerald-600 font-bold">مسدد بالفاتورة</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payment Record Modal */}
      <PaymentRecordModal
        isOpen={!!paymentModalTarget}
        onClose={() => setPaymentModalTarget(null)}
        purchase={paymentModalTarget}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      {/* Attach Receipt Modal */}
      {attachReceiptTarget && (
        <Modal
          isOpen={!!attachReceiptTarget}
          onClose={() => setAttachReceiptTarget(null)}
          title={`إرفاق الفاتورة / الإيصال لأمر الشراء (${attachReceiptTarget.code})`}
        >
          <form onSubmit={handleAttachReceiptSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">
                رابط صورة الفاتورة / المستند الضريبي (Receipt URL)
              </label>
              <input
                type="text"
                required
                value={receiptUrlInput}
                onChange={(e) => setReceiptUrlInput(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setAttachReceiptTarget(null)}
                className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] rounded-lg"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg"
              >
                حفظ وإرفاق المستند
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* View Items Modal */}
      {viewItemsTarget && (
        <Modal
          isOpen={!!viewItemsTarget}
          onClose={() => setViewItemsTarget(null)}
          title={`بنود ومكونات أمر الشراء ${viewItemsTarget.code}`}
          subtitle={`المورد: ${viewItemsTarget.supplierName}`}
        >
          <div className="space-y-3">
            <div className="bg-[var(--bg-base)] rounded-xl border border-[var(--border-subtle)] overflow-hidden">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 px-3">اسم البند</th>
                    <th className="py-2 px-3">الكمية</th>
                    <th className="py-2 px-3">سعر الوحدة</th>
                    <th className="py-2 px-3">الإجمالي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {viewItemsTarget.items.map((it, i) => (
                    <tr key={i}>
                      <td className="py-2.5 px-3 font-bold text-[var(--text-main)]">{it.name}</td>
                      <td className="py-2.5 px-3 font-mono">{it.qty}</td>
                      <td className="py-2.5 px-3 font-mono">{it.unitPrice.toLocaleString()} ج.م</td>
                      <td className="py-2.5 px-3 font-mono font-bold">{it.total.toLocaleString()} ج.م</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 rounded-xl bg-[#008B8B]/10 text-xs flex items-center justify-between font-bold">
              <span>الإجمالي الكلي لأمر الشراء:</span>
              <span className="font-mono text-sm text-[#008B8B] dark:text-[#F3EEE4]">{viewItemsTarget.totalAmount.toLocaleString()} ج.م</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
