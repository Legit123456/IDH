import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-mid-teal">Authenticating...</div>;
  }

  // Need strict check for admin
  if (!isAuthenticated || user?.role !== 'admin') {
    // If they aren't an admin, kick them back to public facing app (Client)
    // Note: since they are separate apps now, we can redirect strictly to localhost:5173 or let the router catch it.
    // Assuming backend login provides valid JWT. Hardcoded for testing.
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-500 font-bold p-8 text-center">
        Unrecognized Administrator. Please Authenticate. <br/>
        (Redirecting to public login...)
      </div>
    );
  }

  return <Outlet />;
};

export default AdminRoute;
