
import React, { useState, useMemo } from 'react';
import Card from '../../components/ui/Card';
import { MOCK_COURSES } from '../../data/mockData';
import { Course } from '../../types';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

const ManageCourses: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCourses = useMemo(() => {
        return courses.filter(course =>
            course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.id.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [courses, searchTerm]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Quản lý Môn học</h1>
            <Card>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
                    <div className="relative w-full md:w-1/3">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm môn học..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                        <Plus size={16} />
                        <span>Thêm Môn học</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Mã MH</th>
                                <th scope="col" className="px-6 py-3">Tên môn học</th>
                                <th scope="col" className="px-6 py-3 text-center">Số tín chỉ</th>
                                <th scope="col" className="px-6 py-3">Học kỳ</th>
                                <th scope="col" className="px-6 py-3 text-center">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCourses.map(course => (
                                <tr key={course.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{course.id}</td>
                                    <td className="px-6 py-4">{course.name}</td>
                                    <td className="px-6 py-4 text-center">{course.credits}</td>
                                    <td className="px-6 py-4">{course.semester}</td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center gap-2">
                                            <button className="p-1 text-blue-500 hover:text-blue-700"><Edit size={16} /></button>
                                            <button className="p-1 text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {filteredCourses.length === 0 && <p className="text-center py-4">Không tìm thấy môn học nào.</p>}
            </Card>
        </div>
    );
};

export default ManageCourses;
