
import React from 'react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import Card from '../../components/ui/Card';
import { Bell } from 'lucide-react';

const StudentNotifications: React.FC = () => {
  const sortedNotifications = [...MOCK_NOTIFICATIONS].sort((a, b) => new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime());

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Thông báo</h1>
      <div className="space-y-4">
        {sortedNotifications.length > 0 ? (
          sortedNotifications.map(notification => (
            <Card key={notification.id}>
                <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/50">
                            <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-md font-semibold text-gray-900 dark:text-white">
                           {notification.title}
                        </p>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                           {notification.content}
                        </p>
                        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                           Ngày gửi: {notification.sentDate} | Dành cho: {notification.class === 'ALL' ? 'Toàn trường' : notification.class}
                        </p>
                    </div>
                </div>
            </Card>
          ))
        ) : (
          <Card>
            <p>Chưa có thông báo nào.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StudentNotifications;
