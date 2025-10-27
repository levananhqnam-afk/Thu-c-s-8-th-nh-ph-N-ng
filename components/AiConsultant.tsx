import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { getAiResponse } from '../services/geminiService';
import LoadingSpinner from './common/LoadingSpinner';
import { useAuth } from '../contexts/AuthContext';

const AiConsultant: React.FC = () => {
  const { currentUser } = useAuth();
  const storageKey = `chatHistory_${currentUser?.taxId || 'guest'}`;
  
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
      try {
          const savedMessages = localStorage.getItem(storageKey);
          return savedMessages ? JSON.parse(savedMessages) : [{ sender: 'ai', text: 'Xin chào! Tôi là trợ lý ảo của Thuế cơ sở 8. Tôi có thể giúp gì cho bạn về thuế?' }];
      } catch (error) {
          console.error("Failed to parse chat history from localStorage", error);
          return [{ sender: 'ai', text: 'Xin chào! Tôi là trợ lý ảo của Thuế cơ sở 8. Tôi có thể giúp gì cho bạn về thuế?' }];
      }
  });
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    try {
        localStorage.setItem(storageKey, JSON.stringify(messages));
    } catch (error) {
        console.error("Failed to save chat history to localStorage", error);
    }
  }, [messages, storageKey]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await getAiResponse(input);
      const aiMessage: ChatMessage = { sender: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { sender: 'ai', text: 'Đã có lỗi xảy ra. Vui lòng thử lại.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "Thủ tục đăng ký mã số thuế cá nhân?",
    "Hạn nộp tờ khai thuế GTGT quý 3?",
    "Cách tính thuế thu nhập cá nhân?",
    "Xin gia hạn nộp thuế như thế nào?",
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-2xl">
      <div className="p-4 border-b dark:border-gray-700 flex items-center space-x-3">
        <div className="w-12 h-12 rounded-full bg-tax-blue flex items-center justify-center text-white text-2xl">
          🤖
        </div>
        <div>
          <h2 className="text-xl font-bold text-tax-blue-dark dark:text-tax-yellow">AI Tư vấn thuế</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Hỗ trợ 24/7 - Được cung cấp bởi Google Gemini</p>
        </div>
      </div>
      
      <div className="flex-grow p-6 overflow-y-auto space-y-6">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-lg">
                🤖
              </div>
            )}
            <div className={`max-w-xs md:max-w-md lg:max-w-xl px-4 py-3 rounded-2xl ${msg.sender === 'user' ? 'bg-tax-blue text-white rounded-br-none' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
              <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-end gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-lg">
              🤖
            </div>
            <div className="max-w-md px-4 py-3 rounded-2xl bg-gray-100 dark:bg-gray-700 rounded-bl-none">
              <LoadingSpinner />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 border-t dark:border-gray-700">
        <div className="hidden md:flex flex-wrap gap-2 mb-2">
            {quickQuestions.map(q => (
                 <button key={q} onClick={() => setInput(q)} className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600">{q}</button>
            ))}
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Nhập câu hỏi của bạn ở đây..."
            className="flex-grow px-4 py-2 border rounded-full bg-gray-50 dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-tax-blue"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="w-10 h-10 flex-shrink-0 bg-tax-blue text-white rounded-full flex items-center justify-center hover:bg-tax-blue-dark disabled:bg-gray-400"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiConsultant;