import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';

import AdminRoute from './components/AdminRoute';
import AdminLayout from './components/AdminLayout';
import DashboardOverview from './pages/DashboardOverview';
import ManageProjects from './pages/ManageProjects';
import OrderTable from './pages/OrderTable';
import ManageClasses from './pages/ManageClasses';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/" element={<DashboardOverview />} />
              <Route path="/projects" element={<ManageProjects />} />
              <Route path="/orders" element={<OrderTable />} />
              <Route path="/classes" element={<ManageClasses />} />
            </Route>
          </Route>
        </Routes>
      </Router>
      <ToastContainer position="top-right" theme="colored" autoClose={3000} />
    </AuthProvider>
  );
}

export default App;
