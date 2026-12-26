import { Capacitor } from '@capacitor/core';
import { Contacts } from '@capacitor-community/contacts';
import { normalizePhoneNumber } from './whatsappApi';

/**
 * Checks whether the app is running inside a native mobile Capacitor container (Android/iOS APK).
 */
export function isNativeMobileApp() {
  return typeof window !== 'undefined' && Capacitor.isNativePlatform();
}

/**
 * Checks whether the browser supports the Web Contact Picker API (Android Chrome / PWA).
 */
export function supportsNativeContactPicker() {
  return (
    typeof navigator !== 'undefined' &&
    'contacts' in navigator &&
    typeof navigator.contacts?.select === 'function' &&
    typeof window !== 'undefined' &&
    'ContactsManager' in window
  );
}

/**
 * Formats an address object from either Capacitor Contacts or Web Contact Picker API.
 */
function formatContactAddress(addr) {
  if (!addr) return '';
  if (typeof addr === 'string') return addr.trim();
  const parts = [
    ...(Array.isArray(addr.addressLine) ? addr.addressLine : []),
    addr.street,
    addr.neighborhood,
    addr.city,
    addr.region,
    addr.postalCode || addr.postcode,
    addr.country,
  ].filter(Boolean);
  return parts.join(', ').trim();
}

/**
 * Maps a Capacitor Contacts payload to a customer-ready record.
 */
function mapNativeContactPayload(contact) {
  const name =
    String(contact?.name?.display || '').trim() ||
    [contact?.name?.given, contact?.name?.middle, contact?.name?.family].filter(Boolean).join(' ').trim();
  const phone = String(contact?.phones?.[0]?.number || '').trim();
  const email = String(contact?.emails?.[0]?.address || '').trim();
  const address = formatContactAddress(contact?.postalAddresses?.[0]);

  return {
    name: name || phone || 'Unnamed Contact',
    phone,
    email,
    address,
  };
}

/**
 * Requests Android/iOS Contacts permission and imports contacts saved on the user's phone.
 */
export async function syncAllNativePhoneContacts() {
  if (!isNativeMobileApp()) {
    throw new Error('Native phone contacts sync is only available in the installed mobile app.');
  }

  let perm = await Contacts.checkPermissions();
  if (perm.contacts !== 'granted') {
    perm = await Contacts.requestPermissions();
  }
  if (perm.contacts !== 'granted') {
    throw new Error('Contacts permission was denied. Please allow Contacts permission in App Settings.');
  }

  const res = await Contacts.getContacts({
    projection: {
      name: true,
      phones: true,
      emails: true,
      postalAddresses: true,
    },
  });

  return (res?.contacts || [])
    .map(mapNativeContactPayload)
    .filter((c) => c.phone && c.phone.replace(/\D/g, '').length >= 7);
}

/**
 * Opens native mobile contact picker or Web Contact Picker depending on platform.
 */
export async function pickDeviceContacts() {
  if (isNativeMobileApp()) {
    let perm = await Contacts.checkPermissions();
    if (perm.contacts !== 'granted') {
      perm = await Contacts.requestPermissions();
    }
    if (perm.contacts !== 'granted') {
      throw new Error('Contacts permission is required to pick a phone contact.');
    }
    const result = await Contacts.pickContact({
      projection: {
        name: true,
        phones: true,
        emails: true,
        postalAddresses: true,
      },
    });
    return result?.contact ? [mapNativeContactPayload(result.contact)] : [];
  }

  if (!supportsNativeContactPicker()) {
    throw new Error('Native Contact Picker is not supported on this browser.');
  }

  let properties = ['name', 'tel'];
  if (typeof navigator.contacts.getProperties === 'function') {
    const supported = await navigator.contacts.getProperties();
    properties = ['name', 'tel', 'email', 'address'].filter((p) => supported.includes(p));
    if (properties.length === 0) properties = ['name', 'tel'];
  }

  const selected = await navigator.contacts.select(properties, { multiple: true });
  return (selected || [])
    .map((contact) => {
      const name = String(contact.name?.[0] || '').trim();
      const phone = String(contact.tel?.[0] || '').trim();
      const email = String(contact.email?.[0] || '').trim();
      const address = formatContactAddress(contact.address?.[0]);
      return {
        name: name || phone || 'Unnamed Contact',
        phone,
        email,
        address,
      };
    })
    .filter((c) => c.name || c.phone);
}

/**
 * Parses a standard .vcf (vCard) file exported from iOS, Android, or Google Contacts.
 */
export function parseVCardText(rawText) {
  const unfolded = String(rawText || '').replace(/\r?\n[ \t]/g, '');
  const blocks = unfolded.split(/END:VCARD/i);
  const contacts = [];

  for (const block of blocks) {
    if (!/BEGIN:VCARD/i.test(block)) continue;
    const lines = block.split(/\r?\n/);

    let fn = '';
    let nName = '';
    let tel = '';
    let email = '';
    let address = '';

    for (const line of lines) {
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;
      const keyPart = line.slice(0, colonIdx).toUpperCase();
      const val = line.slice(colonIdx + 1).trim();
      if (!val) continue;

      const baseKey = keyPart.split(';')[0];
      if (baseKey === 'FN' && !fn) {
        fn = val;
      } else if (baseKey === 'N' && !nName) {
        nName = val
          .split(';')
          .filter(Boolean)
          .reverse()
          .join(' ')
          .trim();
      } else if (baseKey === 'TEL' && !tel) {
        tel = val.replace(/^tel:/i, '').trim();
      } else if (baseKey === 'EMAIL' && !email) {
        email = val;
      } else if (baseKey === 'ADR' && !address) {
        address = val
          .split(';')
          .map((p) => p.trim())
          .filter(Boolean)
          .join(', ');
      }
    }

    const finalName = fn || nName || tel;
    if (finalName || tel) {
      contacts.push({
        name: finalName || 'Mobile Contact',
        phone: tel,
        email,
        address,
      });
    }
  }

  return contacts;
}

/**
 * Merges imported device contacts into the local customer list while skipping duplicates.
 */
export function mergeImportedContacts(existingCustomers = [], importedContacts = []) {
  const seenPhones = new Set(
    existingCustomers
      .map((c) => normalizePhoneNumber(c.phone).slice(-10))
      .filter((p) => p.length >= 7)
  );
  const seenNames = new Set(
    existingCustomers.map((c) => (c.name || '').trim().toLowerCase()).filter(Boolean)
  );

  const added = [];
  const baseTs = Date.now();

  importedContacts.forEach((contact, idx) => {
    const cleanName = String(contact.name || '').trim();
    const cleanPhone = String(contact.phone || '').trim();
    const phoneKey = normalizePhoneNumber(cleanPhone).slice(-10);
    const nameKey = cleanName.toLowerCase();

    if (phoneKey && seenPhones.has(phoneKey)) return;
    if (!phoneKey && nameKey && seenNames.has(nameKey)) return;

    if (phoneKey) seenPhones.add(phoneKey);
    if (nameKey) seenNames.add(nameKey);

    added.push({
      id: `CUST-${String(baseTs + idx).slice(-6)}-${idx}`,
      name: cleanName || cleanPhone,
      gstin: '',
      email: contact.email || '',
      phone: cleanPhone,
      address: contact.address || '',
      status: 'ACTIVE',
      spend: 0,
      tier: 'Mobile Contact',
    });
  });

  return {
    nextCustomers: [...existingCustomers, ...added],
    addedCount: added.length,
    skippedCount: importedContacts.length - added.length,
  };
}
