import React, { createContext, useContext, useEffect, useState } from 'react';

// Import based on environment - use mock for demo, real Firebase for production
const USE_MOCK_AUTH = true; // Set to false when you have real Firebase config

let auth, authFunctions;

if (USE_MOCK_AUTH) {
  // Use mock authentication
  const mockAuth = await import('../services/mockAuth');
  auth = mockAuth.mockAuth;
  authFunctions = {
    signInWithEmailAndPassword: auth.signInWithEmailAndPassword.bind(auth),
    createUserWithEmailAndPassword: auth.createUserWithEmailAndPassword.bind(auth),
    signOut: auth.signOut.bind(auth),
    onAuthStateChanged: auth.onAuthStateChanged.bind(auth),
    updateProfile: mockAuth.updateProfile
  };
} else {
  // Use real Firebase authentication
  const firebaseAuth = await import('firebase/auth');
  const firebaseApp = await import('../services/firebase');
  auth = firebaseApp.auth;
  authFunctions = {
    signInWithEmailAndPassword: firebaseAuth.signInWithEmailAndPassword,
    createUserWithEmailAndPassword: firebaseAuth.createUserWithEmailAndPassword,
    signOut: firebaseAuth.signOut,
    onAuthStateChanged: firebaseAuth.onAuthStateChanged,
    updateProfile: firebaseAuth.updateProfile
  };
}

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  function signup(email, password, displayName) {
    if (USE_MOCK_AUTH) {
      return authFunctions.createUserWithEmailAndPassword(email, password)
        .then((result) => {
          if (displayName) {
            return authFunctions.updateProfile(result.user, {
              displayName: displayName
            });
          }
        });
    } else {
      return authFunctions.createUserWithEmailAndPassword(auth, email, password)
        .then((result) => {
          if (displayName) {
            return authFunctions.updateProfile(result.user, {
              displayName: displayName
            });
          }
        });
    }
  }

  function login(email, password) {
    if (USE_MOCK_AUTH) {
      return authFunctions.signInWithEmailAndPassword(email, password);
    } else {
      return authFunctions.signInWithEmailAndPassword(auth, email, password);
    }
  }

  function logout() {
    if (USE_MOCK_AUTH) {
      return authFunctions.signOut();
    } else {
      return authFunctions.signOut(auth);
    }
  }

  function resetPassword(email) {
    if (USE_MOCK_AUTH) {
      // Mock password reset
      return Promise.resolve();
    } else {
      return auth.sendPasswordResetEmail(email);
    }
  }

  function updateEmail(email) {
    if (USE_MOCK_AUTH) {
      // Mock email update
      return Promise.resolve();
    } else {
      return currentUser.updateEmail(email);
    }
  }

  function updatePassword(password) {
    if (USE_MOCK_AUTH) {
      // Mock password update
      return Promise.resolve();
    } else {
      return currentUser.updatePassword(password);
    }
  }

  useEffect(() => {
    let unsubscribe;
    
    if (USE_MOCK_AUTH) {
      unsubscribe = authFunctions.onAuthStateChanged((user) => {
        setCurrentUser(user);
        setLoading(false);
      });
    } else {
      unsubscribe = authFunctions.onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      });
    }

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    signup,
    logout,
    resetPassword,
    updateEmail,
    updatePassword
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}