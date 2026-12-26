import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { isNativeMobileApp, mergeImportedContacts, syncAllNativePhoneContacts } from './utils/contactsImport';

// Import layout & page components
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import AddCustomer from './pages/AddCustomer';
import CreateInvoice from './pages/CreateInvoice';
import CreateQuotation from './pages/CreateQuotation';
import InvoicesList from './pages/InvoicesList';
import QuotationsList from './pages/QuotationsList';
import PdfPreview from './pages/PdfPreview';
import Settings from './pages/Settings';
import CustomerDueDetails from './pages/CustomerDueDetails';

// One-time device-only reset: clears old preloaded sample data so every installed mobile/browser
// starts clean and stores only customers & billing records created on that device.
if (localStorage.getItem('finops_device_only_v1') !== 'true') {
  localStorage.removeItem('finops_customers');
  localStorage.removeItem('finops_documents');
  localStorage.removeItem('finops_payments');
  localStorage.removeItem('finops_preview_doc_id');
  localStorage.setItem('finops_device_only_v1', 'true');
}

const DEFAULT_SETTINGS = {
  businessName: 'Together Tech',
  gstin: '',
  address: '',
  website: 'togethertechgroups.in',
  email: 'info@togethertechgroups.in',
  phone: '+91 8608193695',
  accountNum: '',
  swift: '',
  branch: '',
  brandColor: '#8ec63f',
  signatures: [],
};

function readLocalArray(key) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [customers, setCustomers] = useState(() => readLocalArray('finops_customers'));
  const [documents, setDocuments] = useState(() => readLocalArray('finops_documents'));
  const [payments, setPayments] = useState(() => readLocalArray('finops_payments'));

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('finops_settings');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed ? { ...DEFAULT_SETTINGS, ...parsed } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [toast, setToast] = useState(null);

  // Persist exclusively to the current device/mobile localStorage (no cross-device cloud customer leak)
  useEffect(() => {
    localStorage.setItem('finops_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('finops_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('finops_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('finops_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // On first install in the native Android APK, automatically offer to load phone contacts
  // so whoever installs it immediately gets only the customers saved on their mobile.
  useEffect(() => {
    if (!isNativeMobileApp()) return;
    if (localStorage.getItem('finops_android_contacts_synced_v1') === 'true') return;
    if (customers.length > 0) {
      localStorage.setItem('finops_android_contacts_synced_v1', 'true');
      return;
    }

    (async () => {
      try {
        const mobileContacts = await syncAllNativePhoneContacts();
        localStorage.setItem('finops_android_contacts_synced_v1', 'true');
        if (mobileContacts.length > 0) {
          const { nextCustomers, addedCount } = mergeImportedContacts([], mobileContacts);
          setCustomers(nextCustomers);
          if (addedCount > 0) {
            showToast(`Loaded ${addedCount} customer contact(s) from your mobile!`);
          }
        }
      } catch {
        // User declined permission or cancelled; they can tap "Import Contacts" anytime on Customers page.
      }
    })();
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<PublicLoginRoute showToast={showToast} />} />

        {/* Auth Layout Wrapper */}
        <Route element={<ProtectedLayout settings={settings} toast={toast} theme={theme} toggleTheme={toggleTheme} />}>
          <Route path="/dashboard" element={<Dashboard customers={customers} documents={documents} payments={payments} />} />
          <Route path="/customers" element={<Customers customers={customers} setCustomers={setCustomers} documents={documents} payments={payments} showToast={showToast} />} />
          <Route path="/customers/:id" element={<CustomerDueDetails settings={settings} customers={customers} documents={documents} payments={payments} setPayments={setPayments} setDocuments={setDocuments} showToast={showToast} />} />
          <Route path="/add-customer" element={<AddCustomer customers={customers} setCustomers={setCustomers} showToast={showToast} />} />

          <Route path="/invoices" element={<InvoicesList settings={settings} customers={customers} documents={documents} payments={payments} setDocuments={setDocuments} showToast={showToast} />} />
          <Route path="/invoices/create" element={<CreateInvoice settings={settings} customers={customers} documents={documents} payments={payments} setDocuments={setDocuments} showToast={showToast} />} />
          <Route path="/invoices/edit/:id" element={<CreateInvoice settings={settings} customers={customers} documents={documents} payments={payments} setDocuments={setDocuments} showToast={showToast} />} />

          <Route path="/quotations" element={<QuotationsList settings={settings} customers={customers} documents={documents} setDocuments={setDocuments} showToast={showToast} />} />
          <Route path="/quotations/create" element={<CreateQuotation settings={settings} customers={customers} documents={documents} setDocuments={setDocuments} showToast={showToast} />} />
          <Route path="/quotations/edit/:id" element={<CreateQuotation settings={settings} customers={customers} documents={documents} setDocuments={setDocuments} showToast={showToast} />} />

          <Route path="/pdf-preview" element={<PdfPreview settings={settings} customers={customers} documents={documents} setDocuments={setDocuments} payments={payments} showToast={showToast} />} />
          <Route path="/settings" element={<Settings settings={settings} setSettings={setSettings} showToast={showToast} />} />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function ProtectedLayout({ settings, toast, theme, toggleTheme }) {
  const isAuthenticated = localStorage.getItem('finops_authenticated') === 'true';
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Layout settings={settings} toast={toast} theme={theme} toggleTheme={toggleTheme} />;
}

function PublicLoginRoute({ showToast }) {
  const isAuthenticated = localStorage.getItem('finops_authenticated') === 'true';
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Login showToast={showToast} />;
}
