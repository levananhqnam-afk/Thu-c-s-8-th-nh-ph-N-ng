import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../App';
import { useAuth } from '../contexts/AuthContext';


const navigationLinks = [
  { name: 'Trang chủ', path: '/' },
  { name: 'Tin tức', path: '/tin-tuc' },
  { name: 'Video & Hình ảnh', path: '/video-hinh-anh' },
  { name: 'Thông báo', path: '/thong-bao' },
  { name: 'AI Tư vấn', path: '/ai-tu-van' },
  { name: 'Hướng dẫn & Biểu mẫu', path: '/huong-dan-bieu-mau' },
  { name: 'Giới thiệu', path: '/gioi-thieu' },
  { name: 'Liên hệ', path: '/lien-he' },
];

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="flex items-center space-x-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Seal_of_the_General_Department_of_Taxation_of_Vietnam.svg" alt="Logo Ngành Thuế" className="h-12 w-12" />
            <div>
              <h1 className="text-sm md:text-lg font-bold text-tax-blue dark:text-tax-yellow">THUẾ CƠ SỞ 8 ĐÀ NẴNG</h1>
              <p className="hidden md:block text-xs text-gray-500 dark:text-gray-400 italic">Minh bạch – Chính xác – Đồng hành cùng người nộp thuế</p>
            </div>
          </Link>
          <div className="flex items-center space-x-2 md:space-x-4">
            {currentUser ? (
              <div className="flex items-center space-x-2">
                 <NavLink to="/ho-so" className="hidden sm:block text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-tax-blue dark:hover:text-tax-yellow">
                  Chào, {currentUser.name}
                </NavLink>
                <button onClick={handleLogout} className="px-3 py-1.5 border border-red-500 text-red-500 rounded-full text-sm hover:bg-red-500 hover:text-white transition-colors">
                  Đăng xuất
                </button>
              </div>
            ) : (
               <NavLink to="/dang-nhap" className="px-3 py-1.5 border border-tax-blue text-tax-blue dark:border-tax-yellow dark:text-tax-yellow rounded-full text-sm hover:bg-tax-blue hover:text-white dark:hover:bg-tax-yellow dark:hover:text-tax-blue-dark transition-colors">
                  Đăng nhập
                </NavLink>
            )}
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              {theme === 'dark' ? 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 5.05A1 1 0 003.636 6.464l.707.707a1 1 0 001.414-1.414l-.707-.707zM3 11a1 1 0 100-2H2a1 1 0 100 2h1zM6.464 14.95l.707-.707a1 1 0 111.414 1.414l-.707.707a1 1 0 01-1.414-1.414z" /></svg> : 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg> 
              }
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
            </button>
          </div>
        </div>

        {/* Navigation bar */}
        <nav className={`lg:flex lg:justify-center lg:items-center lg:py-2 ${isMenuOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col lg:flex-row lg:space-x-2 space-y-2 lg:space-y-0 py-4 lg:py-0">
            {navigationLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => 
                    `block px-4 py-2 rounded-md text-sm font-semibold transition-colors ${isActive 
                      ? 'bg-tax-blue text-white' 
                      : 'hover:bg-tax-blue-light dark:hover:bg-gray-700'
                  }`}
                  onClick={() => setIsMenuOpen(false)} // Close menu on click
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;