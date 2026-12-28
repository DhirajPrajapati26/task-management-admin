import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import api from './Api/axios';
import socket from './Api/socket';
import ProtectedRoute from './Components/ProtectedRoutes';
import Login from './Pages/Authentication/Login';
import Home from './Pages/Home';
import Dashboard from './Pages/Dashboard';
import Tasks from './Pages/Tasks';
import CreateTask from './Pages/CreateTask';
import Users from './Pages/Users';
import Profile from './Pages/Profile';
import { TasksProvider } from './Context/TasksContext';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get('/auth/me');
        const currentUser = res.data.user || res.data;

        if (currentUser && currentUser.role === 'admin') {
          setUser(currentUser);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (user?._id || user?.id) {
      if (!socket.connected) {
        socket.connect();
      }
    } else {
      socket.disconnect();
    }

    return () => {
      socket.disconnect();
    };
  }, [user?._id, user?.id]);

  return (
    <BrowserRouter>
      <TasksProvider user={user}>
        <Routes>
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login onLogin={setUser} />
              )
            }
          />

          {/* Protected Admin Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <Home user={user} onLogout={() => setUser(null)} />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="create-task" element={<CreateTask />} />
            <Route path="users" element={<Users />} />
            <Route
              path="profile"
              element={<Profile user={user} onUpdateUser={setUser} />}
            />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </TasksProvider>
    </BrowserRouter>
  );
}

export default App;