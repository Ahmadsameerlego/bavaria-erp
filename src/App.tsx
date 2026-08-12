import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { ClientsPage } from './pages/clients/ClientsPage';
import { ProjectsPage } from './pages/projects/ProjectsPage';
import { ProjectDetailsPage } from './pages/projects/ProjectDetailsPage';
import { DesignPage } from './pages/design/DesignPage';
import { EmployeesPage } from './pages/employees/EmployeesPage';
import { AttendancePage } from './pages/attendance/AttendancePage';
import { FinancialOverviewPage } from './pages/finance/FinancialOverviewPage';
import { CertificatesPage } from './pages/finance/CertificatesPage';
import { ClientCollectionsPage } from './pages/finance/ClientCollectionsPage';
import { ContractorPaymentsPage } from './pages/finance/ContractorPaymentsPage';
import { PurchaseRequestsPage } from './pages/finance/PurchaseRequestsPage';
import { PurchasesPage } from './pages/finance/PurchasesPage';
import { ExpensesPage } from './pages/finance/ExpensesPage';
import { SuppliersPage } from './pages/finance/SuppliersPage';
import { ClientPortalPage } from './pages/clientPortal/ClientPortalPage';
import { ReportsPage } from './pages/reports/ReportsPage';
import { ModulePlaceholderPage } from './pages/common/ModulePlaceholderPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { RoutePath } from './types';

export const App: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() => {
    const hash = window.location.hash.replace('#', '') as RoutePath;
    if (hash && hash.startsWith('/')) {
      const cleanPath = hash.split('?')[0] as RoutePath;
      return cleanPath;
    }
    return (localStorage.getItem('luxnest_auth') === 'true' || localStorage.getItem('lumiere_auth') === 'true')
      ? '/dashboard'
      : '/login';
  });

  // Selected project for details view
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.includes('?id=')) {
      return hash.split('?id=')[1];
    }
    return null;
  });

  // Sync hash changes with routing state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as RoutePath;
      if (hash && hash.startsWith('/')) {
        const cleanPath = hash.split('?')[0] as RoutePath;
        setCurrentRoute(cleanPath);

        if (hash.includes('?id=')) {
          setSelectedProjectId(hash.split('?id=')[1]);
        } else if (cleanPath === '/projects') {
          setSelectedProjectId(null);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: RoutePath) => {
    const cleanPath = route.split('?')[0] as RoutePath;
    setCurrentRoute(cleanPath);
    window.location.hash = route;

    if (route.includes('?id=')) {
      setSelectedProjectId(route.split('?id=')[1]);
    } else if (cleanPath === '/projects') {
      setSelectedProjectId(null);
    }
  };

  if (!isAuthenticated) {
    if (currentRoute === '/forgot-password') {
      return <ForgotPasswordPage onNavigate={navigateTo} />;
    }
    return <LoginPage onNavigate={navigateTo} />;
  }

  const renderContent = () => {
    // If logged in as Client, strictly force Client Portal View
    if (user?.role === 'client') {
      return <ClientPortalPage onShowToast={() => {}} />;
    }

    switch (currentRoute) {
      case '/dashboard':
        return (
          <DashboardPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
            onSelectProjectDetails={(id) => {
              setSelectedProjectId(id);
              navigateTo(`/projects?id=${id}` as RoutePath);
            }}
          />
        );

      case '/clients':
        return (
          <ClientsPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/projects':
        if (selectedProjectId) {
          return (
            <ProjectDetailsPage
              projectId={selectedProjectId}
              onNavigate={navigateTo}
              onShowToast={() => {}}
            />
          );
        }
        return (
          <ProjectsPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
            onSelectProjectDetails={(id) => {
              setSelectedProjectId(id);
              navigateTo(`/projects?id=${id}` as RoutePath);
            }}
          />
        );

      case '/employees':
        return (
          <EmployeesPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/attendance':
        return (
          <AttendancePage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/design':
        return (
          <DesignPage
            viewMode="design"
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/tasks':
        return (
          <DesignPage
            viewMode="tasks"
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/finance-overview':
        return (
          <FinancialOverviewPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
            onSelectProjectFinance={(id) => {
              setSelectedProjectId(id);
              navigateTo(`/projects?id=${id}` as RoutePath);
            }}
          />
        );

      case '/certificates':
        return (
          <CertificatesPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/collections':
        return (
          <ClientCollectionsPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/contractor-payments':
        return (
          <ContractorPaymentsPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/purchase-requests':
        return (
          <PurchaseRequestsPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/purchases':
        return (
          <PurchasesPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/expenses':
        return (
          <ExpensesPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/suppliers':
        return (
          <SuppliersPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/reports':
        return (
          <ReportsPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
          />
        );

      case '/client-portal':
        return (
          <ClientPortalPage
            onShowToast={() => {}}
          />
        );

      case '/settings':
        return <SettingsPage onShowToast={() => {}} />;

      case '/procurement':
      case '/treasury':
      case '/invoices':
        return <ModulePlaceholderPage route={currentRoute} onNavigate={navigateTo} />;

      default:
        return (
          <DashboardPage
            onNavigate={navigateTo}
            onShowToast={() => {}}
            onSelectProjectDetails={(id) => {
              setSelectedProjectId(id);
              navigateTo(`/projects?id=${id}` as RoutePath);
            }}
          />
        );
    }
  };

  return (
    <AppLayout currentRoute={currentRoute} onNavigate={navigateTo}>
      {renderContent()}
    </AppLayout>
  );
};
