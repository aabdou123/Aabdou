
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';
import SearchArtisan from './pages/SearchArtisan';
import { UserRole } from './types';

export type Page = 'HOME' | 'PROFILE' | 'MESSAGES' | 'ADMIN' | 'LOGIN' | 'REGISTER' | 'SETTINGS' | 'SEARCH';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('CLIENT');

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleLogin = (role: UserRole) => {
    setIsLoggedIn(true);
    setUserRole(role);
    if (role === 'ADMIN') {
      navigate('ADMIN');
    } else {
      navigate('HOME');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'HOME': return <Home navigate={navigate} />;
      case 'SEARCH': return <SearchArtisan navigate={navigate} />;
      case 'PROFILE': return <Profile navigate={navigate} />;
      case 'MESSAGES': return <Messages />;
      case 'ADMIN': return <AdminDashboard />;
      case 'LOGIN': return <Login onLogin={handleLogin} navigate={navigate} />;
      case 'REGISTER': return <Register navigate={navigate} />;
      case 'SETTINGS': return <Settings />;
      default: return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      <Navbar 
        navigate={navigate} 
        isLoggedIn={isLoggedIn} 
        userRole={userRole}
        currentPage={currentPage}
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
};

export default App;
