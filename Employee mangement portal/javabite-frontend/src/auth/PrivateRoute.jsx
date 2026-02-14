import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  console.log("PrivateRoute - User:", user, "Loading:", loading);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!user) {
    console.log("No user found, redirecting to login");
    return <Navigate to="/login" replace />;
  }
  
  if (roles && !roles.includes(user.role)) {
    console.log(`User role ${user.role} not in required roles: ${roles}`);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;