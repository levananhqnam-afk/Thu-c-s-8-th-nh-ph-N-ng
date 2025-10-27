
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-tax-blue-dark text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Thông tin liên hệ */}
          <div>
            <h3 className="text-lg font-bold text-tax-yellow mb-4">THUẾ CƠ SỞ 8 THÀNH PHỐ ĐÀ NẴNG</h3>
            <p className="text-sm leading-relaxed">
              <strong>Địa chỉ:</strong> 296 Tiểu La, xã Thăng Bình, thành phố Đà Nẵng
              <br />
              <strong>Điện thoại:</strong> (0236) 3821 123 - (0236) 3821 124
              <br />
              <strong>Email:</strong> thuecs8.dna@gdt.gov.vn
            </p>
          </div>
          
          {/* Liên kết hữu ích */}
          <div>
            <h3 className="text-lg font-bold text-tax-yellow mb-4">Liên kết hữu ích</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Tổng cục Thuế</a></li>
              <li><a href="#" className="hover:underline">Cổng Dịch vụ công Quốc gia</a></li>
              <li><a href="#" className="hover:underline">Hệ thống eTax</a></li>
              <li><a href="#" className="hover:underline">Hóa đơn Điện tử</a></li>
            </ul>
          </div>

          {/* Mạng xã hội */}
          <div>
            <h3 className="text-lg font-bold text-tax-yellow mb-4">Kết nối với chúng tôi</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="hover:opacity-75">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"/></svg>
              </a>
              <a href="#" className="hover:opacity-75">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
              <a href="#" className="hover:opacity-75">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.001 2.002c-5.522 0-9.999 4.477-9.999 9.999 0 4.99 3.656 9.126 8.437 9.879v-6.988h-2.54v-2.891h2.54v-2.207c0-2.523 1.492-3.914 3.776-3.914.926 0 1.954.166 1.954.166v2.461h-1.26c-1.24 0-1.628.772-1.628 1.561v1.877h2.773l-.443 2.891h-2.33v6.988c4.781-.753 8.437-4.889 8.437-9.879 0-5.522-4.477-9.999-9.999-9.999z"/></svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-4 border-t border-gray-500 text-center text-sm text-gray-300">
          <p>Bản quyền © {new Date().getFullYear()} Thuế cơ sở 8 thành phố Đà Nẵng.</p>
          <p>Phát triển bởi nhóm công nghệ thông tin.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
