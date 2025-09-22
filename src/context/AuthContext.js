import React, { createContext, useContext, useEffect, useState } from 'react';

// Mock authentication for demo purposes
// Set to false when you have real Firebase configured
const USE_MOCK_AUTH = true;

// Mock user storage
const MOCK_USERS_KEY = 'mockUsers';
const CURRENT_USER_KEY = 'currentUser';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Mock authentication functions
const mockAuth = {
  listeners: [],
  
  createUserWithEmailAndPassword(email, password, displayName) {
    console.log('Mock signup called:', email, password, displayName);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
          
          if (users.find(user => user.email === email)) {
            reject(new Error('auth/email-already-in-use'));
            return;
          }
          
          const newUser = {
            uid: Date.now().toString(),
            email: email,
            displayName: displayName || '',
            createdAt: new Date().toISOString()
          };
          
          users.push(newUser);
          localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
          
          console.log('Mock user created:', newUser);
          
          // Notify all listeners
          this.listeners.forEach(callback => callback(newUser));
          
          resolve({ user: newUser });
        } catch (error) {
          console.error('Mock signup error:', error);
          reject(error);
        }
      }, 1000);
    });
  },

  signInWithEmailAndPassword(email, password) {
    console.log('Mock login called:', email, password);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
          const user = users.find(u => u.email === email);
          
          if (!user) {
            reject(new Error('auth/user-not-found'));
            return;
          }
          
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
          console.log('Mock user signed in:', user);
          
          // Notify all listeners
          this.listeners.forEach(callback => callback(user));
          
          resolve({ user });
        } catch (error) {
          console.error('Mock login error:', error);
          reject(error);
        }
      }, 1000);
    });
  },

  signOut() {
    console.log('Mock logout called');
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(CURRENT_USER_KEY);
        console.log('Mock user signed out');
        
        // Notify all listeners
        this.listeners.forEach(callback => callback(null));
        
        resolve();
      }, 500);
    });
  },

  onAuthStateChanged(callback) {
    console.log('Mock onAuthStateChanged called with callback');
    
    // Add to listeners
    this.listeners.push(callback);
    
    // Check immediately
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        console.log('Mock auth state: user found', user);
        callback(user);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        callback(null);
      }
    } else {
      console.log('Mock auth state: no user');
      callback(null);
    }
    
    // Return unsubscribe function
    return () => {
      console.log('Mock auth listener unsubscribed');
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }
};

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  function signup(email, password, displayName) {
    console.log('Signup function called:', email, displayName);
    if (USE_MOCK_AUTH) {
      return mockAuth.createUserWithEmailAndPassword(email, password, displayName)
        .then((result) => {
          // Manually update the current user state
          console.log('Signup successful, updating currentUser state:', result.user);
          setCurrentUser(result.user);
          return result;
        });
    } else {
      // Real Firebase implementation would go here
      throw new Error('Firebase not configured. Set up Firebase or use mock auth.');
    }
  }

  function login(email, password) {
    console.log('Login function called:', email);
    if (USE_MOCK_AUTH) {
      return mockAuth.signInWithEmailAndPassword(email, password)
        .then((result) => {
          // Manually update the current user state
          console.log('Login successful, updating currentUser state:', result.user);
          setCurrentUser(result.user);
          return result;
        });
    } else {
      // Real Firebase implementation would go here
      throw new Error('Firebase not configured. Set up Firebase or use mock auth.');
    }
  }

  function logout() {
    console.log('Logout function called');
    if (USE_MOCK_AUTH) {
      return mockAuth.signOut().then(() => {
        setCurrentUser(null);
      });
    } else {
      // Real Firebase implementation would go here
      throw new Error('Firebase not configured. Set up Firebase or use mock auth.');
    }
  }

  function resetPassword(email) {
    console.log('Reset password called for:', email);
    if (USE_MOCK_AUTH) {
      return Promise.resolve();
    } else {
      return currentUser.sendPasswordResetEmail(email);
    }
  }

  function updateEmail(email) {
    console.log('Update email called:', email);
    if (USE_MOCK_AUTH) {
      return Promise.resolve();
    } else {
      return currentUser.updateEmail(email);
    }
  }

  function updatePassword(password) {
    console.log('Update password called');
    if (USE_MOCK_AUTH) {
      return Promise.resolve();
    } else {
      return currentUser.updatePassword(password);
    }
  }

  useEffect(() => {
    console.log('AuthProvider useEffect running');
    let unsubscribe;
    
    if (USE_MOCK_AUTH) {
      unsubscribe = mockAuth.onAuthStateChanged((user) => {
        console.log('Auth state changed:', user);
        setCurrentUser(user);
        setLoading(false);
      });
    } else {
      // Real Firebase implementation would go here
      setLoading(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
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

  console.log('AuthProvider render - currentUser:', currentUser, 'loading:', loading);

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}