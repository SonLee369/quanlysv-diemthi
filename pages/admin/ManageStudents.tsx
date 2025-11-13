
import React, { useState, useMemo } from 'react';
import Card from '../../components/ui/Card';
import { MOCK_STUDENTS } from '../../data/mockData';
import { Student } from '../../types';
import { Plus, Search, Edit, Trash2, FileUp, FileDown } from 'lucide-react';

const ManageStudents: React.FC = () => {
    // In a real app, this would be managed with useState and API calls.
    // For this mock, we'll just display the data.
    const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
    const [searchTerm, setSearchTerm] = useState('');
    
    const filteredStudents = useMemo(() => {
        return students.filter(student =>
            student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.class.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [students, searchTerm]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Quản lý Sinh viên</h1>
            <Card>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
                    <div className="relative w-full md:w-1/3">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm sinh viên..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition">
                            <FileUp size={16} />
                            <span>Nhập Excel</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
                            <FileDown size={16} />
                            <span>Xuất Excel</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                            <Plus size={16} />
                            <span>Thêm Sinh viên</span>
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Mã SV</th>
                                <th scope="col" className="px-6 py-3">Họ và tên</th>
                                <th scope="col" className="px-6 py-3">Lớp</th>
                                <th scope="col" className="px-6 py-3">Khoa</th>
                                <th scope="col" className="px-6 py-3">Email</th>
                                <th scope="col" className="px-6 py-3 text-center">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map(student => (
                                <tr key={student.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{student.id}</td>
                                    <td className="px-6 py-4">{student.fullName}</td>
                                    <td className="px-6 py-4">{student.class}</td>
                                    <td className="px-6 py-4">{student.faculty}</td>
                                    <td className="px-6 py-4">{student.email}</td>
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
                {filteredStudents.length === 0 && <p className="text-center py-4">Không tìm thấy sinh viên nào.</p>}
            </Card>
        </div>
    );
};

export default ManageStudents;
