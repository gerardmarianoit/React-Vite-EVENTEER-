// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Core Components and Pages
import Layout from './components/Layout'; 
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import EventListPage from './pages/Events/EventListPage';
import EventDetailsPage from './pages/Events/EventDetailsPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

// 🚨 Initial state starts EMPTY!
const initialEvents = []; 

function App() {
  const [user, setUser] = useState({ 
    isAuthenticated: false,
    isAdmin: false 
  });
  const [events, setEvents] = useState(initialEvents); // 🚨 CENTRAL EVENT STATE

  // --- Auth Handlers (Unchanged) ---
  const handleLogin = (role) => {
    if (role === 'admin') {
      setUser({ isAuthenticated: true, isAdmin: true });
    } else {
      setUser({ isAuthenticated: true, isAdmin: false });
    }
  };
  const handleLogout = () => {
    setUser({ isAuthenticated: false, isAdmin: false });
  };

  // --- CRUD Handlers (New: Logic moved from AdminDashboard) ---
  const handleAddEvent = (formData) => {
      const newEvent = { 
          ...formData, 
          id: Date.now(), 
          volunteers: 0, 
          status: 'Active',
          details: 'A short description for this event.', // Add basic detail
          joined: false // User event state
      };
      setEvents(prevEvents => [...prevEvents, newEvent]);
  };
  const handleEditEvent = (updatedEvent) => {
      setEvents(prevEvents => prevEvents.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };
  const handleDeleteEvent = (id) => { 
      if (window.confirm('Confirm delete?')) {
          setEvents(prevEvents => prevEvents.filter(e => e.id !== id));
      }
  };
  
  // --- User Action Handler ---
  // Placeholder for user joining an event.
  const handleJoinEvent = (eventId) => {
      setEvents(prevEvents => prevEvents.map(e => 
          e.id === eventId 
              ? { ...e, joined: true, volunteers: e.volunteers + 1 } 
              : e
      ));
  };


  // Function to wrap protected routes
  const ProtectedRoute = ({ element, requiredRole }) => {
    const isAuthorized = user.isAuthenticated && (requiredRole !== 'admin' || user.isAdmin);
    if (!isAuthorized) {
        return <LandingPage />;
    }
    return element;
  };

  return (
    <Router>
      <Layout user={user} handleLogout={handleLogout}> 
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage handleLogin={handleLogin} />} /> 
          <Route path="/register" element={<RegisterPage />} />
          
          {/* User Routes (Show all created events) */}
          <Route 
            path="/events" 
            element={<EventListPage events={events} />} 
          />
          <Route 
            path="/events/:id" 
            element={<EventDetailsPage events={events} handleJoinEvent={handleJoinEvent} user={user} />} 
          />

          {/* Protected Admin Route */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute 
                element={
                  <AdminDashboard 
                    events={events} 
                    handleAddEvent={handleAddEvent} 
                    handleEditEvent={handleEditEvent} 
                    handleDeleteEvent={handleDeleteEvent} 
                  />
                } 
                requiredRole="admin" 
              />} 
          />
          
          {/* Protected User Route (Show joined events) */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute 
                element={<UserDashboard events={events} />} 
                requiredRole="user" 
              />} 
          />

          {/* Fallback 404 Route */}
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;