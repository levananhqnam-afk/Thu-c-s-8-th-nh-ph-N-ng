
import React from 'react';
import Card from './common/Card';
import { mockVideos } from '../data/mockData';

const Media: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-tax-blue-dark dark:text-tax-yellow">Thư viện Video & Hình ảnh</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Các video tuyên truyền, hướng dẫn và hình ảnh hoạt động của đơn vị.</p>
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold mb-4 text-tax-blue dark:text-tax-yellow-light">Video nổi bật</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockVideos.map(video => (
            <Card key={video.id}>
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-4">
                <h4 className="font-bold">{video.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{video.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Media;
