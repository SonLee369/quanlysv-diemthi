
import { Role, Student, Course, Grade, Notification } from '../types';

export const MOCK_USERS = [
  { id: 'gv01', username: 'giaovien01', password: 'admin@123', role: Role.TEACHER },
  { id: 'B21DCCN001', username: 'B21DCCN001', password: '123456', role: Role.STUDENT },
  { id: 'B21DCCN002', username: 'B21DCCN002', password: '123456', role: Role.STUDENT },
  { id: 'B21DCCN003', username: 'B21DCCN003', password: '123456', role: Role.STUDENT },
  { id: 'B21DCAT001', username: 'B21DCAT001', password: '123456', role: Role.STUDENT },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 'B21DCCN001', fullName: 'Nguyễn Văn An', class: 'D21CQCN01-B', faculty: 'CNTT', birthDate: '2003-01-15', email: 'nva@example.com' },
  { id: 'B21DCCN002', fullName: 'Trần Thị Bích', class: 'D21CQCN01-B', faculty: 'CNTT', birthDate: '2003-05-20', email: 'ttb@example.com' },
  { id: 'B21DCCN003', fullName: 'Lê Văn Cường', class: 'D21CQCN02-B', faculty: 'CNTT', birthDate: '2003-09-10', email: 'lvc@example.com' },
  { id: 'B21DCAT001', fullName: 'Phạm Thị Diễm', class: 'D21CQAT01-B', faculty: 'ATTT', birthDate: '2003-02-25', email: 'ptd@example.com' },
];

export const MOCK_COURSES: Course[] = [
  { id: 'INT1001', name: 'Lập trình hướng đối tượng', credits: 3, semester: '2023-1' },
  { id: 'INT1002', name: 'Cấu trúc dữ liệu và giải thuật', credits: 4, semester: '2023-1' },
  { id: 'MAT1001', name: 'Toán rời rạc', credits: 3, semester: '2023-1' },
  { id: 'INT2001', name: 'Cơ sở dữ liệu', credits: 3, semester: '2023-2' },
  { id: 'INT2002', name: 'Mạng máy tính', credits: 3, semester: '2023-2' },
];

export const MOCK_GRADES: Grade[] = [
  { studentId: 'B21DCCN001', courseId: 'INT1001', score: 8.5 },
  { studentId: 'B21DCCN001', courseId: 'INT1002', score: 9.0 },
  { studentId: 'B21DCCN001', courseId: 'MAT1001', score: 7.0 },
  { studentId: 'B21DCCN001', courseId: 'INT2001', score: 8.0 },
  { studentId: 'B21DCCN001', courseId: 'INT2002', score: 7.5 },
  { studentId: 'B21DCCN002', courseId: 'INT1001', score: 9.5 },
  { studentId: 'B21DCCN002', courseId: 'INT1002', score: 8.0 },
  { studentId: 'B21DCCN002', courseId: 'MAT1001', score: 8.5 },
  { studentId: 'B21DCCN003', courseId: 'INT1001', score: 6.5 },
  { studentId: 'B21DCCN003', courseId: 'INT1002', score: 7.0 },
  { studentId: 'B21DCAT001', courseId: 'INT1001', score: 8.8 },
  { studentId: 'B21DCAT001', courseId: 'INT1002', score: 9.2 },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Thông báo lịch thi cuối kỳ', content: 'Sinh viên chú ý xem lịch thi cuối kỳ học kỳ 2023-2 đã được cập nhật trên cổng thông tin.', class: 'D21CQCN01-B', sentDate: '2024-05-10' },
  { id: '2', title: 'Thông báo nghỉ lễ 30/4 - 1/5', content: 'Toàn thể sinh viên được nghỉ lễ từ ngày 29/4 đến hết ngày 2/5. Lịch học lại bắt đầu từ ngày 3/5.', class: 'ALL', sentDate: '2024-04-25' },
];
