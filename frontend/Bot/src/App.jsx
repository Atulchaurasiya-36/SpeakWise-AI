import {  Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./component/LandingPage";
import Register from "./component/Register";
import Login from "./component/Login";
import Bot from "./component/Bot";
import ProtectedRoute from "./component/ProtectedRoute";
function App() {
  return (
    
      <Routes>
         <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Route - Wrap Bot with ProtectedRoute */}
        <Route 
          path="/bot" 
          element={
            <ProtectedRoute>
              <Bot />
            </ProtectedRoute>
          } 
        />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    
  );
}

export default App;