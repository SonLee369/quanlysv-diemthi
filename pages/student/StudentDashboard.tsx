
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Card from '../../components/ui/Card';
import StatCard from '../../components/ui/StatCard';
import { MOCK_STUDENTS, MOCK_GRADES, MOCK_COURSES, MOCK_NOTIFICATIONS } from '../../data/mockData';
import { calculateGPA, getAcademicStanding } from '../../utils/helpers';
import { Award, BookCheck, Bell } from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const student = MOCK_STUDENTS.find(s => s.id === user?.id);
  const studentGrades = MOCK_GRADES.filter(g => g.studentId === user?.id);
  const { gpa10 } = calculateGPA(studentGrades, MOCK_COURSES);
  const academicStanding = getAcademicStanding(gpa10);
  const latestNotification = MOCK_NOTIFICATIONS.sort((a, b) => new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime())[0];

  if (!student) {
    return <div>Không tìm thấy thông tin sinh viên.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Bảng điều khiển</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          icon={<Award />} 
          title="GPA (hệ 10)" 
          value={gpa10.toFixed(2)} 
          colorClass="bg-blue-500"
        />
        <StatCard 
          icon={<BookCheck />} 
          title="Xếp loại" 
          value={academicStanding} 
          colorClass="bg-green-500"
        />
        <StatCard 
          icon={<Bell />} 
          title="Thông báo mới" 
          value={MOCK_NOTIFICATIONS.length} 
          colorClass="bg-yellow-500"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Thông tin cá nhân">
          <div className="space-y-3">
            <p><strong>Họ và tên:</strong> {student.fullName}</p>
            <p><strong>Mã sinh viên:</strong> {student.id}</p>
            <p><strong>Lớp:</strong> {student.class}</p>
            <p><strong>Khoa:</strong> {student.faculty}</p>
          </div>
        </Card>
        <Card title="Thông báo gần nhất">
          {latestNotification ? (
            <div className="space-y-2">
              <h4 className="font-semibold">{latestNotification.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{latestNotification.content}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Ngày gửi: {latestNotification.sentDate}</p>
            </div>
          ) : (
            <p>Chưa có thông báo nào.</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;
