import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Capacitor, CapacitorHttp } from '@capacitor/core';

/**
 * Resolves the Next.js backend base URL for billing & WhatsApp API calls.
 * Native mobile Capacitor builds always resolve to production API host since mobile WebView runs on localhost.
 */
export function getApiBaseUrl() {
  if (typeof window === 'undefined') return 'https://www.togethertechgroups.in/api';
  if (Capacitor.isNativePlatform() || ['capacitor:', 'file:'].includes(window.location.protocol)) {
    return 'https://www.togethertechgroups.in/api';
  }
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1'
    ? 'http://localhost:3000/api'
    : 'https://www.togethertechgroups.in/api';
}

/**
 * Normalizes a customer phone number into international digits (defaults 10-digit numbers to 91).
 */
export function normalizePhoneNumber(rawPhone) {
  let digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return digits;
}

/**
 * Escapes HTML special characters for safe off-screen printable DOM generation.
 */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Looks up customer record matching a billing document by client name.
 */
export function findCustomerForDoc(doc, customers = []) {
  if (!doc) return null;
  const target = (doc.client || '').trim().toLowerCase();
  return (
    customers.find((c) => (c.name || '').trim().toLowerCase() === target) || {
      name: doc.client,
      email: '',
      address: doc.billingAddress || '',
      phone: '',
    }
  );
}

/**
 * Computes financial breakdown and payment balance for an invoice, quotation, or receipt.
 */
export function computeDocumentFinancials(doc, payments = []) {
  if (!doc) {
    return {
      subtotal: 0,
      discount: 0,
      tax: 0,
      total: 0,
      gstPercent: 0,
      discountPercent: 0,
      totalPaid: 0,
      balance: 0,
      hasPayments: false,
    };
  }

  const gstPercent = doc.gstPercent !== undefined ? Number(doc.gstPercent) : 0;
  const discountPercent = doc.discountPercent !== undefined ? Number(doc.discountPercent) : 0;
  const amount = Number(doc.amount) || 0;

  const subtotal = Array.isArray(doc.lineItems) && doc.lineItems.length > 0
    ? doc.lineItems.reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0)
    : gstPercent > 0
      ? amount / (1 + gstPercent / 100)
      : amount;

  const discount = subtotal * (discountPercent / 100);
  const gstBase = subtotal - discount;
  const tax = gstBase * (gstPercent / 100);

  const isInvoice = doc.type === 'Invoice';
  const totalPaid = isInvoice
    ? (payments || [])
        .filter((p) => p.invoiceId === doc.id)
        .reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
    : 0;
  const balance = isInvoice ? Math.max(0, amount - totalPaid) : 0;

  return {
    subtotal,
    discount,
    tax,
    total: amount,
    gstPercent,
    discountPercent,
    totalPaid,
    balance,
    hasPayments: isInvoice && totalPaid > 0,
  };
}

