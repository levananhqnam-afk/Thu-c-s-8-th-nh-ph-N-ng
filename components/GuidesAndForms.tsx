
import React from 'react';
import { mockForms } from '../data/mockData';

const GuidesAndForms: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Hướng dẫn & Biểu mẫu</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Kho tài liệu, biểu mẫu, và hướng dẫn kê khai nộp thuế.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="p-4 sm:p-6 border-b dark:border-gray-700">
            <h3 className="text-xl font-semibold">Kho biểu mẫu</h3>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {mockForms.map(form => (
            <li key={form.id} className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div className="flex-grow">
                  <h4 className="font-semibold text-tax-blue dark:text-tax-yellow-light">{form.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{form.description}</p>
                </div>
                <div className="flex items-center space-x-2 mt-4 sm:mt-0 flex-shrink-0">
                  <span className={`px-2 py-1 text-xs font-bold text-white rounded ${
                    form.format === 'PDF' ? 'bg-red-500' :
                    form.format === 'Word' ? 'bg-blue-500' : 'bg-green-500'
                  }`}>
                    {form.format}
                  </span>
                  <a href={form.fileUrl} download className="px-4 py-2 text-sm font-semibold bg-tax-blue text-white rounded-md hover:bg-tax-blue-dark">
                    Tải về
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

       <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4">Hướng dẫn kê khai</h3>
            <ul className="list-disc list-inside space-y-2 text-tax-blue dark:text-tax-yellow-light">
                <li><a href="#" className="hover:underline">Hướng dẫn quyết toán thuế TNCN cho cá nhân</a></li>
                <li><a href="#" className="hover:underline">Hướng dẫn kê khai thuế GTGT theo quý cho hộ kinh doanh</a></li>
                <li><a href="#" className="hover:underline">Hướng dẫn nộp thuế đất phi nông nghiệp</a></li>
                <li><a href="#" className="hover:underline">Hướng dẫn đăng ký hóa đơn điện tử</a></li>
            </ul>
        </div>
    </div>
  );
};

export default GuidesAndForms;
