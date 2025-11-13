
import React from 'react';
import StatCard from '../../components/ui/StatCard';
import { MOCK_STUDENTS, MOCK_COURSES, MOCK_GRADES } from '../../data/mockData';
import { Users, BookOpen, GraduationCap, CheckCircle } from 'lucide-react';
import Card from '../../components/ui/Card';
import GradeDistributionChart from '../../components/charts/GradeDistributionChart';

const AdminDashboard: React.FC = () => {
  const totalStudents = MOCK_STUDENTS.length;
  const totalCourses = MOCK_COURSES.length;
  const gradedEntries = MOCK_GRADES.filter(g => g.score !== null).length;
  const totalPossibleGrades = totalStudents * totalCourses;
  const gradingProgress = totalPossibleGrades > 0 ? (gradedEntries / totalPossibleGrades * 100).toFixed(1) : 0;
  
  const allClasses = [...new Set(MOCK_STUDENTS.map(s => s.class))];
  const [selectedClass, setSelectedClass] = React.useState(allClasses[0] || '');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Bảng điều khiển Giáo viên</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users />} title="Tổng số sinh viên" value={totalStudents} colorClass="bg-blue-500" />
        <StatCard icon={<BookOpen />} title="Tổng số môn học" value={totalCourses} colorClass="bg-indigo-500" />
        <StatCard icon={<GraduationCap />} title="Lượt điểm đã nhập" value={gradedEntries} colorClass="bg-green-500" />
        <StatCard icon={<CheckCircle />} title="Tiến độ nhập điểm" value={`${gradingProgress}%`} colorClass="bg-yellow-500" />
      </div>
      <Card title="Thống kê xếp loại học lực">
        <div className="mb-4">
            <label htmlFor="class-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Chọn lớp:</label>
            <select
                id="class-select"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
                {allClasses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
        {selectedClass && (
            <GradeDistributionChart
                grades={MOCK_GRADES}
                students={MOCK_STUDENTS}
                courses={MOCK_COURSES}
                selectedClass={selectedClass}
            />
        )}
      </Card>
    </div>
  );
};

export default AdminDashboard;
