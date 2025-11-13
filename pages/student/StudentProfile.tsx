
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_STUDENTS } from '../../data/mockData';
import Card from '../../components/ui/Card';
import { User, Mail, Calendar, GraduationCap, Building } from 'lucide-react';

const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  const student = MOCK_STUDENTS.find(s => s.id === user?.id);

  if (!student) {
    return <Card title="Lỗi"><p>Không tìm thấy thông tin sinh viên.</p></Card>;
  }

  const profileItems = [
    { icon: <User className="w-5 h-5 text-blue-500" />, label: "Họ và tên", value: student.fullName },
    { icon: <GraduationCap className="w-5 h-5 text-blue-500" />, label: "Mã sinh viên", value: student.id },
    { icon: <GraduationCap className="w-5 h-5 text-blue-500" />, label: "Lớp", value: student.class },
    { icon: <Building className="w-5 h-5 text-blue-500" />, label: "Khoa", value: student.faculty },
    { icon: <Calendar className="w-5 h-5 text-blue-500" />, label: "Ngày sinh", value: student.birthDate },
    { icon: <Mail className="w-5 h-5 text-blue-500" />, label: "Email", value: student.email },
  ];

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Thông tin cá nhân</h1>
        <Card>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {profileItems.map((item, index) => (
                <div key={index} className="py-4 grid grid-cols-3 gap-4 items-center">
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
                        {item.icon}
                        <span className="ml-2">{item.label}</span>
                    </dt>
                    <dd className="text-sm text-gray-900 dark:text-white col-span-2">{item.value}</dd>
                </div>
            ))}
            </div>
        </Card>
    </div>
  );
};

export default StudentProfile;
