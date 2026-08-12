import React, { useState } from 'react';
import {
  UserCheck,
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Building2,
  Phone,
  Mail,
  Filter,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Client, RoutePath } from '../../types';
import { ClientFormModal } from './ClientFormModal';
import { ClientDetailsModal } from './ClientDetailsModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';

interface ClientsPageProps {
  onNavigate: (route: RoutePath) => void;
  onShowToast: (title: string, message?: string) => void;
  onOpenPortalWithClient?: (clientId: string) => void;
}

export const ClientsPage: React.FC<ClientsPageProps> = ({
  onNavigate,
  onShowToast,
  onOpenPortalWithClient
}) => {
  const { t, language } = useLanguage();
  const { clients, deleteClient, projects } = useApp();

  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [clientToEdit, setClientToEdit] = useState<Client | null>(null);

  const [selectedClientForDetails, setSelectedClientForDetails] = useState<Client | null>(null);

  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);

  const filteredClients = clients.filter(c => {
    const matchesQuery =
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.nameEn.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase()) ||
      c.phone.includes(query) ||
      (c.companyName && c.companyName.toLowerCase().includes(query.toLowerCase()));

    const matchesFilter = filterType === 'ALL' || c.type === filterType;

    return matchesQuery && matchesFilter;
  });

  const handleDeleteConfirm = () => {
    if (clientToDelete) {
      deleteClient(clientToDelete.id);
      onShowToast(
        language === 'ar' ? 'تم حذف ملف العميل' : 'Client profile deleted',
        language === 'ar' ? `تم إزالة ${clientToDelete.name} بنجاح` : `${clientToDelete.nameEn} deleted successfully`
      );
      setClientToDelete(null);
    }
  };

  const openPortalForClient = (client: Client) => {
    if (onOpenPortalWithClient) {
      onOpenPortalWithClient(client.id);
    } else {
      onNavigate('/client-portal' as RoutePath);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Bar & Create Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#008B8B] dark:text-[#F3EEE4] tracking-tight flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#008B8B] dark:text-[#F3EEE4]" />
            <span>قائمة العملاء والشراكات ({clients.length})</span>
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            إدارة سجلات العملاء، الشركات الكبرى، وأصحاب المشاريع المعمارية
          </p>
        </div>

        <button
          onClick={() => {
            setClientToEdit(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('newClient')}</span>
        </button>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="ابحث باسم العميل، الهاتف، أو البريد..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-main)] focus:outline-none focus:border-[#008B8B]"
          />
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Filter Type */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 text-xs bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg focus:outline-none focus:border-[#008B8B]"
          >
            <option value="ALL">جميع التصنيفات</option>
            <option value="VIP Corporate">شركات كبرى VIP</option>
            <option value="Private Resident">عميل سكني خاص</option>
            <option value="Commercial Developer">تطوير تجاري</option>
          </select>
        </div>
      </div>

      {/* Clients Cards Grid */}
      {filteredClients.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على عملاء"
          description="جرّب تعديل البحث أو قم بتسجيل عميل جديد في المنظومة"
          actionLabel={t('newClient')}
          onAction={() => {
            setClientToEdit(null);
            setIsFormModalOpen(true);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => {
            const clientProjectsCount = projects.filter(p => p.clientId === client.id).length;

            return (
              <div
                key={client.id}
                className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/30 shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Client Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={client.avatar}
                        alt={client.name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#008B8B]/30 shrink-0"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-[var(--text-main)] hover:text-[#008B8B] transition-colors cursor-pointer" onClick={() => setSelectedClientForDetails(client)}>
                          {language === 'ar' ? client.name : client.nameEn}
                        </h3>
                        <span className="inline-block text-[10px] font-semibold text-[#008B8B] dark:text-[#F3EEE4] bg-[#008B8B]/10 px-2 py-0.5 rounded mt-0.5">
                          {language === 'ar' ? client.typeAr : client.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-1.5 text-xs text-[var(--text-muted)] my-4">
                    {client.companyName && (
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                        <span className="font-medium text-[var(--text-main)]">{client.companyName}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                      <span className="font-mono">{client.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                      <span className="font-mono truncate">{client.email}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Metrics & Actions */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <div className="text-[11px] text-[var(--text-muted)]">
                    المشاريع: <strong className="font-mono text-[var(--text-main)]">{clientProjectsCount}</strong>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openPortalForClient(client)}
                      className="p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                      title="View as Client (Client Portal)"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSelectedClientForDetails(client)}
                      className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] transition-colors"
                      title="تفاصيل العميل"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setClientToEdit(client);
                        setIsFormModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[#008B8B] hover:bg-[var(--bg-surface-hover)] transition-colors"
                      title="تعديل"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setClientToDelete(client)}
                      className="p-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      <ClientFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        clientToEdit={clientToEdit}
        onSuccess={(msg) => onShowToast(t('successCreated'), msg)}
      />

      <ClientDetailsModal
        isOpen={!!selectedClientForDetails}
        onClose={() => setSelectedClientForDetails(null)}
        client={selectedClientForDetails}
        onNavigate={onNavigate}
        onOpenPortal={openPortalForClient}
      />

      <ConfirmDialog
        isOpen={!!clientToDelete}
        onClose={() => setClientToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="تأكيد حذف العميل"
        message={`هل أنت تأكد من رغبتك في حذف سجل العميل "${clientToDelete?.name}"؟ سيؤدي هذا للتأثير على ملف المشاريع المرتبطة.`}
        confirmLabel="حذف السجل"
        variant="danger"
      />
    </div>
  );
};
