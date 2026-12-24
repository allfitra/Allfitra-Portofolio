import { useEffect, useState } from 'react';

import supabase from '@/utils/Database/supabase';

import { LoginForm } from './LoginForm';

const login = async (email, password) => {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
};

/** Gerbang tampilan saja. Yang benar-benar melindungi data adalah RLS di supabase/policies.sql. */
export const SupabaseGate = ({ title, children }) => {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return null;
  if (!session) return <LoginForm title={title} onLogin={login} />;

  return (
    <>
      <button type="button" className="sign-out" onClick={() => supabase.auth.signOut()}>
        Keluar
      </button>
      {children}
    </>
  );
};
