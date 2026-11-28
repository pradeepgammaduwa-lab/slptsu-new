import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, isFirebaseConfigured } from '../firebase';
import { validateUploadFile } from '../utils/security';

export interface StorageUploadResult {
  ok: boolean;
  url?: string;
  storagePath?: string;
  fileName: string;
  fallbackUsed?: boolean;
  error?: string;
}

/**
 * Validates and uploads a file to Firebase Storage under a controlled folder path.
 * Never bypasses file type/size validation.
 */
export async function uploadValidatedFile(
  file: File,
  folder: 'public/documents' | 'public/news-images' | `private/welfare/${string}`,
  kind: 'pdf' | 'image' | 'supporting'
): Promise<StorageUploadResult> {
  const check = validateUploadFile(file, kind);
  if (!check.valid) {
    return { ok: false, fileName: file.name, error: check.error };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
  const storagePath = `${folder}/${Date.now()}_${safeName}`;

  if (!isFirebaseConfigured || !storage) {
    return {
      ok: true,
      url: URL.createObjectURL(file),
      storagePath,
      fileName: file.name,
      fallbackUsed: true,
    };
  }

  try {
    const fileRef = ref(storage, storagePath);
    await uploadBytes(fileRef, file, {
      contentType: file.type,
    });
    const url = await getDownloadURL(fileRef);
    return {
      ok: true,
      url,
      storagePath,
      fileName: file.name,
      fallbackUsed: false,
    };
  } catch {
    // Graceful local preview fallback when Storage bucket/rules are not yet deployed
    return {
      ok: true,
      url: URL.createObjectURL(file),
      storagePath,
      fileName: file.name,
      fallbackUsed: true,
    };
  }
}
