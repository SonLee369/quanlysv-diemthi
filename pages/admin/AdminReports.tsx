
import React, { useMemo, useState } from 'react';
import Card from '../../components/ui/Card';
import { MOCK_STUDENTS, MOCK_GRADES, MOCK_COURSES } from '../../data/mockData';
import { calculateGPA } from '../../utils/helpers';
import GradeDistributionChart from '../../components/charts/GradeDistributionChart';

const AdminReports: React.FC = () => {
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    
    const allClasses = [...new Set(MOCK_STUDENTS.map(s => s.class))];

    const highGpaStudents = useMemo(() => {
        return MOCK_STUDENTS.map(student => {
            const studentGrades = MOCK_GRADES.filter(g => g.studentId === student.id);
            const { gpa10 } = calculateGPA(studentGrades, MOCK_COURSES);
            return { ...student, gpa: gpa10 };
        })
        .filter(s => s.gpa > 8.0 && (selectedClass === '' || s.class === selectedClass))
        .sort((a, b) => b.gpa - a.gpa);
    }, [selectedClass]);

    const studentsWithoutGrade = useMemo(() => {
        if (!selectedCourse) return [];
        const studentsWithGrade = new Set(MOCK_GRADES.filter(g => g.courseId === selectedCourse && g.score !== null).map(g => g.studentId));
        return MOCK_STUDENTS.filter(s => !studentsWithGrade.has(s.id) && (selectedClass === '' || s.class === selectedClass));
    }, [selectedCourse, selectedClass]);
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Báo cáo & Thống kê</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="class-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Lọc theo lớp</label>
                    <select
                        id="class-filter"
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    >
                        <option value="">Tất cả các lớp</option>
                        {allClasses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="course-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Lọc theo môn chưa thi</label>
                    <select
                        id="course-filter"
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    >
                        <option value="">-- Chọn môn học --</option>
                        {MOCK_COURSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title={`Danh sách sinh viên có GPA > 8.0 ${selectedClass ? `(Lớp ${selectedClass})` : ''}`}>
                    <div className="max-h-96 overflow-y-auto">
                        {highGpaStudents.length > 0 ? (
                            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                                {highGpaStudents.map(s => (
                                    <li key={s.id} className="py-3 flex justify-between items-center">
                                        <span>{s.fullName} ({s.id})</span>
                                        <span className="font-bold text-green-600">{s.gpa.toFixed(2)}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : <p>Không có sinh viên nào.</p>}
                    </div>
                </Card>

                <Card title={`DS sinh viên chưa thi môn ${MOCK_COURSES.find(c => c.id === selectedCourse)?.name || ''}`}>
                     <div className="max-h-96 overflow-y-auto">
                        {selectedCourse ? (
                           studentsWithoutGrade.length > 0 ? (
                                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {studentsWithoutGrade.map(s => (
                                        <li key={s.id} className="py-3">
                                           {s.fullName} ({s.id}) - {s.class}
                                        </li>
                                    ))}
                                </ul>
                           ) : <p>Tất cả sinh viên đã có điểm.</p>
                        ) : <p>Vui lòng chọn một môn học để xem báo cáo.</p>}
                     </div>
                </Card>
            </div>
            {selectedClass && (
                 <Card title={`Phân bố học lực Lớp ${selectedClass}`}>
                    <GradeDistributionChart
                        grades={MOCK_GRADES}
                        students={MOCK_STUDENTS}
                        courses={MOCK_COURSES}
                        selectedClass={selectedClass}
                    />
                </Card>
            )}
        </div>
    );
};

export default AdminReports;
