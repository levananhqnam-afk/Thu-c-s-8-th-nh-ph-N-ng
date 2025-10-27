import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import type { ChatMessage } from '../types';
import Card from './common/Card';
import { useToast } from '../contexts/ToastContext';

// Reusable Toggle Switch Component
const ToggleSwitch: React.FC<{ label: string; enabled: boolean; onChange: (enabled: boolean) => void; }> = ({ label, enabled, onChange }) => (
    <div className="flex items-center justify-between">
        <span className="text-gray-700 dark:text-gray-300">{label}</span>
        <button
            onClick={() => onChange(!enabled)}
            className={`${enabled ? 'bg-tax-blue' : 'bg-gray-300 dark:bg-gray-600'} relative inline-flex items-center h-6 rounded-full w-11 transition-colors`}
        >
            <span className={`${enabled ? 'translate-x-6' : 'translate-x-1'} inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
        </button>
    </div>
);


const Profile: React.FC = () => {
  const { currentUser, updateUserPreferences } = useAuth();
  const { addToast } = useToast();
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentUser) {
      try {
        const storedHistory = localStorage.getItem(`chatHistory_${currentUser.taxId}`);
        if (storedHistory) {
          setChatHistory(JSON.parse(storedHistory));
        }
      } catch (error) {
          console.error("Failed to parse chat history from localStorage", error);
          setChatHistory([]);
      }
    }
  }, [currentUser]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      addToast("Vui lòng chọn một tệp để tải lên.", 'warning');
      return;
    }
    // Simulate upload process
    addToast(`Tệp "${selectedFile.name}" đã được tải lên thành công!`, 'success');
    setSelectedFile(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };
  
  const handlePreferenceChange = (type: 'email' | 'sms', value: boolean) => {
      if (currentUser?.notificationPreferences) {
          const newPrefs = { ...currentUser.notificationPreferences, [type]: value };
          updateUserPreferences(newPrefs);
          addToast('Đã cập nhật cài đặt thông báo.', 'info');
      }
  };

  if (!currentUser) {
    return null; // Should be handled by ProtectedRoute
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Hồ sơ người nộp thuế</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Chào mừng trở lại, {currentUser.name}!</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
            {/* Tải lên chứng từ */}
            <Card>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">Tải lên chứng từ</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Bạn có thể tải lên các tài liệu, chứng từ liên quan để hỗ trợ cho các câu hỏi của mình (định dạng PDF, DOC, JPG...).
                </p>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange} 
                    className="hidden" 
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer text-tax-blue dark:text-tax-yellow font-semibold">
                    Chọn tệp từ máy tính
                  </label>
                  {selectedFile && <p className="text-sm mt-2 text-gray-500">Tệp đã chọn: {selectedFile.name}</p>}
                </div>
                <button
                  onClick={handleUpload}
                  disabled={!selectedFile}
                  className="mt-6 w-full py-2 px-4 bg-tax-blue text-white font-semibold rounded-md shadow-sm hover:bg-tax-blue-dark disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Tải lên
                </button>
              </div>
            </Card>

            {/* Cài đặt thông báo */}
            <Card>
                <div className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Cài đặt thông báo</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                        Chọn cách bạn muốn nhận thông báo về các công văn mới hoặc thời hạn quan trọng.
                    </p>
                    <div className="space-y-4">
                        <ToggleSwitch 
                            label="Nhận thông báo qua Email"
                            enabled={currentUser.notificationPreferences?.email || false}
                            onChange={(value) => handlePreferenceChange('email', value)}
                        />
                         <ToggleSwitch 
                            label="Nhận thông báo qua SMS"
                            enabled={currentUser.notificationPreferences?.sms || false}
                            onChange={(value) => handlePreferenceChange('sms', value)}
                        />
                    </div>
                </div>
            </Card>
        </div>

        {/* Lịch sử tư vấn AI */}
        <Card className="flex flex-col">
          <h3 className="text-xl font-semibold p-6 border-b dark:border-gray-700">Lịch sử tư vấn AI</h3>
          <div className="p-6 overflow-y-auto space-y-4 h-[500px]">
            {chatHistory.length > 1 ? (
              chatHistory.slice(1).map((msg, index) => (
                <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <span className="text-xs font-bold mb-1">{msg.sender === 'user' ? 'Bạn' : 'AI'}</span>
                  <div className={`max-w-md px-4 py-2 rounded-lg ${msg.sender === 'user' ? 'bg-tax-blue text-white' : 'bg-gray-100 dark:bg-gray-700'}`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">Chưa có lịch sử trò chuyện.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile;