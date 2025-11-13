
export enum Role {
  STUDENT = 'SINHVIEN',
  TEACHER = 'GIAOVIEN',
}

export interface User {
  id: string;
  username: string;
  role: Role;
}

export interface Student {
  id: string;
  fullName: string;
  class: string;
  faculty: string;
  birthDate: string;
  email: string;
}

export interface Course {
  id: string;
  name: string;
  credits: number;
  semester: string;
}

export interface Grade {
  studentId: string;
  courseId: string;
  score: number | null;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  class: string;
  sentDate: string;
}