/**
 * Converts a Blob into a Base64 string (without data URI prefix).
 */
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      resolve(result.split(',')[1] || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Renders an existing DOM node into a multi-page A4 JPEG-backed PDF Blob & Base64 string.
 */
export async function renderElementToPdfBase64(element) {
  const originalBoxShadow = element.style.boxShadow;
  const originalBorder = element.style.border;
  const originalBorderRadius = element.style.borderRadius;

  element.style.boxShadow = 'none';
  element.style.border = 'none';
  element.style.borderRadius = '0';

  let canvas;
  try {
    canvas = await html2canvas(element, {
      scale: 1.5,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
    });
  } finally {
    element.style.boxShadow = originalBoxShadow;
    element.style.border = originalBorder;
    element.style.borderRadius = originalBorderRadius;
  }

  const imageData = canvas.toDataURL('image/jpeg', 0.85);
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pdfWidth = 210;
  const pdfHeight = 297;
  const imageHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = imageHeight;
  let position = 0;

  pdf.addImage(imageData, 'JPEG', 0, position, pdfWidth, imageHeight);
  heightLeft -= pdfHeight;

  while (heightLeft > 0) {
    position = heightLeft - imageHeight;
    pdf.addPage();
    pdf.addImage(imageData, 'JPEG', 0, position, pdfWidth, imageHeight);
    heightLeft -= pdfHeight;
  }

  const pdfBlob = pdf.output('blob');
  const base64Data = await blobToBase64(pdfBlob);
  return { base64Data, pdfBlob };
}

/**
 * Builds a clean off-screen A4 DOM layout matching PdfPreview so Invoices and Quotations
 * can be exported & sent as PDFs directly from any list or form page.
 */
async function generateOffscreenDocumentPdfBase64({ doc, clientInfo, settings, payments, signature }) {
  const calcs = computeDocumentFinancials(doc, payments);
  const accentColor = settings?.brandColor || '#8ec63f';
  const itemsList =
    Array.isArray(doc.lineItems) && doc.lineItems.length > 0
      ? doc.lineItems
      : [{ id: 1, desc: 'Professional Services Scope Execution', qty: 1, price: calcs.subtotal }];

  const fmtMoney = (val) =>
    `₹${Number(val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '-12000px';
  container.style.top = '0';
  container.style.width = '800px';
  container.style.minHeight = '1122px';
  container.style.background = '#ffffff';
  container.style.color = '#000000';
  container.style.fontFamily = 'Inter, Arial, sans-serif';
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.justifyContent = 'space-between';
  container.style.paddingBottom = '64px';
  container.style.boxSizing = 'border-box';

  const itemRowsHtml = itemsList
    .map(
      (item, idx) => `
      <tr style="background:${idx % 2 === 0 ? '#ffffff' : '#f4f7f6'};">
        <td style="padding:12px 6px;text-align:center;font-weight:700;color:#6b7280;border-bottom:1px solid #f3f4f6;">${String(idx + 1).padStart(2, '0')}</td>
        <td style="padding:12px 14px;text-align:center;border-bottom:1px solid #f3f4f6;">
          <div style="font-weight:700;color:#242f3e;font-size:12px;">${escapeHtml(item.desc || 'Services rendered')}</div>
          <div style="color:#6b7280;font-size:10px;margin-top:2px;">${escapeHtml(item.details || 'Professional execution retainer')}</div>
        </td>
        <td style="padding:12px 6px;text-align:center;color:#4b5563;border-bottom:1px solid #f3f4f6;font-size:12px;">${fmtMoney(item.price)}</td>
        <td style="padding:12px 6px;text-align:center;color:#4b5563;border-bottom:1px solid #f3f4f6;font-size:12px;">${escapeHtml(item.qty || 1)}</td>
        <td style="padding:12px 14px;text-align:center;font-weight:700;color:#242f3e;border-bottom:1px solid #f3f4f6;font-size:12px;">${fmtMoney((Number(item.qty) || 1) * (Number(item.price) || 0))}</td>
      </tr>
    `
    )
    .join('');

  const dueOrExpiryLabel =
    doc.type === 'Quotation'
      ? doc.expiryDate
        ? `<p style="margin:2px 0 0;text-transform:uppercase;">Valid Until: ${escapeHtml(doc.expiryDate)}</p>`
        : ''
      : doc.dueDate
        ? `<p style="margin:2px 0 0;text-transform:uppercase;">Due Date: ${escapeHtml(doc.dueDate)}</p>`
        : '';

  container.innerHTML = `
    <div>
      <div style="position:relative;width:100%;height:128px;background:#ffffff;">
        <svg style="position:absolute;inset:0;width:100%;height:100%;" viewBox="0 0 800 128" preserveAspectRatio="none">
          <polygon points="408.8,0 456.8,0 415.2,128 367.2,128" fill="${escapeHtml(accentColor)}" />
          <polygon points="0,0 440,0 360.8,128 0,128" fill="#242f3e" />
        </svg>
        <div style="position:absolute;top:0;bottom:0;left:0;display:flex;align-items:center;padding-left:32px;z-index:2;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="/logo.webp" alt="Logo" style="width:48px;height:48px;object-fit:contain;" />
            <div>
              <div style="font-weight:900;font-size:20px;letter-spacing:0.06em;color:#ffffff;text-transform:uppercase;">${escapeHtml(settings?.businessName || 'Together Tech')}</div>
              <div style="font-size:9px;color:#d1d5db;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;">${escapeHtml(settings?.website || 'togethertechgroups.in')}</div>
            </div>
          </div>
        </div>
        <div style="position:absolute;top:0;bottom:0;right:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;padding-right:32px;z-index:2;color:#242f3e;">
          <div style="font-weight:800;font-size:28px;letter-spacing:0.14em;text-transform:uppercase;color:${escapeHtml(accentColor)};">${escapeHtml(doc.type || 'Invoice')}</div>
          <div style="font-size:10px;color:#6b7280;margin-top:4px;font-weight:700;text-align:right;">
            <p style="margin:0;text-transform:uppercase;">Number: #${escapeHtml(doc.id)}</p>
            <p style="margin:2px 0 0;text-transform:uppercase;">Date: ${escapeHtml(doc.date)}</p>
            ${dueOrExpiryLabel}
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;padding:24px 32px;font-size:12px;background:#ffffff;">
        <div>
          <p style="font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:${escapeHtml(accentColor)};margin:0 0 6px;">${doc.type === 'Quotation' ? 'Quotation To:' : 'Invoice To:'}</p>
          <h3 style="margin:0 0 3px;font-weight:700;color:#242f3e;font-size:14px;">${escapeHtml(clientInfo?.name || doc.client)}</h3>
          ${clientInfo?.tier ? `<p style="margin:2px 0;color:#6b7280;font-weight:600;font-size:10px;">${escapeHtml(clientInfo.tier)}</p>` : ''}
          <p style="margin:2px 0;color:#4b5563;white-space:pre-line;">${escapeHtml(doc.billingAddress || clientInfo?.address || '')}</p>
          ${clientInfo?.phone ? `<p style="margin:2px 0;color:#4b5563;">Phone: ${escapeHtml(clientInfo.phone)}</p>` : ''}
          ${clientInfo?.email ? `<p style="margin:2px 0;color:#4b5563;">${escapeHtml(clientInfo.email)}</p>` : ''}
          ${clientInfo?.gstin ? `<p style="margin:2px 0;color:#6b7280;font-weight:700;font-size:10px;text-transform:uppercase;">GSTIN: ${escapeHtml(clientInfo.gstin)}</p>` : ''}
        </div>
        <div style="text-align:right;">
          <p style="font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:${escapeHtml(accentColor)};margin:0 0 6px;">From:</p>
          <h3 style="margin:0 0 3px;font-weight:700;color:#242f3e;font-size:14px;">${escapeHtml(settings?.businessName || 'Together Tech')}</h3>
          <p style="margin:2px 0;color:#4b5563;white-space:pre-line;">${escapeHtml(settings?.address || '')}</p>
          <p style="margin:2px 0;color:#4b5563;">Phone: ${escapeHtml(settings?.phone || '+91 8608193695')}</p>
          <p style="margin:2px 0;color:#4b5563;">${escapeHtml(settings?.email || 'info@togethertechgroups.in')}</p>
          ${settings?.gstin ? `<p style="margin:2px 0;color:#6b7280;font-weight:700;font-size:10px;text-transform:uppercase;">GSTIN: ${escapeHtml(settings.gstin)}</p>` : ''}
        </div>
      </div>

      <div style="padding:8px 32px;">
        <table style="width:100%;border-collapse:separate;border-spacing:6px 0;text-align:left;font-size:12px;">
          <thead>
            <tr>
              <th style="padding:10px 6px;font-weight:700;text-transform:uppercase;font-size:10px;color:#ffffff;width:48px;text-align:center;background:${escapeHtml(accentColor)};">NO.</th>
              <th style="padding:10px 14px;font-weight:700;text-transform:uppercase;font-size:10px;color:#ffffff;text-align:center;background:${escapeHtml(accentColor)};">PRODUCT DESCRIPTION</th>
              <th style="padding:10px 6px;font-weight:700;text-transform:uppercase;font-size:10px;color:#ffffff;width:96px;text-align:center;background:#242f3e;">PRICE</th>
              <th style="padding:10px 6px;font-weight:700;text-transform:uppercase;font-size:10px;color:#ffffff;width:72px;text-align:center;background:#242f3e;">QTY.</th>
              <th style="padding:10px 14px;font-weight:700;text-transform:uppercase;font-size:10px;color:#ffffff;width:112px;text-align:center;background:#242f3e;">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            ${itemRowsHtml}
          </tbody>
        </table>
      </div>
    </div>

    <div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:24px;padding:16px 32px;font-size:11px;">
        <div>
          <p style="font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:${escapeHtml(accentColor)};margin:0 0 6px;">Payment Method:</p>
          <p style="margin:2px 0;color:#4b5563;"><strong style="color:#242f3e;">Account No:</strong> ${escapeHtml(settings?.accountNum || '8829 4410 2293')}</p>
          <p style="margin:2px 0;color:#4b5563;"><strong style="color:#242f3e;">Branch Name:</strong> ${escapeHtml(settings?.branch || 'Global Business Center')}</p>
          <p style="margin:2px 0;color:#4b5563;"><strong style="color:#242f3e;">SWIFT/IFSC:</strong> ${escapeHtml(settings?.swift || 'BNKUS00129')}</p>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;">
          <div style="width:180px;border-bottom:1px solid #d1d5db;padding-bottom:6px;text-align:center;height:80px;display:flex;align-items:flex-end;justify-content:center;">
            ${signature?.image
              ? `<img src="${escapeHtml(signature.image)}" alt="${escapeHtml(signature.label)}" style="max-width:100%;max-height:72px;object-fit:contain;" />`
              : `<span style="font-weight:700;color:#9ca3af;">Authorized Sign</span>`}
          </div>
          <p style="font-size:9px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.12em;margin:6px 0 0;">${escapeHtml(signature?.label || 'Authorised Sign')}</p>
        </div>

        <div style="padding-left:16px;border-left:1px solid #f3f4f6;">
          <div style="display:flex;justify-content:space-between;padding:4px 0;">
            <span style="color:#6b7280;font-weight:700;text-transform:uppercase;font-size:10px;">Subtotal:</span>
            <span style="color:#242f3e;font-weight:700;">${fmtMoney(calcs.subtotal)}</span>
          </div>
          ${calcs.discount > 0 ? `
            <div style="display:flex;justify-content:space-between;padding:4px 0;">
              <span style="color:#6b7280;font-weight:700;text-transform:uppercase;font-size:10px;">Discount (${calcs.discountPercent}%):</span>
              <span style="color:#dc2626;font-weight:700;">-${fmtMoney(calcs.discount)}</span>
            </div>` : ''}
          ${calcs.tax > 0 ? `
            <div style="display:flex;justify-content:space-between;padding:4px 0;">
              <span style="color:#6b7280;font-weight:700;text-transform:uppercase;font-size:10px;">Tax (${calcs.gstPercent}%):</span>
              <span style="color:#242f3e;font-weight:700;">${fmtMoney(calcs.tax)}</span>
            </div>` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;background:${escapeHtml(accentColor)};color:#ffffff;padding:8px 12px;border-radius:4px;margin-top:8px;">
            <span style="font-weight:800;text-transform:uppercase;font-size:11px;">Total:</span>
            <span style="font-weight:800;font-size:15px;">${fmtMoney(calcs.total)}</span>
          </div>
          ${calcs.hasPayments ? `
            <div style="display:flex;justify-content:space-between;padding:6px 0 2px;margin-top:6px;border-top:1px solid #f3f4f6;">
              <span style="color:#16a34a;font-weight:700;text-transform:uppercase;font-size:10px;">Amount Paid:</span>
              <span style="color:#16a34a;font-weight:700;">${fmtMoney(calcs.totalPaid)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;background:${calcs.balance <= 0 ? '#dcfce7' : '#fef2f2'};color:${calcs.balance <= 0 ? '#16a34a' : '#dc2626'};padding:8px 12px;border-radius:4px;margin-top:4px;">
              <span style="font-weight:800;text-transform:uppercase;font-size:10px;">${calcs.balance <= 0 ? 'Fully Paid' : 'Balance Due:'}</span>
              <span style="font-weight:800;font-size:14px;">${fmtMoney(calcs.balance)}</span>
            </div>` : ''}
        </div>
      </div>

      <div style="padding:8px 32px;font-size:10px;color:#6b7280;">
        <p style="font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${escapeHtml(accentColor)};margin:0 0 4px;">Terms &amp; Conditions:</p>
        <p style="margin:0;line-height:1.5;">${escapeHtml(doc.notes || 'This document serves as an official accounting statement. Remittances should be issued strictly matching the payment term limits.')}</p>
      </div>
    </div>

    <div style="position:absolute;bottom:0;left:0;right:0;background:#242f3e;color:#ffffff;font-size:10px;padding:12px 32px;display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;gap:16px;font-weight:700;">
        <span>${escapeHtml(settings?.phone || '+91 8608193695')}</span>
        <span>${escapeHtml(settings?.email || 'info@togethertechgroups.in')}</span>
      </div>
      <div style="font-weight:800;text-transform:uppercase;letter-spacing:0.08em;">Thank You For Your Business</div>
    </div>
  `;

  document.body.appendChild(container);
  try {
    // Allow logo image element in offscreen container to finish loading cleanly before canvas capture
    const imgs = Array.from(container.querySelectorAll('img'));
    await Promise.all(
      imgs.map(
        (img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
                window.setTimeout(resolve, 1200);
              })
      )
    );
    return await renderElementToPdfBase64(container);
  } finally {
    container.remove();
  }
}

function base64ToPdfBlob(base64Data) {
  const binary = atob(base64Data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

/**
 * Uploads Base64 PDF to backend /api/upload-pdf helper and falls back to direct tmpfiles.org hosting
 * so mobile APK & web builds succeed even if temporary backend upload fails.
 */
async function uploadPdfBase64({ base64Data, fileName }) {
  const apiBase = getApiBaseUrl();
  let lastError = 'PDF upload failed before WhatsApp delivery';

  try {
    const uploadRes = await fetch(`${apiBase}/upload-pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fileData: base64Data,
        fileName,
        fileType: 'application/pdf',
      }),
    });

    const uploadData = await uploadRes.json().catch(() => ({}));
    if (uploadRes.ok && uploadData.success && uploadData.url) {
      return uploadData.url;
    }
    if (uploadData.error) lastError = uploadData.error;
  } catch (err) {
    lastError = err?.message || lastError;
  }

  // Fallback directly to tmpfiles.org if /api/upload-pdf on prod returns 500
  const formData = new FormData();
  formData.append('file', base64ToPdfBlob(base64Data), fileName || 'document.pdf');
  const tmpRes = await fetch('https://tmpfiles.org/api/v1/upload', {
    method: 'POST',
    body: formData,
  });
  const tmpJson = await tmpRes.json().catch(() => ({}));
  const rawUrl = tmpJson?.data?.url;
  if (tmpRes.ok && typeof rawUrl === 'string' && rawUrl.startsWith('https://tmpfiles.org/')) {
    return rawUrl.replace('https://tmpfiles.org/', 'https://tmpfiles.org/dl/');
  }

  throw new Error(lastError);
}

