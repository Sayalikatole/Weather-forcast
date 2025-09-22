// Mock authentication service for testing without Firebase
// Replace this with real Firebase when ready

const MOCK_USERS_KEY = 'mockUsers';
const CURRENT_USER_KEY = 'currentUser';

// Simulate Firebase auth API
export const mockAuth = {
  currentUser: null,
  
  // Mock user creation
  createUserWithEmailAndPassword: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Get existing users from localStorage
        const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
        
        // Check if user already exists
        if (users.find(user => user.email === email)) {
          reject(new Error('User already exists'));
          return;
        }
        
        // Create new user
        const newUser = {
          uid: Date.now().toString(),
          email: email,
          displayName: '',
          createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
        
        // Set current user
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
        this.currentUser = newUser;
        
        resolve({ user: newUser });
      }, 1000); // Simulate network delay
    });
  },
  
  // Mock sign in
  signInWithEmailAndPassword: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
        const user = users.find(u => u.email === email);
        
        if (!user) {
          reject(new Error('User not found'));
          return;
        }
        
        // Set current user
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        this.currentUser = user;
        
        resolve({ user });
      }, 1000);
    });
  },
  
  // Mock sign out
  signOut: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(CURRENT_USER_KEY);
        this.currentUser = null;
        resolve();
      }, 500);
    });
  },
  
  // Mock auth state listener
  onAuthStateChanged: (callback) => {
    // Check for existing user on load
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
      callback(this.currentUser);
    } else {
      callback(null);
    }
    
    // Return unsubscribe function
    return () => {};
  }
};

// Mock updateProfile function
export const updateProfile = async (user, profile) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Update user in localStorage
      const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
      const userIndex = users.findIndex(u => u.uid === user.uid);
      
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...profile };
        localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
        
        // Update current user
        const updatedUser = users[userIndex];
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
        mockAuth.currentUser = updatedUser;
      }
      
      resolve();
    }, 500);
  });
};

export default mockAuth;