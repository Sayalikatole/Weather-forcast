import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Avatar,
  TextField,
  Button,
  Card,
  CardContent,
  Divider,
  Alert,
  Snackbar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Person,
  Email,
  Edit,
  Save,
  Cancel,
  Settings,
  Security,
  Notifications,
  TaskAlt,
  DateRange
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { currentUser, updateEmail, updatePassword } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    displayName: currentUser?.displayName || '',
    email: currentUser?.email || '',
    bio: 'Passionate task manager and productivity enthusiast.',
    location: 'New York, USA',
    joinDate: 'September 2025'
  });
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleProfileUpdate = async () => {
    try {
      setError('');
      // Here you would typically update the user profile in your database
      // For now, we'll just update the local state
      setEditMode(false);
      setSuccess('Profile updated successfully!');
    } catch (error) {
      setError('Failed to update profile');
    }
  };

  const handlePasswordChange = async () => {
    if (passwords.new !== passwords.confirm) {
      setError('New passwords do not match');
      return;
    }

    if (passwords.new.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setError('');
      await updatePassword(passwords.new);
      setPasswords({ current: '', new: '', confirm: '' });
      setSuccess('Password updated successfully!');
    } catch (error) {
      setError('Failed to update password');
    }
  };

  const userStats = [
    { label: 'Total Tasks', value: '24', icon: <TaskAlt color="primary" /> },
    { label: 'Completed', value: '18', icon: <TaskAlt color="success" /> },
    { label: 'Active Days', value: '45', icon: <DateRange color="info" /> },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
          Profile Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your account information and preferences
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Overview */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main',
                fontSize: '3rem'
              }}
            >
              {profileData.displayName?.charAt(0)?.toUpperCase() || 
               profileData.email?.charAt(0)?.toUpperCase()}
            </Avatar>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              {profileData.displayName || 'User'}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {profileData.email}
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {profileData.bio}
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                📍 {profileData.location}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                📅 Joined {profileData.joinDate}
              </Typography>
            </Box>
          </Paper>

          {/* User Stats */}
          <Paper sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Your Stats
            </Typography>
            <List>
              {userStats.map((stat, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemIcon>{stat.icon}</ListItemIcon>
                  <ListItemText
                    primary={stat.label}
                    secondary={stat.value}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Profile Settings */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">
                Personal Information
              </Typography>
              {!editMode ? (
                <Button
                  startIcon={<Edit />}
                  variant="outlined"
                  onClick={() => setEditMode(true)}
                >
                  Edit Profile
                </Button>
              ) : (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    startIcon={<Save />}
                    variant="contained"
                    onClick={handleProfileUpdate}
                  >
                    Save
                  </Button>
                  <Button
                    startIcon={<Cancel />}
                    variant="outlined"
                    onClick={() => setEditMode(false)}
                  >
                    Cancel
                  </Button>
                </Box>
              )}
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Display Name"
                  value={profileData.displayName}
                  onChange={(e) => setProfileData({ ...profileData, displayName: e.target.value })}
                  disabled={!editMode}
                  InputProps={{
                    startAdornment: <Person sx={{ mr: 1, color: 'text.secondary' }} />
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  disabled={!editMode}
                  InputProps={{
                    startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Bio"
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  disabled={!editMode}
                  multiline
                  rows={3}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Location"
                  value={profileData.location}
                  onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                  disabled={!editMode}
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Security Settings */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Security Settings
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Change Password
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Current Password"
                  type="password"
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="New Password"
                  type="password"
                  value={passwords.new}
                  onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Confirm New Password"
                  type="password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handlePasswordChange}
                  disabled={!passwords.current || !passwords.new || !passwords.confirm}
                >
                  Update Password
                </Button>
              </Grid>
            </Grid>
          </Paper>

          {/* Account Settings */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Account Settings
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Notifications color="primary" sx={{ mr: 2 }} />
                      <Typography variant="subtitle1" fontWeight="bold">
                        Notifications
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Manage your email and push notifications
                    </Typography>
                    <Button size="small" sx={{ mt: 2 }}>
                      Configure
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Security color="primary" sx={{ mr: 2 }} />
                      <Typography variant="subtitle1" fontWeight="bold">
                        Privacy
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Control your privacy and data settings
                    </Typography>
                    <Button size="small" sx={{ mt: 2 }}>
                      Manage
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Success/Error Snackbars */}
      <Snackbar
        open={!!success}
        autoHideDuration={6000}
        onClose={() => setSuccess('')}
      >
        <Alert onClose={() => setSuccess('')} severity="success">
          {success}
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError('')}
      >
        <Alert onClose={() => setError('')} severity="error">
          {error}
        </Alert>
      </Snackbar>
    </Container>
  );
}