/**
 * Sends a text or document message through our server-side MetaMerged WhatsApp API proxy.
 * On native Android APK, falls back cleanly via CapacitorHttp if backend route isn't deployed yet.
 */
export async function sendWhatsAppViaApi({ number, type = 'text', message, documentUrl, fileName, apiToken = '' }) {
  const apiBase = getApiBaseUrl();
  const cleanToken = String(apiToken || '').trim();
  const res = await fetch(`${apiBase}/billing/send-whatsapp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      number,
      type,
      message,
      documentUrl,
      fileName,
      ...(cleanToken ? { apiToken: cleanToken } : {}),
    }),
  });

  if (res.status === 404 && Capacitor.isNativePlatform()) {
    const formattedPhone = normalizePhoneNumber(number);
    const qs = new URLSearchParams({
      number: formattedPhone,
      type: type === 'document' ? 'document' : 'text',
      message: String(message),
      access_token: cleanToken || '15e0504f7c08294cf521fd6803a92992',
    });
    if (type === 'document' && documentUrl) {
      qs.set('document_url', String(documentUrl));
      if (fileName) qs.set('file_name', String(fileName));
    }
    const nativeRes = await CapacitorHttp.get({
      url: `https://api.metamerged.com/api/send?${qs.toString()}`,
    });
    const parsed = typeof nativeRes.data === 'string' ? (() => { try { return JSON.parse(nativeRes.data); } catch { return null; } })() : nativeRes.data;
    if (nativeRes.status >= 400 || parsed?.success === false || parsed?.status === 'error' || parsed?.error) {
      throw new Error(parsed?.message || parsed?.error || `WhatsApp API responded with HTTP ${nativeRes.status}`);
    }
    return { success: true, phone: formattedPhone, data: parsed ?? nativeRes.data };
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.error || `WhatsApp API failed with HTTP ${res.status}`);
  }

  return data;
}

