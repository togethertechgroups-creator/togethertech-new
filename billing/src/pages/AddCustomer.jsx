import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  isNativeMobileApp,
  mergeImportedContacts,
  parseVCardText,
  pickDeviceContacts,
  supportsNativeContactPicker,
} from '../utils/contactsImport';

export default function AddCustomer({ customers, setCustomers, showToast }) {
  const navigate = useNavigate();
  const vcfInputRef = useRef(null);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gstin, setGstin] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Customer Name and Phone Number are required.', 'error_outline');
      return;
    }

    setLoading(true);
    const newId = 'CUST-' + String(Date.now()).slice(-4);
    const fullAddress = [street, city, state, zip].filter(Boolean).join(', ');

    const newCust = {
      id: newId,
      name: name.trim(),
      gstin: gstin.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: fullAddress,
      status: 'ACTIVE',
      spend: 0,
      tier: 'Mobile Customer'
    };

    setCustomers([...customers, newCust]);
    setLoading(false);
    showToast('Customer registered on this device!');
    navigate('/customers');
  };

  const handlePickPhoneContact = async () => {
    if (isNativeMobileApp() || supportsNativeContactPicker()) {
      try {
        const picked = await pickDeviceContacts();
        if (!picked.length) return;
        if (picked.length === 1) {
          setName(picked[0].name || '');
          setPhone(picked[0].phone || '');
          setEmail(picked[0].email || '');
          setStreet(picked[0].address || '');
          showToast('Mobile contact details filled in!');
          return;
        }
        const { nextCustomers, addedCount } = mergeImportedContacts(customers, picked);
        setCustomers(nextCustomers);
        showToast(`Imported ${addedCount} mobile contact(s)!`);
        navigate('/customers');
      } catch (err) {
        if (err?.name !== 'AbortError') {
          if (isNativeMobileApp()) {
            showToast(err?.message || 'Please allow Contacts permission.');
          } else {
            vcfInputRef.current?.click();
          }
        }
      }
      return;
    }
    showToast('Select a .vcf contacts file exported from your mobile.');
    vcfInputRef.current?.click();
  };

  const handleVcfUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = parseVCardText(await file.text());
      if (!parsed.length) {
        showToast('No valid contacts found in file.');
        return;
      }
      if (parsed.length === 1) {
        setName(parsed[0].name || '');
        setPhone(parsed[0].phone || '');
        setEmail(parsed[0].email || '');
        setStreet(parsed[0].address || '');
        showToast('Contact loaded into form!');
        return;
      }
      const { nextCustomers, addedCount } = mergeImportedContacts(customers, parsed);
      setCustomers(nextCustomers);
      showToast(`Imported ${addedCount} mobile contact(s)!`);
      navigate('/customers');
    } catch {
      showToast('Failed to read contacts file.');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-lg max-w-4xl mx-auto w-full custom-scrollbar space-y-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
        <div>
          <h2 className="font-headline-md text-2xl font-bold text-primary dark:text-white">Register New Customer</h2>
          <p className="text-on-surface-variant font-body-sm">Add a customer directly on this device or import from your mobile contacts.</p>
        </div>
        <input
          ref={vcfInputRef}
          type="file"
          accept=".vcf,text/vcard"
          onChange={handleVcfUpload}
          className="hidden"
        />
        <button
          type="button"
          onClick={handlePickPhoneContact}
          className="px-lg py-sm border border-outline-variant bg-white rounded-full text-xs font-bold text-primary hover:bg-surface-container flex items-center gap-xs cursor-pointer shrink-0 shadow-sm"
        >
          <span className="material-symbols-outlined text-base text-secondary">contacts</span>
          Pick Mobile Contact
        </button>
      </div>

      {/* Onboarding Form */}
      <form onSubmit={handleSubmit} className="space-y-lg">
        {/* Basic Information */}
        <section className="bg-white dark:bg-surface-container-low border border-outline-variant dark:border-outline rounded-xl overflow-hidden shadow-sm">
          <div className="px-md py-sm bg-surface-container-low dark:bg-primary-container/30 border-b border-outline-variant/30">
            <h3 className="font-title-sm text-sm font-bold text-primary dark:text-white">Basic Information</h3>
          </div>
          <div className="p-md grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="space-y-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant block">Company Name</label>
              <input
                type="text"
                placeholder="e.g. Acme Corp"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
                required
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant block">Primary Contact Person</label>
              <input
                type="text"
                placeholder="John Doe"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant block">Email Address (Optional)</label>
              <input
                type="email"
                placeholder="billing@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant block">Phone Number *</label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
                required
              />
            </div>
          </div>
        </section>

        {/* Tax Information */}
        <section className="bg-white dark:bg-surface-container-low border border-outline-variant dark:border-outline rounded-xl overflow-hidden shadow-sm">
          <div className="px-md py-sm bg-surface-container-low dark:bg-primary-container/30 border-b border-outline-variant/30">
            <h3 className="font-title-sm text-sm font-bold text-primary dark:text-white">Tax &amp; Identification</h3>
          </div>
          <div className="p-md grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="space-y-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant block">GST/Tax Number (Optional)</label>
              <input
                type="text"
                placeholder="27AAACF4582G1ZX"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface font-data-mono"
              />
            </div>
          </div>
        </section>

        {/* Billing Address */}
        <section className="bg-white dark:bg-surface-container-low border border-outline-variant dark:border-outline rounded-xl overflow-hidden shadow-sm">
          <div className="px-md py-sm bg-surface-container-low dark:bg-primary-container/30 border-b border-outline-variant/30">
            <h3 className="font-title-sm text-sm font-bold text-primary dark:text-white">Billing Address</h3>
          </div>
          <div className="p-md space-y-md">
            <div className="space-y-xs">
              <label className="font-label-caps text-label-caps text-on-surface-variant block">Street Address</label>
              <input
                type="text"
                placeholder="123 Financial Plaza"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">City</label>
                <input
                  type="text"
                  placeholder="New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
                />
              </div>
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">State</label>
                <input
                  type="text"
                  placeholder="NY"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface"
                />
              </div>
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">Zip Code</label>
                <input
                  type="text"
                  placeholder="10001"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full p-sm border border-outline-variant dark:border-outline rounded-lg bg-transparent font-body-md text-on-surface font-data-mono"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-end gap-md pt-md">
          <button
            type="button"
            onClick={() => navigate('/customers')}
            className="px-xl py-sm border border-outline text-primary dark:text-white rounded-full hover:bg-surface-container transition-all cursor-pointer font-bold text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-xl py-sm bg-secondary text-white rounded-full hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-sm shadow-md cursor-pointer font-bold text-xs"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                Saving...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">save</span>
                Save Customer
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
