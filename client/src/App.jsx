import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';

const Login = () => <div className="text-center mt-10"><h2 className="text-2xl text-mid-teal font-bold">Login Page</h2></div>;
const NotFound = () => <div className="text-center mt-10"><h2 className="text-2xl text-red-500 font-bold">404 Not Found</h2></div>;

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes under normal Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
          </Route>

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      <ToastContainer position="top-right" theme="colored" autoClose={3000} />
    </AuthProvider>
  );
}

export default App;
