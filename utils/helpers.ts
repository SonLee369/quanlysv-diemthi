
import { Grade, Course } from '../types';

export const calculateGPA = (grades: Grade[], courses: Course[]): { gpa10: number; gpa4: number } => {
  let totalCredits = 0;
  let totalScore10 = 0;
  let totalScore4 = 0;

  grades.forEach(grade => {
    if (grade.score !== null) {
      const course = courses.find(c => c.id === grade.courseId);
      if (course) {
        totalCredits += course.credits;
        totalScore10 += grade.score * course.credits;
        totalScore4 += scoreToGPA4(grade.score) * course.credits;
      }
    }
  });

  if (totalCredits === 0) {
    return { gpa10: 0, gpa4: 0 };
  }

  return {
    gpa10: parseFloat((totalScore10 / totalCredits).toFixed(2)),
    gpa4: parseFloat((totalScore4 / totalCredits).toFixed(2)),
  };
};

export const scoreToGPA4 = (score10: number): number => {
  if (score10 >= 9.0) return 4.0;
  if (score10 >= 8.5) return 3.7;
  if (score10 >= 8.0) return 3.5;
  if (score10 >= 7.0) return 3.0;
  if (score10 >= 6.5) return 2.5;
  if (score10 >= 5.5) return 2.0;
  if (score10 >= 5.0) return 1.5;
  if (score10 >= 4.0) return 1.0;
  return 0.0;
};

export const getAcademicStanding = (gpa10: number): string => {
  if (gpa10 >= 9.0) return 'Xuất sắc';
  if (gpa10 >= 8.0) return 'Giỏi';
  if (gpa10 >= 7.0) return 'Khá';
  if (gpa10 >= 5.0) return 'Trung bình';
  if (gpa10 >= 4.0) return 'Trung bình yếu';
  return 'Yếu';
};
