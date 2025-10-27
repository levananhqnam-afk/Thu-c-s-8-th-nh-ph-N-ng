import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from './common/Card';
import { mockNews } from '../data/mockData';
import type { NewsArticle } from '../types';

const categories = ['Tất cả', 'Chính sách thuế', 'Hỗ trợ người nộp thuế', 'Câu chuyện ngành thuế', 'Tin thuế mới nhất'];

// Helper component to render a file attachment link with a type-specific icon
const FileAttachmentLink: React.FC<{ url: string }> = ({ url }) => {
  const getFileIcon = (filename: string) => {
    const extension = filename.split('.').pop()?.toLowerCase();
    let iconColor = 'text-gray-500 dark:text-gray-400';

    switch (extension) {
      case 'pdf':
        iconColor = 'text-red-500';
        break;
      case 'doc':
      case 'docx':
        iconColor = 'text-blue-500';
        break;
      case 'xls':
      case 'xlsx':
        iconColor = 'text-green-500';
        break;
    }

    return (
      <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${iconColor} flex-shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  };

  const filename = url.split('/').pop() || url;

  return (
    <a
      href={url}
      download
      className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-4 flex items-center space-x-2 group"
      onClick={(e) => {
        e.preventDefault();
        alert(`Đang tải xuống: ${filename}`);
      }}
    >
      {getFileIcon(filename)}
      <span className="truncate group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">{filename}</span>
    </a>
  );
};


const News: React.FC = () => {
  const [articles] = useState<NewsArticle[]>(mockNews);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  // Debounce search query to avoid excessive re-renders on every keystroke
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300); // 300ms delay before updating the filter

    return () => {
      clearTimeout(timerId);
    };
  }, [searchQuery]);


  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'Tất cả' || article.category === selectedCategory;
    const debouncedQuery = debouncedSearchQuery.toLowerCase().trim();
    
    if (debouncedQuery === '') {
        return matchesCategory;
    }

    const matchesSearch = article.title.toLowerCase().includes(debouncedQuery) ||
                          article.summary.toLowerCase().includes(debouncedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Tin tức & Sự kiện</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Cập nhật thông tin mới nhất về chính sách thuế và hoạt động của ngành.</p>
      </div>
      
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ease-in-out transform hover:scale-105 ${
              selectedCategory === category
                ? 'bg-tax-blue text-white shadow-lg'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-tax-blue-light dark:hover:bg-gray-600 shadow-sm'
            }`}
          >
            {category}
          </button>
        ))}
      </div>


      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Tìm kiếm theo tiêu đề hoặc nội dung..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-12 py-3 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-tax-blue focus:outline-none transition-shadow"
            aria-label="Tìm kiếm tin tức"
          />
          {searchQuery && (
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-tax-blue dark:focus:ring-offset-gray-800"
                aria-label="Clear search"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="flex flex-col">
              <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover"/>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                  <span>{article.date}</span>
                  <span className="font-semibold text-tax-blue dark:text-tax-yellow-light bg-tax-blue-light dark:bg-gray-700 px-2 py-1 rounded-full">{article.category}</span>
                </div>
                <h3 className="text-lg font-bold mt-2 flex-grow">{article.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 mb-4">{article.summary}</p>
                 {article.attachment && <FileAttachmentLink url={article.attachment} />}
                <Link to={`/tin-tuc/${article.id}`} className="mt-auto block w-full text-center py-2 px-4 rounded-md font-semibold bg-tax-blue text-white hover:bg-tax-blue-dark transition-colors">
                  Xem chi tiết
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-gray-500 dark:text-gray-400">Không tìm thấy bài viết nào phù hợp.</p>
        </div>
      )}
    </div>
  );
};

export default News;