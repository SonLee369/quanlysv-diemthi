
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getAcademicStanding } from '../../utils/helpers';
import { Grade, Student, Course } from '../../types';

interface GradeDistributionChartProps {
    grades: Grade[];
    students: Student[];
    courses: Course[];
    selectedClass: string;
}

const GradeDistributionChart: React.FC<GradeDistributionChartProps> = ({ grades, students, courses, selectedClass }) => {
    const classStudents = students.filter(s => s.class === selectedClass);
    const studentIds = classStudents.map(s => s.id);

    const data = classStudents.map(student => {
        const studentGrades = grades.filter(g => g.studentId === student.id && g.score !== null);
        let totalCredits = 0;
        let totalScore = 0;
        studentGrades.forEach(grade => {
            const course = courses.find(c => c.id === grade.courseId);
            if (course) {
                totalCredits += course.credits;
                totalScore += grade.score! * course.credits;
            }
        });
        const gpa = totalCredits > 0 ? totalScore / totalCredits : 0;
        return {
            studentId: student.id,
            gpa: gpa,
            standing: getAcademicStanding(gpa),
        };
    });
    
    const distribution = {
        'Xuất sắc': 0,
        'Giỏi': 0,
        'Khá': 0,
        'Trung bình': 0,
        'Trung bình yếu': 0,
        'Yếu': 0,
    };

    data.forEach(item => {
        distribution[item.standing as keyof typeof distribution]++;
    });

    const chartData = Object.entries(distribution).map(([name, value]) => ({ name, 'Số lượng': value }));

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Số lượng" fill="#3b82f6" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GradeDistributionChart;
