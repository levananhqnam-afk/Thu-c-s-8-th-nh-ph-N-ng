
import React from 'react';
import Card from './common/Card';

const About: React.FC = () => {
  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Giới thiệu về đơn vị</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Thuế cơ sở 8 - Đồng hành cùng sự phát triển của người nộp thuế.</p>
      </div>

      <Card>
        <div className="grid md:grid-cols-2">
            <div className="p-8">
                <h3 className="text-2xl font-bold text-tax-blue dark:text-tax-yellow-light mb-4">Chức năng & Nhiệm vụ</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Thuế cơ sở 8 thành phố Đà Nẵng là đơn vị trực thuộc Cục Thuế thành phố, có chức năng tổ chức thực hiện công tác quản lý thuế, phí, lệ phí và các khoản thu khác của ngân sách nhà nước trên địa bàn theo quy định của pháp luật.
                    <br/><br/>
                    Nhiệm vụ chính của chúng tôi bao gồm:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2 text-gray-700 dark:text-gray-300">
                    <li>Tuyên truyền, hỗ trợ, hướng dẫn người nộp thuế thực hiện nghĩa vụ.</li>
                    <li>Quản lý kê khai, tính thuế, nộp thuế và hoàn thuế.</li>
                    <li>Thực hiện công tác thanh tra, kiểm tra thuế.</li>
                    <li>Quản lý nợ và cưỡng chế nợ thuế.</li>
                </ul>
            </div>
            <div className="relative h-64 md:h-full">
                 <img src="https://picsum.photos/seed/office/600/800" alt="Văn phòng làm việc" className="absolute inset-0 w-full h-full object-cover rounded-b-lg md:rounded-r-lg md:rounded-bl-none" />
            </div>
        </div>
      </Card>

      <Card className="p-8">
        <h3 className="text-2xl font-bold text-tax-blue dark:text-tax-yellow-light mb-6 text-center">Cơ cấu tổ chức</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-tax-blue-light dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                    <span className="text-3xl">🏢</span>
                </div>
                <h4 className="font-semibold">Ban lãnh đạo</h4>
            </div>
             <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-tax-blue-light dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                    <span className="text-3xl">👥</span>
                </div>
                <h4 className="font-semibold">Đội Tuyên truyền - Hỗ trợ</h4>
            </div>
             <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-tax-blue-light dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                    <span className="text-3xl">📝</span>
                </div>
                <h4 className="font-semibold">Đội Kê khai - Kế toán thuế</h4>
            </div>
             <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-tax-blue-light dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                    <span className="text-3xl">🔍</span>
                </div>
                <h4 className="font-semibold">Đội Thanh tra - Kiểm tra</h4>
            </div>
        </div>
      </Card>
    </div>
  );
};

export default About;
