
import React, { useState, useMemo } from 'react';
import Card from '../../components/ui/Card';
import { MOCK_STUDENTS, MOCK_COURSES, MOCK_GRADES } from '../../data/mockData';
import { Grade } from '../../types';
import { Save, FileUp, FileDown } from 'lucide-react';

const ManageGrades: React.FC = () => {
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [grades, setGrades] = useState<Grade[]>(MOCK_GRADES);

    const allClasses = useMemo(() => [...new Set(MOCK_STUDENTS.map(s => s.class))], []);
    const studentsInClass = useMemo(() => MOCK_STUDENTS.filter(s => s.class === selectedClass), [selectedClass]);

    const handleGradeChange = (studentId: string, score: string) => {
        const newScore = score === '' ? null : parseFloat(score);
        if (newScore !== null && (isNaN(newScore) || newScore < 0 || newScore > 10)) {
            return; // Invalid input
        }

        setGrades(prevGrades => {
            const existingGradeIndex = prevGrades.findIndex(g => g.studentId === studentId && g.courseId === selectedCourse);
            if (existingGradeIndex !== -1) {
                const updatedGrades = [...prevGrades];
                updatedGrades[existingGradeIndex] = { ...updatedGrades[existingGradeIndex], score: newScore };
                return updatedGrades;
            } else {
                return [...prevGrades, { studentId, courseId: selectedCourse, score: newScore }];
            }
        });
    };

    const getScore = (studentId: string) => {
        const grade = grades.find(g => g.studentId === studentId && g.courseId === selectedCourse);
        return grade?.score;
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Quản lý Điểm</h1>
            <Card>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label htmlFor="class-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Chọn Lớp</label>
                        <select
                            id="class-select"
                            value={selectedClass}
                            onChange={(e) => {
                                setSelectedClass(e.target.value);
                                setSelectedCourse('');
                            }}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                            <option value="">-- Chọn lớp --</option>
                            {allClasses.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="course-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Chọn Môn học</label>
                        <select
                            id="course-select"
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            disabled={!selectedClass}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md disabled:bg-gray-200 dark:disabled:bg-gray-600"
                        >
                            <option value="">-- Chọn môn học --</option>
                            {MOCK_COURSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                </div>

                {selectedClass && selectedCourse && (
                    <div>
                        <div className="flex justify-end gap-2 mb-4">
                            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition">
                                <FileUp size={16} />
                                <span>Nhập Excel</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
                                <FileDown size={16} />
                                <span>Xuất Excel</span>
                            </button>
                             <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                                <Save size={16} />
                                <span>Lưu điểm</span>
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Mã SV</th>
                                        <th scope="col" className="px-6 py-3">Họ và tên</th>
                                        <th scope="col" className="px-6 py-3 w-32">Điểm</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {studentsInClass.map(student => (
                                        <tr key={student.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{student.id}</td>
                                            <td className="px-6 py-4">{student.fullName}</td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="number"
                                                    step="0.1"
                                                    min="0"
                                                    max="10"
                                                    value={getScore(student.id) ?? ''}
                                                    onChange={(e) => handleGradeChange(student.id, e.target.value)}
                                                    className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default ManageGrades;
