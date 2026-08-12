import React from 'react';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { Client, RoutePath } from '../../types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Phone, Mail, MapPin, Building2, ExternalLink, ArrowRight, ArrowLeft, Eye } from 'lucide-react';

interface ClientDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: Client | null;
  onNavigate: (route: RoutePath) => void;
  onOpenPortal: (client: Client) => void;
}

export const ClientDetailsModal: React.FC<ClientDetailsModalProps> = ({
  isOpen,
  onClose,
  client,
  onNavigate,
  onOpenPortal
}) => {
  const { t, language, dir } = useLanguage();
  const { projects } = useApp();

  if (!client) return null;

  const clientProjects = projects.filter(p => p.clientId === client.id);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={language === 'ar' ? client.name : client.nameEn}
      subtitle={language === 'ar' ? client.typeAr : client.type}
      maxWidth="xl"
    >
      <div className="space-y-6">
        {/* Client Header Info Box */}
        <div className="p-4 rounded-xl bg-[#008B8B]/5 dark:bg-white/5 border border-[#008B8B]/15 flex items-start gap-4">
          <img
            src={client.avatar}
            alt={client.name}
            className="w-16 h-16 rounded-xl object-cover border-2 border-[#008B8B]"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--text-main)] truncate">
                {language === 'ar' ? client.name : client.nameEn}
              </h3>
              <button
                onClick={() => {
                  onClose();
                  onOpenPortal(client);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#F3EEE4] bg-[#008B8B] hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View as Client</span>
              </button>
            </div>

            {client.companyName && (
              <p className="text-xs text-[var(--text-muted)] font-semibold mt-0.5">
                {client.companyName}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                <span className="font-mono">{client.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4]" />
                <span className="font-mono truncate">{client.email}</span>
              </div>
              {client.address && (
                <div className="flex items-center gap-2 sm:col-span-2">
                  <MapPin className="w-3.5 h-3.5 text-[#008B8B] dark:text-[#F3EEE4] shrink-0" />
                  <span className="truncate">{client.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Client Notes if present */}
        {client.notes && (
          <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <h4 className="text-xs font-bold text-[var(--text-muted)] mb-1">ملاحظات وتفضيلات العميل:</h4>
            <p className="text-xs text-[var(--text-main)] leading-relaxed">{client.notes}</p>
          </div>
        )}

        {/* Client's Associated Projects */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-[var(--text-main)] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#008B8B] dark:text-[#F3EEE4]" />
              <span>مشاريع العميل المرتبطة ({clientProjects.length})</span>
            </h4>
          </div>

          {clientProjects.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--text-muted)] border border-dashed border-[var(--border-subtle)] rounded-xl">
              لا توجد مشاريع مسجلة لهذا العميل حالياً.
            </div>
          ) : (
            <div className="space-y-2">
              {clientProjects.map((prj) => (
                <div
                  key={prj.id}
                  onClick={() => {
                    onClose();
                    onNavigate(`/projects?id=${prj.id}` as RoutePath);
                  }}
                  className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#008B8B]/40 transition-all cursor-pointer flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[var(--text-main)]">
                        {language === 'ar' ? prj.name : prj.nameEn}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        ({prj.code})
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-[var(--text-muted)] mt-1">
                      <span>الميزانية: <strong className="font-mono text-[var(--text-main)]">{prj.contractValue.toLocaleString()} ج.م</strong></span>
                      <span>•</span>
                      <span>نسبة الإنجاز: <strong className="font-mono text-[#008B8B] dark:text-[#F3EEE4]">{prj.progress}%</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusBadge
                      status={language === 'ar' ? prj.statusAr : prj.status}
                      variant="project"
                      size="sm"
                    />
                    <ArrowIcon className="w-4 h-4 text-[var(--text-muted)]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
