import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider }    from './context/AuthContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import ProtectedRoute      from './components/ProtectedRoute.jsx';
import Navbar              from './components/Navbar.jsx';
import HandScrollControl   from './components/HandScrollControl.jsx';
import Home                from './pages/Home.jsx';
import Login               from './pages/admin/Login.jsx';
import Dashboard           from './pages/admin/Dashboard.jsx';

export default function App() {
  return (
    <LanguageProvider>
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--surface)',
              color: 'var(--txt)',
              border: '1px solid var(--border-hi)',
              fontFamily: 'var(--mono)',
              fontSize: '0.75rem',
            },
            success: { iconTheme: { primary: 'var(--accent)', secondary: 'var(--bg)' } },
          }}
        />
        <Routes>
          <Route path="/" element={<><Navbar /><Home /><HandScrollControl /></>} />
          <Route path="/admin" element={<Login />} />
          <Route
            path="/admin/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </LanguageProvider>
  );
}
