'use client';

import React, { ReactNode } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { FirebaseProvider } from './provider';

const firebaseConfig = {
  apiKey: "AIzaSy-placeholder-key",
  authDomain: "cipherlens-mission.firebaseapp.com",
  projectId: "cipherlens-mission",
  storageBucket: "cipherlens-mission.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export const FirebaseClientProvider = ({ children }: { children: ReactNode }) => {
  return (
    <FirebaseProvider app={app} firestore={db} auth={auth}>
      {children}
    </FirebaseProvider>
  );
};