/**
 * Generates an Invoice / Quotation / Receipt PDF, uploads it, and dispatches via MetaMerged WhatsApp API.
 */
export async function sendDocumentViaWhatsApp({
  doc,
  clientInfo,
  settings,
  payments = [],
  signature = null,
  elementId = null,
  onStatus = null,
}) {
  const formattedPhone = normalizePhoneNumber(clientInfo?.phone);
  if (!formattedPhone || formattedPhone.length < 10) {
    throw new Error(`Customer "${clientInfo?.name || doc?.client || ''}" does not have a valid phone number.`);
  }

  if (onStatus) onStatus(`Generating ${doc.type} PDF...`);
  const existingElement = elementId ? document.getElementById(elementId) : null;
  const { base64Data } = existingElement
    ? await renderElementToPdfBase64(existingElement)
    : await generateOffscreenDocumentPdfBase64({
        doc,
        clientInfo,
        settings,
        payments,
        signature,
      });

  if (onStatus) onStatus('Uploading PDF for WhatsApp API...');
  const publicUrl = await uploadPdfBase64({
    base64Data,
    fileName: `${doc.id}.pdf`,
  });

  if (onStatus) onStatus(`Sending ${doc.type} #${doc.id} via WhatsApp API...`);
  const businessName = settings?.businessName || 'Together Tech';
  const amountFormatted = Number(doc.amount || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  let messageText = `Hello ${clientInfo?.name || doc.client},\n\nPlease find your ${doc.type} *#${doc.id}* from *${businessName}*.\nAmount: ₹${amountFormatted}\nDate: ${doc.date}`;
  if (doc.type === 'Invoice' && doc.dueDate) {
    messageText += `\nDue Date: ${doc.dueDate}`;
  } else if (doc.type === 'Quotation' && doc.expiryDate) {
    messageText += `\nValid Until: ${doc.expiryDate}`;
  }
  messageText += `\n\nThank you for your business!`;

  const response = await sendWhatsAppViaApi({
    number: formattedPhone,
    type: 'document',
    message: messageText,
    documentUrl: publicUrl,
    fileName: `${doc.id}.pdf`,
    apiToken: settings?.whatsappApiToken,
  });

  return { success: true, publicUrl, phone: formattedPhone, response };
}

/**
 * Sends a Payment Reminder for an individual invoice or a customer's combined due balance via MetaMerged API.
 */
export async function sendPaymentReminderViaWhatsApp({
  customer,
  invoice = null,
  invoicesList = [],
  paid = 0,
  balance = 0,
  totalDue = 0,
  settings = {},
}) {
  const formattedPhone = normalizePhoneNumber(customer?.phone);
  if (!formattedPhone || formattedPhone.length < 10) {
    throw new Error(`Customer "${customer?.name || ''}" does not have a valid phone number.`);
  }

  const businessName = settings?.businessName || 'Together Tech';
  const businessPhone = settings?.phone || '+91 8608193695';
  const fmt = (v) =>
    `₹${Number(v || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  let messageText = '';

  if (invoice) {
    const dueAmount = balance > 0 ? balance : Math.max(0, Number(invoice.amount || 0) - Number(paid || 0));
    const isOverdue =
      invoice.status === 'OVERDUE' ||
      (invoice.dueDate && new Date(invoice.dueDate) < new Date() && dueAmount > 0);

    messageText =
      `Hello ${customer?.name || invoice.client},\n\n` +
      `This is a ${isOverdue ? 'gentle overdue' : 'friendly'} payment reminder from *${businessName}*.\n\n` +
      `*Invoice No:* #${invoice.id}\n` +
      `*Invoice Date:* ${invoice.date}\n` +
      (invoice.dueDate ? `*Due Date:* ${invoice.dueDate}\n` : '') +
      `*Total Amount:* ${fmt(invoice.amount)}\n` +
      (paid > 0 ? `*Paid Amount:* ${fmt(paid)}\n` : '') +
      `*Balance Due:* *${fmt(dueAmount)}*\n`;
  } else {
    const pendingLines = (invoicesList || [])
      .filter((inv) => inv.balance > 0)
      .map((inv) => `• #${inv.id}${inv.dueDate ? ` (Due: ${inv.dueDate})` : ''}: *${fmt(inv.balance)}*`)
      .join('\n');

    messageText =
      `Hello ${customer?.name || ''},\n\n` +
      `This is a friendly payment reminder from *${businessName}* regarding your pending invoice balance.\n\n` +
      (pendingLines ? `*Pending Invoices:*\n${pendingLines}\n\n` : '') +
      `*Total Outstanding Balance:* *${fmt(totalDue)}*\n`;
  }

  if (settings?.accountNum || settings?.swift) {
    messageText +=
      `\n*Bank / Payment Details:*\n` +
      (settings.accountNum ? `A/C: ${settings.accountNum}\n` : '') +
      (settings.swift ? `IFSC/SWIFT: ${settings.swift}\n` : '') +
      (settings.branch ? `Branch: ${settings.branch}\n` : '');
  }

  messageText += `\nKindly share the payment confirmation once processed. For assistance, reach us at ${businessPhone}.\nThank you!`;

  const response = await sendWhatsAppViaApi({
    number: formattedPhone,
    type: 'text',
    message: messageText,
    apiToken: settings?.whatsappApiToken,
  });

  return { success: true, phone: formattedPhone, response };
}

