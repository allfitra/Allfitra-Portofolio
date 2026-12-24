import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';

import { app } from '@/database/firebase';

import { LoginForm } from './LoginForm';

const auth = getAuth(app);

/** Gerbang tampilan saja. Yang benar-benar melindungi data adalah firestore.rules. */
export const FirebaseGate = ({ title, children }) => {
  const [user, setUser] = useState(undefined);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) return null;
  if (!user) {
    return (
      <LoginForm
        title={title}
        onLogin={(email, password) => signInWithEmailAndPassword(auth, email, password)}
      />
    );
  }

  return (
    <>
      <button type="button" className="sign-out" onClick={() => signOut(auth)}>
        Keluar
      </button>
      {children}
    </>
  );
};
