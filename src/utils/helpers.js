// Utility functions for the application

export const formatDate = (date) => {
  if (!date) return '';
  
  if (typeof date === 'string') {
    return new Date(date).toLocaleDateString();
  }
  
  return date.toLocaleDateString();
};

export const formatDateTime = (date) => {
  if (!date) return '';
  
  if (typeof date === 'string') {
    return new Date(date).toLocaleString();
  }
  
  return date.toLocaleString();
};

export const getRelativeTime = (date) => {
  if (!date) return '';
  
  const now = new Date();
  const targetDate = typeof date === 'string' ? new Date(date) : date;
  const diffInHours = Math.abs(now - targetDate) / (1000 * 60 * 60);
  
  if (diffInHours < 1) {
    return 'Just now';
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)} hours ago`;
  } else if (diffInHours < 48) {
    return 'Yesterday';
  } else {
    return Math.floor(diffInHours / 24) + ' days ago';
  }
};

export const getTaskPriorityColor = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'high':
      return '#f44336'; // red
    case 'medium':
      return '#ff9800'; // orange
    case 'low':
      return '#4caf50'; // green
    default:
      return '#9e9e9e'; // grey
  }
};

export const getTaskStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'completed':
      return '#4caf50'; // green
    case 'in-progress':
      return '#ff9800'; // orange
    case 'pending':
      return '#9e9e9e'; // grey
    default:
      return '#9e9e9e'; // grey
  }
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const generateTaskId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const sortTasksByDate = (tasks, ascending = false) => {
  return [...tasks].sort((a, b) => {
    const dateA = new Date(a.dueDate || a.createdAt);
    const dateB = new Date(b.dueDate || b.createdAt);
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

export const sortTasksByPriority = (tasks) => {
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  return [...tasks].sort((a, b) => {
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
};

export const filterTasksByStatus = (tasks, status) => {
  if (!status || status === 'all') return tasks;
  return tasks.filter(task => task.status === status);
};

export const searchTasks = (tasks, searchQuery) => {
  if (!searchQuery) return tasks;
  
  const query = searchQuery.toLowerCase();
  return tasks.filter(task => 
    task.title?.toLowerCase().includes(query) ||
    task.description?.toLowerCase().includes(query)
  );
};

export const getTaskStats = (tasks) => {
  const stats = {
    total: tasks.length,
    completed: 0,
    pending: 0,
    inProgress: 0,
    highPriority: 0,
    overdue: 0,
    dueToday: 0
  };

  const today = new Date().toISOString().split('T')[0];

  tasks.forEach(task => {
    // Status counts
    if (task.status === 'completed') stats.completed++;
    else if (task.status === 'pending') stats.pending++;
    else if (task.status === 'in-progress') stats.inProgress++;

    // Priority counts
    if (task.priority === 'high') stats.highPriority++;

    // Date-based counts
    if (task.dueDate) {
      if (task.dueDate === today) stats.dueToday++;
      if (task.dueDate < today && task.status !== 'completed') stats.overdue++;
    }
  });

  return stats;
};

// Local storage helpers
export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
};

export default {
  formatDate,
  formatDateTime,
  getRelativeTime,
  getTaskPriorityColor,
  getTaskStatusColor,
  validateEmail,
  validatePassword,
  truncateText,
  generateTaskId,
  sortTasksByDate,
  sortTasksByPriority,
  filterTasksByStatus,
  searchTasks,
  getTaskStats,
  saveToLocalStorage,
  getFromLocalStorage,
  removeFromLocalStorage
};