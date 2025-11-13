
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_GRADES, MOCK_COURSES } from '../../data/mockData';
import Card from '../../components/ui/Card';
import { calculateGPA, getAcademicStanding } from '../../utils/helpers';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const StudentGrades: React.FC = () => {
  const { user } = useAuth();
  const studentGrades = MOCK_GRADES.filter(g => g.studentId === user?.id);
  const { gpa10, gpa4 } = calculateGPA(studentGrades, MOCK_COURSES);
  const academicStanding = getAcademicStanding(gpa10);

  const gradeDetails = studentGrades
    .map(grade => {
      const course = MOCK_COURSES.find(c => c.id === grade.courseId);
      return course ? { ...grade, courseName: course.name, credits: course.credits } : null;
    })
    .filter(Boolean);

  const chartData = gradeDetails.map(g => ({ name: g!.courseName, score: g!.score }));
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Kết quả học tập</h1>
      <Card title="Tổng kết điểm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">GPA (hệ 10)</p>
            <p className="text-2xl font-bold text-blue-600">{gpa10.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">GPA (hệ 4)</p>
            <p className="text-2xl font-bold text-blue-600">{gpa4.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Xếp loại</p>
            <p className="text-2xl font-bold text-blue-600">{academicStanding}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Bảng điểm chi tiết">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">Môn học</th>
                  <th scope="col" className="px-6 py-3 text-center">Số tín chỉ</th>
                  <th scope="col" className="px-6 py-3 text-center">Điểm</th>
                </tr>
              </thead>
              <tbody>
                {gradeDetails.map((grade, index) => (
                  <tr key={index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{grade!.courseName}</td>
                    <td className="px-6 py-4 text-center">{grade!.credits}</td>
                    <td className="px-6 py-4 text-center font-semibold">{grade!.score?.toFixed(1) ?? 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="Biểu đồ điểm">
           <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 80, bottom: 5 }}>
                    <XAxis type="number" domain={[0, 10]} />
                    <YAxis type="category" dataKey="name" width={120}/>
                    <Tooltip />
                    <Bar dataKey="score">
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
           </div>
        </Card>
      </div>
    </div>
  );
};

export default StudentGrades;