/**
 * Sends a polite follow-up reminder for an open Quotation via MetaMerged API.
 */
export async function sendQuotationReminderViaWhatsApp({ customer, quotation, settings = {} }) {
  const formattedPhone = normalizePhoneNumber(customer?.phone);
  if (!formattedPhone || formattedPhone.length < 10) {
    throw new Error(`Customer "${customer?.name || quotation?.client || ''}" does not have a valid phone number.`);
  }

  const businessName = settings?.businessName || 'Together Tech';
  const businessPhone = settings?.phone || '+91 8608193695';
  const amountFormatted = Number(quotation?.amount || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const messageText =
    `Hello ${customer?.name || quotation.client},\n\n` +
    `Following up on your quotation from *${businessName}*:\n\n` +
    `*Quotation No:* #${quotation.id}\n` +
    `*Estimated Total:* ₹${amountFormatted}\n` +
    `*Issued Date:* ${quotation.date}\n` +
    (quotation.expiryDate ? `*Valid Until:* ${quotation.expiryDate}\n` : '') +
    `\nPlease let us know if you would like to proceed or need any revisions. Call/WhatsApp us at ${businessPhone}.\nThank you!`;

  const response = await sendWhatsAppViaApi({
    number: formattedPhone,
    type: 'text',
    message: messageText,
    apiToken: settings?.whatsappApiToken,
  });

  return { success: true, phone: formattedPhone, response };
}
