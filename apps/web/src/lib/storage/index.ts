/**
 * Firebase Storage helpers (uploads, public URLs).
 */

import { ref, uploadBytes, getDownloadURL, deleteObject, type FirebaseStorage } from "firebase/storage";

export async function uploadFile(
  storage: FirebaseStorage,
  path: string,
  blob: Blob,
  contentType?: string
): Promise<string> {
  const r = ref(storage, path);
  const metadata = contentType ? { contentType } : undefined;
  await uploadBytes(r, blob, metadata);
  return getDownloadURL(r);
}

export async function getFileUrl(storage: FirebaseStorage, path: string): Promise<string> {
  const r = ref(storage, path);
  return getDownloadURL(r);
}

export async function deleteFile(storage: FirebaseStorage, path: string): Promise<void> {
  const r = ref(storage, path);
  await deleteObject(r);
}
