
import React from 'react';
import { Link } from 'react-router-dom';
import Card from './common/Card';
import { mockNews, mockAnnouncements } from '../data/mockData';

const Home: React.FC = () => {
  const latestNews = mockNews.slice(0, 3);
  const importantAnnouncements = mockAnnouncements.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-lg overflow-hidden h-64 md:h-80 flex items-center justify-center text-white text-center p-4 bg-gradient-to-r from-tax-blue to-tax-blue-dark">
        <img src="https://picsum.photos/seed/danang/1200/400" alt="Cầu Rồng Đà Nẵng" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Cổng thông tin điện tử</h2>
          <p className="text-xl md:text-2xl mt-2 font-light">Thuế cơ sở 8 - Thành phố Đà Nẵng</p>
          <Link to="/ai-tu-van" className="mt-6 inline-block bg-tax-yellow text-tax-blue-dark font-bold py-3 px-6 rounded-full hover:bg-tax-yellow-dark transition-transform hover:scale-105">
            Trò chuyện với AI tư vấn thuế
          </Link>
        </div>
      </section>

      {/* Tin tức nổi bật */}
      <section>
        <h3 className="text-2xl font-bold mb-6 text-tax-blue-dark dark:text-tax-yellow">Tin tức mới nhất</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestNews.map((article) => (
            <Card key={article.id}>
              <img src={article.imageUrl} alt={article.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <span className="text-xs font-semibold text-tax-blue dark:text-tax-yellow-light bg-tax-blue-light dark:bg-gray-700 px-2 py-1 rounded-full">{article.category}</span>
                <h4 className="font-bold mt-2 h-12">{article.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 h-16 overflow-hidden">{article.summary}</p>
                <Link to="/tin-tuc" className="text-sm font-semibold text-tax-blue dark:text-tax-yellow hover:underline mt-4 inline-block">Đọc thêm &rarr;</Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Thông báo và Hỗ trợ */}
      <section className="grid md:grid-cols-2 gap-8">
        <div>
            <h3 className="text-2xl font-bold mb-6 text-tax-blue-dark dark:text-tax-yellow">Thông báo quan trọng</h3>
            <div className="space-y-4">
            {importantAnnouncements.map(ann => (
                <div key={ann.id} className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow">
                    <div className="flex justify-between items-start">
                        <h4 className="font-semibold">{ann.title}</h4>
                        <span className="text-xs text-white bg-red-500 px-2 py-1 rounded-full whitespace-nowrap">{ann.type}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{ann.date}</p>
                </div>
            ))}
            <Link to="/thong-bao" className="text-sm font-semibold text-tax-blue dark:text-tax-yellow hover:underline mt-4 inline-block">Xem tất cả thông báo &rarr;</Link>
            </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-6 text-tax-blue-dark dark:text-tax-yellow">Hỗ trợ nhanh</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/huong-dan-bieu-mau" className="p-6 text-center bg-tax-blue-light dark:bg-gray-800 rounded-lg hover:bg-tax-blue/20 dark:hover:bg-gray-700 transition-colors">
              <span className="text-4xl">📄</span>
              <p className="font-semibold mt-2">Biểu mẫu & Tờ khai</p>
            </Link>
            <Link to="/ai-tu-van" className="p-6 text-center bg-tax-blue-light dark:bg-gray-800 rounded-lg hover:bg-tax-blue/20 dark:hover:bg-gray-700 transition-colors">
              <span className="text-4xl">🤖</span>
              <p className="font-semibold mt-2">AI Tư vấn</p>
            </Link>
            <Link to="/lien-he" className="p-6 text-center bg-tax-blue-light dark:bg-gray-800 rounded-lg hover:bg-tax-blue/20 dark:hover:bg-gray-700 transition-colors">
              <span className="text-4xl">📞</span>
              <p className="font-semibold mt-2">Liên hệ</p>
            </Link>
            <Link to="/gioi-thieu" className="p-6 text-center bg-tax-blue-light dark:bg-gray-800 rounded-lg hover:bg-tax-blue/20 dark:hover:bg-gray-700 transition-colors">
              <span className="text-4xl">🏢</span>
              <p className="font-semibold mt-2">Về chúng tôi</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
