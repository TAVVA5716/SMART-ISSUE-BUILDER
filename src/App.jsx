import { useState, useEffect } from 'react';
import './App.css';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateIssue from './pages/CreateIssue';
import Spinner from './components/Spinner';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  // Protected Route Logic:
  // If user is NOT logged in, we send them back to the Login page (Navigate to="/").
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <Router>
      <div className="app-container">
        <h1>Smart Issue Board</h1>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={!user ? <Login onSwitchToSignup={() => window.location.href = '/signup'} /> : <Navigate to="/dashboard" />} />
          <Route path="/signup" element={!user ? <Signup onSwitchToLogin={() => window.location.href = '/'} /> : <Navigate to="/dashboard" />} />

          {/* Protected Routes (Only for logged-in users) */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard user={user} />
            </ProtectedRoute>
          } />
          <Route path="/create-issue" element={
            <ProtectedRoute>
              <CreateIssue />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
