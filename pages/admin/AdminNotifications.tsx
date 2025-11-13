
import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import { MOCK_NOTIFICATIONS, MOCK_STUDENTS } from '../../data/mockData';
import { Notification } from '../../types';
import { Send, Trash2 } from 'lucide-react';

const AdminNotifications: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [targetClass, setTargetClass] = useState('ALL');

    const allClasses = [...new Set(MOCK_STUDENTS.map(s => s.class))];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content) return;

        const newNotification: Notification = {
            id: (notifications.length + 1).toString(),
            title,
            content,
            class: targetClass,
            sentDate: new Date().toISOString().split('T')[0],
        };
        setNotifications([newNotification, ...notifications]);
        setTitle('');
        setContent('');
        setTargetClass('ALL');
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Gửi Thông báo</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Card title="Soạn thông báo mới">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tiêu đề</label>
                                <input
                                    type="text"
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-700"
                                    required
                                />
                            </div>
                             <div>
                                <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nội dung</label>
                                <textarea
                                    id="content"
                                    rows={4}
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-700"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="class" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Gửi đến lớp</label>
                                <select
                                    id="class"
                                    value={targetClass}
                                    onChange={(e) => setTargetClass(e.target.value)}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                                >
                                    <option value="ALL">Tất cả</option>
                                    {allClasses.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <button
                                type="submit"
                                className="w-full flex justify-center items-center gap-2 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                <Send size={16}/>
                                Gửi thông báo
                            </button>
                        </form>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card title="Lịch sử thông báo">
                        <div className="space-y-4 max-h-[600px] overflow-y-auto">
                            {notifications.map(n => (
                                <div key={n.id} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{n.title}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{n.content}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Ngày gửi: {n.sentDate} | Lớp: {n.class}</p>
                                        </div>
                                        <button className="p-1 text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminNotifications;
