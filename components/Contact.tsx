
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Liên hệ - Góp ý</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-semibold mb-6">Gửi câu hỏi trực tuyến</h3>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Họ và tên</label>
              <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-tax-blue focus:border-tax-blue" required />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input type="email" id="email" className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-tax-blue focus:border-tax-blue" required />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Chủ đề</label>
              <input type="text" id="subject" className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-tax-blue focus:border-tax-blue" required />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nội dung</label>
              <textarea id="message" rows={5} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-tax-blue focus:border-tax-blue" required></textarea>
            </div>
            <div>
              <button type="submit" className="w-full py-3 px-4 bg-tax-blue text-white font-semibold rounded-md shadow-sm hover:bg-tax-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tax-blue">
                Gửi đi
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info and Map */}
        <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-semibold mb-4">Thông tin liên hệ</h3>
                <div className="space-y-4 text-gray-700 dark:text-gray-300">
                    <p><strong>Địa chỉ:</strong> 296 Tiểu La, xã Thăng Bình, thành phố Đà Nẵng</p>
                    <p><strong>Điện thoại:</strong> (0236) 3821 123 - (0236) 3821 124</p>
                    <p><strong>Email:</strong> thuecs8.dna@gdt.gov.vn</p>
                    <p><strong>Giờ làm việc:</strong> 7:30 - 17:00 (Thứ 2 - Thứ 6)</p>
                </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg h-80">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.118231268305!2d108.2135086148582!3d16.05929298888708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314219b57893796d%3A0x6a086a42eb91b5c!2zQ-G7pWMgVGh14bq_IFRIw4BOIEjDhu5EgxJDDoCBO4bq0bmc!5e0!3m2!1svi!2s!4v1659080275815!5m2!1svi!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bản đồ vị trí Thuế cơ sở 8"
                ></iframe>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
