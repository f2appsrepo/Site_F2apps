/* ============================================================
   CAIXAPRÁTICA — VALIDAÇÃO DE LICENÇA LOCAL (ECC P-256)
   ============================================================
   Arquitetura 100% client-side, sem servidor e sem dados pessoais:
   - Apenas a chave PÚBLICA ECDSA (P-256) fica embutida no cliente.
   - A chave PRIVADA permanece exclusivamente com o dono da F2APPS.
   - A validação ocorre no navegador via WebCrypto (crypto.subtle.verify).
   - NOTA TRANSPARENTE: por ser uma validação 100% client-side ("boa-fé"),
     um usuário técnico pode contorná-la localmente no DevTools, mas ela
     atende 95% dos casos sem exigir backend, login ou envio de dados.
   - Persistência: salva em IndexedDB sob a chave "cp_license" contendo
     APENAS { key, activated_at, signature } — nenhum dado do orçamento.
   ============================================================ */

const LICENSE_DB_NAME = 'caixapratica-license';
const LICENSE_STORE = 'meta';
const LICENSE_KEY = 'cp_license';

// Chave pública ECDSA P-256 da F2APPS (apenas verificação; não assina chaves)
const F2APPS_PUBLIC_JWK = {
  kty: 'EC',
  crv: 'P-256',
  x: 'aUr0VtTPKXX9LdbnFS495T9fhjhfzxdS6bGqBMDLhsE',
  y: 'y0UJUjjB_EenPijXNuCuRo-Lm4QDCj8J85WLIPTxyaE',
  ext: true,
  key_ops: ['verify'],
};

function base64UrlToUint8Array(b64u) {
  const padded = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64u.length % 4)) % 4);
  const raw = atob(padded);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) {
    bytes[i] = raw.charCodeAt(i);
  }
  return bytes;
}

function openLicenseDb() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB indisponível neste navegador.'));
      return;
    }
    const req = indexedDB.open(LICENSE_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(LICENSE_STORE)) {
        db.createObjectStore(LICENSE_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Erro ao abrir IndexedDB de licença.'));
  });
}

async function readLicenseRecord() {
  const db = await openLicenseDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(LICENSE_STORE, 'readonly');
    const store = tx.objectStore(LICENSE_STORE);
    const req = store.get(LICENSE_KEY);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function writeLicenseRecord(record) {
  const db = await openLicenseDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(LICENSE_STORE, 'readwrite');
    const store = tx.objectStore(LICENSE_STORE);
    const req = store.put(record, LICENSE_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function deleteLicenseRecord() {
  const db = await openLicenseDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(LICENSE_STORE, 'readwrite');
    const store = tx.objectStore(LICENSE_STORE);
    const req = store.delete(LICENSE_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

/**
 * Verifica um token de licença no formato:
 *   F2PRO.<payload_base64url>.<signature_base64url>
 */
export async function verifyLicenseToken(rawToken) {
  if (!rawToken || typeof rawToken !== 'string') {
    return { valid: false, reason: 'Informe uma chave de licença.' };
  }

  const trimmed = rawToken.trim();
  const parts = trimmed.split('.');
  if (parts.length !== 3 || parts[0] !== 'F2PRO' || !parts[1] || !parts[2]) {
    return { valid: false, reason: 'Formato inválido. Use uma chave F2PRO válida.' };
  }

  if (!window.crypto || !window.crypto.subtle) {
    return { valid: false, reason: 'WebCrypto indisponível neste navegador.' };
  }

  try {
    const payloadPart = parts[1];
    const sigPart = parts[2];

    const publicKey = await window.crypto.subtle.importKey(
      'jwk',
      F2APPS_PUBLIC_JWK,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify']
    );

    const dataBytes = new TextEncoder().encode(`F2PRO.${payloadPart}`);
    const sigBytes = base64UrlToUint8Array(sigPart);

    const isValid = await window.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      sigBytes,
      dataBytes
    );

    if (!isValid) {
      return { valid: false, reason: 'Assinatura digital da licença inválida.' };
    }

    const decodedJson = new TextDecoder().decode(base64UrlToUint8Array(payloadPart));
    const payload = JSON.parse(decodedJson);

    return {
      valid: true,
      key: `F2PRO.${payloadPart}`,
      displayId: typeof payload.k === 'string' ? payload.k : 'PRO',
      signature: sigPart,
    };
  } catch (err) {
    console.warn('Falha ao verificar licença:', err);
    return { valid: false, reason: 'Não foi possível validar a assinatura da licença.' };
  }
}

export async function activateLicense(rawToken) {
  const result = await verifyLicenseToken(rawToken);
  if (!result.valid) {
    return result;
  }

  const record = {
    key: result.key,
    activated_at: new Date().toISOString(),
    signature: result.signature,
  };

  await writeLicenseRecord(record);
  return {
    valid: true,
    record,
    displayId: result.displayId,
  };
}

export async function getActiveLicense() {
  try {
    const record = await readLicenseRecord();
    if (!record || !record.key || !record.signature) {
      return null;
    }
    const token = `${record.key}.${record.signature}`;
    const check = await verifyLicenseToken(token);
    if (!check.valid) {
      return null;
    }
    return {
      ...record,
      displayId: check.displayId,
    };
  } catch {
    return null;
  }
}

export async function deactivateLicense() {
  try {
    await deleteLicenseRecord();
  } catch (err) {
    console.warn('Erro ao remover licença:', err);
  }
}
