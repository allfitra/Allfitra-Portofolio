import { collection, deleteField, doc, getDocs, writeBatch } from 'firebase/firestore';

import { db } from '@/database/firebase';

const PUBLIC_COLLECTIONS = ['worldCup', 'worldCupv2'];
const DOCS_PER_BATCH = 200; // maksimal 2 operasi per dokumen, batas Firestore 500

/**
 * Menghapus password dari dokumen peserta dan memindahkan kontak ke `privateContacts`
 * (hanya bisa dibaca admin). Aman dijalankan berulang kali.
 */
export const cleanParticipantData = async () => {
  let cleaned = 0;
  for (const name of PUBLIC_COLLECTIONS) {
    const snapshot = await getDocs(collection(db, name));
    const dirty = snapshot.docs.filter((d) => 'password' in d.data() || 'contact' in d.data());

    for (let i = 0; i < dirty.length; i += DOCS_PER_BATCH) {
      const batch = writeBatch(db);
      dirty.slice(i, i + DOCS_PER_BATCH).forEach((d) => {
        const { username = '', contact } = d.data();
        if (contact) batch.set(doc(db, 'privateContacts', `${name}_${d.id}`), { username, contact });
        batch.update(d.ref, { password: deleteField(), contact: deleteField() });
      });
      await batch.commit();
    }
    cleaned += dirty.length;
  }
  return cleaned;
};
