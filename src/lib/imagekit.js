export const isImageKitConfigured = Boolean(
  process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY
);

/**
 * Upload a client-selected File to ImageKit using short-lived server auth params.
 * @param {File} file
 * @param {string} folder
 * @returns {Promise<{ url: string, fileId: string, name: string }>}
 */
export async function uploadToImageKit(file, folder = '/eyzora/prescriptions') {
  if (!file) {
    throw new Error('No file provided for upload.');
  }

  const authRes = await fetch('/api/imagekit-auth', { cache: 'no-store' });
  if (!authRes.ok) {
    const errBody = await authRes.json().catch(() => ({}));
    throw new Error(errBody.error || 'Failed to get ImageKit upload signature.');
  }

  const { token, expire, signature, publicKey } = await authRes.json();

  const formData = new FormData();
  formData.append('file', file);
  formData.append('fileName', file.name || `rx-${Date.now()}`);
  formData.append('publicKey', publicKey);
  formData.append('signature', signature);
  formData.append('expire', String(expire));
  formData.append('token', token);
  formData.append('folder', folder);

  const uploadRes = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    body: formData,
  });

  if (!uploadRes.ok) {
    const uploadErr = await uploadRes.json().catch(() => ({}));
    throw new Error(uploadErr.message || 'ImageKit upload failed.');
  }

  const data = await uploadRes.json();
  return {
    url: data.url,
    fileId: data.fileId,
    name: data.name || file.name,
  };
}
