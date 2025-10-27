import React, { useState } from 'react';
import { mockAnnouncements } from '../data/mockData';
import { mockUser } from '../data/mockData';
import type { Announcement, NotificationPreferences } from '../types';
import { useToast } from '../contexts/ToastContext';

const announcementTypes: Array<Announcement['type']> = ['Công văn', 'Thời hạn', 'Thông tin chung'];

// Mock function to simulate sending notifications
const sendNotifications = (announcement: Announcement): string => {
  // In a real app, this would be a backend call.
  // Here, we'll just check the mockUser's preferences from localStorage.
  try {
    const prefsString = localStorage.getItem(`notificationPrefs_${mockUser.taxId}`);
    const prefs: NotificationPreferences = prefsString ? JSON.parse(prefsString) : { email: false, sms: false };
    
    let channels = [];
    if (prefs.email) channels.push('Email');
    if (prefs.sms) channels.push('SMS');

    if (channels.length > 0) {
      console.log(`Simulating sending notification for "${announcement.title}" to ${mockUser.name} via ${channels.join(' & ')}.`);
      return `Đã gửi thông báo cho 1 người dùng qua ${channels.join(' & ')}.`;
    } else {
      return 'Không có người dùng nào đăng ký nhận thông báo.';
    }
  } catch (error) {
    console.error("Failed to simulate notification sending:", error);
    return "Lỗi khi gửi thông báo.";
  }
};


const Announcements: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  const [filter, setFilter] = useState('Tất cả');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '', type: announcementTypes[0] });
  const { addToast } = useToast();

  const filteredAnnouncements = filter === 'Tất cả'
    ? announcements
    : announcements.filter(ann => ann.type === filter);
  
  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    const newAnn: Announcement = {
        id: Date.now(),
        ...newAnnouncement,
        date: new Date().toLocaleDateString('vi-VN'),
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    setIsModalOpen(false);
    setNewAnnouncement({ title: '', content: '', type: announcementTypes[0] });

    // Simulate sending notifications
    const notificationResult = sendNotifications(newAnn);
    addToast(notificationResult, 'success');
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Thông báo - Lịch làm việc</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Các thông báo quan trọng và lịch công tác của đơn vị.</p>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex justify-center flex-wrap gap-2 bg-gray-100 dark:bg-gray-800 p-2 rounded-lg">
          {['Tất cả', ...announcementTypes].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                filter === type ? 'bg-tax-blue text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <button
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-4 py-2 bg-tax-blue text-white font-semibold rounded-md shadow hover:bg-tax-blue-dark transition-colors"
        >
            Thêm thông báo mới
        </button>
      </div>


      <div className="space-y-4">
        {filteredAnnouncements.map(ann => (
          <div key={ann.id} className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
              <h3 className="text-lg font-semibold text-tax-blue-dark dark:text-white">{ann.title}</h3>
              <span className={`mt-2 sm:mt-0 text-xs font-bold px-3 py-1 rounded-full text-white whitespace-nowrap ${
                ann.type === 'Công văn' ? 'bg-blue-500' : ann.type === 'Thời hạn' ? 'bg-red-500' : 'bg-green-500'
              }`}>
                {ann.type}
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 mb-4">{ann.date}</p>
            <p className="text-gray-700 dark:text-gray-300">{ann.content}</p>
          </div>
        ))}
      </div>
      
      {/* Add Announcement Modal */}
      {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" onClick={() => setIsModalOpen(false)}>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-lg" onClick={e => e.stopPropagation()}>
                  <h3 className="text-xl font-bold mb-6">Tạo thông báo mới</h3>
                  <form onSubmit={handleAddAnnouncement} className="space-y-4">
                      <div>
                          <label htmlFor="title" className="block text-sm font-medium">Tiêu đề</label>
                          <input type="text" id="title" value={newAnnouncement.title} onChange={e => setNewAnnouncement({...newAnnouncement, title: e.target.value})} className="mt-1 w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600" required />
                      </div>
                      <div>
                          <label htmlFor="content" className="block text-sm font-medium">Nội dung</label>
                          <textarea id="content" rows={4} value={newAnnouncement.content} onChange={e => setNewAnnouncement({...newAnnouncement, content: e.target.value})} className="mt-1 w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600" required></textarea>
                      </div>
                      <div>
                          <label htmlFor="type" className="block text-sm font-medium">Loại thông báo</label>
                          <select id="type" value={newAnnouncement.type} onChange={e => setNewAnnouncement({...newAnnouncement, type: e.target.value as Announcement['type']})} className="mt-1 w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
                              {announcementTypes.map(type => <option key={type} value={type}>{type}</option>)}
                          </select>
                      </div>
                      <div className="flex justify-end space-x-4 pt-4">
                          <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500">Hủy</button>
                          <button type="submit" className="px-4 py-2 rounded-md bg-tax-blue text-white hover:bg-tax-blue-dark">Đăng thông báo</button>
                      </div>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default Announcements;