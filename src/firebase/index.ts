
'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { useMemo } from 'react';

// Re-export core modules
export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './auth/use-user';

const firebaseConfig = {
  apiKey: "AIzaSy-placeholder-key",
  authDomain: "cipherlens-mission.firebaseapp.com",
  projectId: "cipherlens-mission",
  storageBucket: "cipherlens-mission.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

/**
 * Initializes Firebase with production settings.
 * Simulations are banned. All data is stateful.
 */
export function initializeFirebase(): { app: FirebaseApp; firestore: Firestore; auth: Auth } {
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const firestore = getFirestore(app);
  const auth = getAuth(app);
  return { app, firestore, auth };
}

/**
 * Memoize Firebase references to prevent infinite render loops.
 */
export function useMemoFirebase<T>(factory: () => T, deps: any[]): T {
  return useMemo(factory, deps);
}
