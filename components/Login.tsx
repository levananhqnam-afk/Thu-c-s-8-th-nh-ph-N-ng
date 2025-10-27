import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Card from './common/Card';
import LoadingSpinner from './common/LoadingSpinner';
import { mockUserAuth } from '../data/mockData';

const Login: React.FC = () => {
  const [taxId, setTaxId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(taxId, password);

    setIsLoading(false);

    if (success) {
      navigate('/ho-so');
    } else {
      setError('Mã số thuế hoặc mật khẩu không chính xác.');
    }
  };

  return (
    <div className="flex justify-center items-center py-12">
      <Card className="w-full max-w-md">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-tax-blue-dark dark:text-tax-yellow">Đăng nhập tài khoản</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Dành cho người nộp thuế.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="taxId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Mã số thuế
              </label>
              <input
                type="text"
                id="taxId"
                value={taxId}
                onChange={(e) => setTaxId(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-tax-blue focus:border-tax-blue"
                required
                placeholder="Nhập mã số thuế của bạn"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Mật khẩu
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-tax-blue focus:border-tax-blue"
                required
                placeholder="••••••••"
              />
            </div>
            
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 bg-tax-blue text-white font-semibold rounded-md shadow-sm hover:bg-tax-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tax-blue disabled:bg-gray-400"
              >
                {isLoading ? <LoadingSpinner /> : 'Đăng nhập'}
              </button>
            </div>
          </form>
          <div className="text-center mt-4">
            <p className="text-xs text-gray-500">
                Tài khoản demo: MST: <span className="font-semibold">{mockUserAuth.taxId}</span> | Mật khẩu: <span className="font-semibold">{mockUserAuth.password}</span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Login;