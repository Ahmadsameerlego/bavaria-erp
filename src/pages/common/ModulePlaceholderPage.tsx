import React from 'react';
import {
  Building2,
  PenTool,
  CheckSquare,
  Receipt,
  ShoppingBag,
  Landmark,
  FileSpreadsheet,
  Users,
  CalendarCheck,
  UserCheck,
  Globe2,
  BarChart3,
  Layers,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RoutePath } from '../../types';

interface ModulePlaceholderPageProps {
  route: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

export const ModulePlaceholderPage: React.FC<ModulePlaceholderPageProps> = ({ route, onNavigate }) => {
  const { t, dir, language } = useLanguage();

  const moduleMeta: Record<
    string,
    {
      titleAr: string;
      titleEn: string;
      icon: React.ElementType;
      descriptionAr: string;
      descriptionEn: string;
      sprintNoticeAr: string;
      sprintNoticeEn: string;
      featuresAr: string[];
      featuresEn: string[];
    }
  > = {
    '/projects': {
      titleAr: 'المشاريع الهندسية (Engineering Projects)',
      titleEn: 'Engineering Projects',
      icon: Building2,
      descriptionAr: 'منظومة إدارة سِجلات المشاريع المعمارية، وربطها بالمراحل والميزانيات وطاقم التصميم الميداني.',
      descriptionEn: 'Architectural project registry, stage management, budget allocations, and field design team mapping.',
      sprintNoticeAr: 'سيتم ربط وإظهار عمليات وتفاصيل المشاريع بالكامل في Sprint 1.',
      sprintNoticeEn: 'Full project operations and detailed lifecycle will be connected in Sprint 1.',
      featuresAr: ['سِجل كامل للمراحل المعمارية', 'متابعة نِسَب الإنجاز الفردية', 'تخصيص الميزانيات واعتمادات المالك', 'ربط فريق العمل الهندسي'],
      featuresEn: ['Full Architectural Stage Registry', 'Individual Progress Tracking', 'Budget Allocations & Owner Sign-offs', 'Engineering Team Mapping']
    },
    '/design': {
      titleAr: 'المخططات والتصاميم (Design & Blueprints)',
      titleEn: 'Design & Blueprints',
      icon: PenTool,
      descriptionAr: 'بوابة إدارات التصميم الداخلي، رفع مخططات CAD و راندرات 3D و moodboards واعتمادات المالك.',
      descriptionEn: 'Interior design portal for CAD drawings, 3D renderings, moodboards, and client sign-offs.',
      sprintNoticeAr: 'سيتم ربط إدارة التصاميم والمخططات المعمارية في Sprint 1.',
      sprintNoticeEn: 'Architectural design & blueprint management will be connected in Sprint 1.',
      featuresAr: ['رفع ومعاينة مخططات CAD & PDF', 'إدارة لوحات المواد Moodboards', 'نظام اعتماد راندرات 3D مع المالك', 'إصدار كراسة التشطيبات Specification Sheet'],
      featuresEn: ['CAD & PDF Drawing Viewer', 'Moodboard & Material Boards', '3D Render Client Sign-off System', 'Specification Sheet Generation']
    },
    '/tasks': {
      titleAr: 'إدارة المهام الهندسية (Task Operations)',
      titleEn: 'Task Operations',
      icon: CheckSquare,
      descriptionAr: 'جدولة المهام الميدانية والمكتبية، وإسنادها للمهندسين والمشرفين مع تنبيهات التسليم.',
      descriptionEn: 'Field & office task scheduling, engineer assignment, and deadline tracking.',
      sprintNoticeAr: 'سيتم ربط موديول المهام والتكاليف الهندسية في Sprint 2.',
      sprintNoticeEn: 'Task assignment and engineering workflows will be connected in Sprint 2.',
      featuresAr: ['توزيع المهام حسب التخصص الهندسي', 'تنبيهات المواعيد النهائية حية', 'ربط المهام بمخططات المشاريع', 'تتبع المراجعة والاستلام الموقعي'],
      featuresEn: ['Specialization-based Task Distribution', 'Real-time Deadline Alerts', 'Task-to-Drawing Mapping', 'Site Inspection & Sign-off Tracking']
    },
    '/expenses': {
      titleAr: 'المصروفات والافتراضات (Expenses)',
      titleEn: 'Expenses Management',
      icon: Receipt,
      descriptionAr: 'تسجيل مصروفات المكتبيات والموقع، وإصدار سُلف الموقع ومطابقات الفواتير.',
      descriptionEn: 'Office and site expense recording, site petty cash advance, and invoice matching.',
      sprintNoticeAr: 'هذا القسم سيتم ربطه بسير العمل المالي والرقابة على مصاريف المشاريع في Sprint 3.',
      sprintNoticeEn: 'This module will be connected to project expense approval workflows in Sprint 3.',
      featuresAr: ['تسجيل مصروفات المشاريع', 'إصدار وسداد العُهد الميدانية', 'ربط الفواتير بالمقاولين والموردين', 'مراقبة الانحراف المالي عن الميزانية'],
      featuresEn: ['Project Expense Logging', 'Petty Cash Issuance & Settlement', 'Contractor & Vendor Invoice Matching', 'Budget Variance Monitoring']
    },
    '/procurement': {
      titleAr: 'المشتريات والتوريد (Procurement)',
      titleEn: 'Procurement & Supply Chain',
      icon: ShoppingBag,
      descriptionAr: 'إدارة أوامر الشراء، توريد مواد البناء والرخام والأثاث، ومتابعة الموردين.',
      descriptionEn: 'Purchase orders, marble/building material/furniture procurement, and vendor tracking.',
      sprintNoticeAr: 'سيتم ربط موديول المشتريات والتوريد في Sprint 3.',
      sprintNoticeEn: 'Procurement and supply chain workflows will be connected in Sprint 3.',
      featuresAr: ['إصدار طلبات العروض RFQ', 'مقارنة أسعار الموردين', 'إصدار أوامر الشراء PO', 'متابعة الشحن والاستلام الموقعي'],
      featuresEn: ['RFQ Generation & Comparison', 'Supplier Price Bidding', 'Purchase Order Issuance', 'Shipment & Site Delivery Tracking']
    },
    '/treasury': {
      titleAr: 'الخزينة والسيولة (Treasury & Cash Flow)',
      titleEn: 'Treasury & Cash Flow',
      icon: Landmark,
      descriptionAr: 'متابعة التدفقات النقدية، الحسابات البنكية، وشيكات الضمان والدفعات.',
      descriptionEn: 'Cash flow monitoring, bank accounts, performance guarantees, and installment tracking.',
      sprintNoticeAr: 'هذا القسم سيتم ربطه بالسجلات المالية والخزينة في Sprint 3.',
      sprintNoticeEn: 'Treasury and liquidity monitoring will be connected in Sprint 3.',
      featuresAr: ['مراقبة السيولة المتاحة', 'تتبع المقبوضات والمدفوعات', 'إدارة الضمانات البنكية', 'تقارير التدفق النقدي المتوقع'],
      featuresEn: ['Available Liquidity Monitoring', 'Inflow & Outflow Tracking', 'Bank Guarantee Management', 'Cash Flow Forecasts']
    },
    '/invoices': {
      titleAr: 'المطالبات والمستخلصات (Invoices & Certificates)',
      titleEn: 'Invoices & Certificates',
      icon: FileSpreadsheet,
      descriptionAr: 'إصدار المستخلصات التنفيذية للعملاء، ومطالبات المالك حسب نسبة الإنجاز.',
      descriptionEn: 'Executive payment certificates, progress billing, and client claims.',
      sprintNoticeAr: 'سيتم ربط المستخلصات والمطالبات المالية في Sprint 3.',
      sprintNoticeEn: 'Invoicing and payment certificate workflows will be connected in Sprint 3.',
      featuresAr: ['إصدار مستخلصات الأعمال الموقعية', 'حساب نسب الإنجاز المعتمدة', 'إرسال المطالبات للعملاء تلقائياً', 'متابعة التحصيل والسداد'],
      featuresEn: ['Site Work Payment Certificates', 'Approved Progress Calculation', 'Automated Client Invoicing', 'Collection & Payment Tracking']
    },
    '/employees': {
      titleAr: 'فريق العمل والمهندسين (Employees & Engineers)',
      titleEn: 'Employees & Engineers',
      icon: Users,
      descriptionAr: 'سِجلات المهندسين المعماريين، مصممي الديكور، ومشرفي الموقع والتخصصات.',
      descriptionEn: 'Architect, interior designer, and site supervisor profile management.',
      sprintNoticeAr: 'سيتم ربط موديول الموارد البشرية وفريق العمل في Sprint 4.',
      sprintNoticeEn: 'Human resources and team structure will be connected in Sprint 4.',
      featuresAr: ['هيكل التنظيم الهندسي', 'توزيع المهندسين على المشاريع', 'تقييم الأداء والتسليمات', 'متابعة التراخيص المهنية'],
      featuresEn: ['Engineering Org Chart', 'Engineer-to-Project Assignment', 'Performance & Deliverable Auditing', 'Professional Accreditation Tracking']
    },
    '/attendance': {
      titleAr: 'الحضور والمواقع (Attendance & Site GPS)',
      titleEn: 'Attendance & Sites',
      icon: CalendarCheck,
      descriptionAr: 'تسجيل حضور وانصراف المشرفين والمهندسين في مواقع البناء والتنفيذ.',
      descriptionEn: 'Site attendance and GPS check-in system for engineers and supervisors.',
      sprintNoticeAr: 'سيتم ربط موديول الحضور والمواقع الميدانية في Sprint 4.',
      sprintNoticeEn: 'Site attendance and field tracking will be connected in Sprint 4.',
      featuresAr: ['تسجيل الدخول الموقعي GPS', 'سجل زيارات المشاريع', 'تقارير الحضور اليومية', 'تخصيص تصاريح المواقع'],
      featuresEn: ['GPS Location Check-in', 'Site Inspection Visit Log', 'Daily Attendance Reports', 'Site Access Permit Management']
    },
    '/clients': {
      titleAr: 'قائمة العملاء (Client Directory)',
      titleEn: 'Client Directory',
      icon: UserCheck,
      descriptionAr: 'سِجل كامل لبيانات العملاء، الشركات الكبرى، وأصحاب المشاريع السكنية.',
      descriptionEn: 'Comprehensive directory of corporate clients, developers, and private homeowners.',
      sprintNoticeAr: 'سيتم ربط سجلات العملاء والشراكات الكاملة في Sprint 5.',
      sprintNoticeEn: 'Full client relations & CRM functions will be connected in Sprint 5.',
      featuresAr: ['ملف العميل التفاعلي 360', 'سجل المشاريع السابقة والحالية', 'تتبع العقود والاتفاقيات', 'سجل الاتصالات والملاحظات'],
      featuresEn: ['360° Client Profile', 'Historical & Active Project Log', 'Contract & NDA Registry', 'Interaction & Meeting Log']
    },
    '/client-portal': {
      titleAr: 'بوابة العملاء (Client Portal)',
      titleEn: 'Client Portal',
      icon: Globe2,
      descriptionAr: 'المنصة المخصصة للعميل لمتابعة نسبة إنجاز مشروعه، اعتماد التصاميم والموافقة على المستخلصات.',
      descriptionEn: 'Dedicated client interface for progress viewing, design sign-off, and payment approvals.',
      sprintNoticeAr: 'سيتم ربط وتجهيز بوابة العميل التفاعلية في Sprint 5.',
      sprintNoticeEn: 'Client Portal interactive sign-off features will be connected in Sprint 5.',
      featuresAr: ['عرض التحديثات بالصور والفيديو', 'اعتماد مخططات الـ 3D مباشرة', 'متابعة الجدول الزمني المباشر', 'تحميل الفواتير وعقود المشروع'],
      featuresEn: ['Photo & Video Progress Feed', 'Direct 3D Render Sign-offs', 'Live Milestone Timeline', 'Invoice & Contract Downloads']
    },
    '/reports': {
      titleAr: 'التقارير والتحليلات (Executive Reports)',
      titleEn: 'Executive Reports',
      icon: BarChart3,
      descriptionAr: 'لوحات التحليل الإستراتيجي، تقارير الربحية، ومؤشرات الأداء المعماري.',
      descriptionEn: 'Executive dashboards, project profitability analytics, and performance KPIs.',
      sprintNoticeAr: 'سيتم ربط محرك التقارير التنفيذية والتحليلات الشاملة في Sprint 5.',
      sprintNoticeEn: 'Executive reporting engine & analytics will be connected in Sprint 5.',
      featuresAr: ['تقرير ربحية المشاريع المعمارية', 'تحليل انحراف التكاليف والمواعيد', 'مؤشرات أداء الفرق الهندسية', 'تصدير التقارير بصيغ PDF / Excel'],
      featuresEn: ['Project Profitability Audit', 'Schedule & Cost Variance Analysis', 'Engineering Team KPI Dashboard', 'PDF & Excel Export Engine']
    }
  };

  const meta = moduleMeta[route] || {
    titleAr: 'الموديول الهندسي',
    titleEn: 'Architectural Module',
    icon: Layers,
    descriptionAr: 'قسم إداري متكامل ضمن المنظومة المعمارية.',
    descriptionEn: 'Integrated administrative module within the architectural system.',
    sprintNoticeAr: 'هذا القسم يمثل الهيكل المكتمل للـ Navigation. سيتم ربط عمليات هذا الموديول الكاملة في السبرينت القادم.',
    sprintNoticeEn: 'This section represents the navigation structure. Workflows will be connected in upcoming sprints.',
    featuresAr: ['إدارة وإشراف كامل', 'تقارير تفاعلية', 'تصدير البيانات'],
    featuresEn: ['Full Supervision', 'Interactive Reports', 'Data Export']
  };

  const IconComponent = meta.icon;
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-6 animate-fade-in">
      {/* Top Professional Banner */}
      <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-lg text-right relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#5A0718] text-[#F3EEE4] flex items-center justify-center shrink-0 shadow-md">
            <IconComponent className="w-7 h-7" />
          </div>

          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A0718]/10 text-[#5A0718] dark:text-[#F3EEE4] text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('placeholderBadge')}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#5A0718] dark:text-[#F3EEE4] tracking-tight">
              {language === 'ar' ? meta.titleAr : meta.titleEn}
            </h2>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2 leading-relaxed max-w-2xl">
              {language === 'ar' ? meta.descriptionAr : meta.descriptionEn}
            </p>
          </div>
        </div>

        {/* Notice Alert Box */}
        <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-200 text-xs flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <div className="leading-relaxed">
            <div className="font-bold mb-0.5">{t('placeholderNotice')}</div>
            <div>{language === 'ar' ? meta.sprintNoticeAr : meta.sprintNoticeEn}</div>
          </div>
        </div>
      </div>

      {/* Planned Feature Blueprint Grid */}
      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 shadow-xs">
        <h3 className="text-sm font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#5A0718] dark:text-[#F3EEE4]" />
          <span>{t('placeholderFeatureTitle')}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(language === 'ar' ? meta.featuresAr : meta.featuresEn).map((feat, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center gap-3 text-xs font-semibold text-[var(--text-main)]"
            >
              <div className="w-2 h-2 rounded-full bg-[#5A0718] dark:bg-[#F3EEE4]" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex justify-center pt-2">
        <button
          onClick={() => onNavigate('/dashboard')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs text-[#F3EEE4] bg-[#5A0718] hover:bg-[#72091F] transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <span>{t('placeholderBackToDashboard')}</span>
          <ArrowIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
