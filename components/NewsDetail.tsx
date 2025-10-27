import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockNews } from '../data/mockData';
import Card from './common/Card';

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
      <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${iconColor} flex-shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  };

  const filename = url.split('/').pop() || url;

  return (
    <a
      href={url}
      download
      className="inline-flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors group"
      onClick={(e) => {
        e.preventDefault();
        alert(`Đang tải xuống: ${filename}`);
      }}
    >
      {getFileIcon(filename)}
      <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-tax-blue dark:group-hover:text-tax-yellow">{filename}</span>
    </a>
  );
};


const NewsDetail: React.FC = () => {
  const { articleId } = useParams<{ articleId: string }>();
  const article = mockNews.find(a => a.id === Number(articleId));

  if (!article) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold">Không tìm thấy bài viết</h2>
        <p className="text-gray-500 mt-4">Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
        <Link to="/tin-tuc" className="mt-6 inline-block bg-tax-blue text-white font-bold py-2 px-4 rounded hover:bg-tax-blue-dark">
          Quay lại trang tin tức
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
        <Link to="/tin-tuc" className="inline-flex items-center text-tax-blue dark:text-tax-yellow font-semibold hover:underline mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Quay lại trang tin tức
        </Link>
        <Card>
            <img src={article.imageUrl} alt={article.title} className="w-full h-64 object-cover rounded-t-lg" />
            <div className="p-8">
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <span>{article.date}</span>
                    <span className="font-semibold text-tax-blue dark:text-tax-yellow-light bg-tax-blue-light dark:bg-gray-700 px-2 py-1 rounded-full">{article.category}</span>
                </div>
                <h1 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow mt-4 mb-6">{article.title}</h1>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6">{article.summary}</p>
                <div className="prose dark:prose-invert max-w-none text-gray-800 dark:text-gray-200 leading-relaxed">
                    <p>{article.content}</p>
                </div>
                {article.attachment && (
                    <div className="mt-8 pt-6 border-t dark:border-gray-700">
                        <h4 className="text-lg font-semibold mb-4">Tài liệu đính kèm</h4>
                        <FileAttachmentLink url={article.attachment} />
                    </div>
                )}
            </div>
        </Card>
    </div>
  );
};

export default NewsDetail;