import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import News from './components/News';
import Media from './components/Media';
import Announcements from './components/Announcements';
import AiConsultant from './components/AiConsultant';
import GuidesAndForms from './components/GuidesAndForms';
import Contact from './components/Contact';
import About from './components/About';
import Login from './components/Login';
import Profile from './components/Profile';
import ProtectedRoute from './components/common/ProtectedRoute';
import NewsDetail from './components/NewsDetail';

// Định nghĩa kiểu cho Context
interface ThemeContextType {
  theme: string;
  toggleTheme: () => void;
}

// Tạo Theme Context
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Custom hook để sử dụng ThemeContext
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};


function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ToastProvider>
        <AuthProvider>
          <HashRouter>
            <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
              <Header />
              <main className="flex-grow container mx-auto px-4 py-8">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/tin-tuc" element={<News />} />
                  <Route path="/tin-tuc/:articleId" element={<NewsDetail />} />
                  <Route path="/video-hinh-anh" element={<Media />} />
                  <Route path="/thong-bao" element={<Announcements />} />
                  <Route path="/ai-tu-van" element={<AiConsultant />} />
                  <Route path="/huong-dan-bieu-mau" element={<GuidesAndForms />} />
                  <Route path="/lien-he" element={<Contact />} />
                  <Route path="/gioi-thieu" element={<About />} />
                  <Route path="/dang-nhap" element={<Login />} />
                  <Route 
                    path="/ho-so" 
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    } 
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          </HashRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeContext.Provider>
  );
}

export default App;