
import React, { Fragment } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Role } from '../../types';
import { LayoutDashboard, User, BookOpen, GraduationCap, BarChart2, Bell, LogOut, X, ChevronsLeft } from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const studentNavLinks = [
  { to: '/student/dashboard', icon: LayoutDashboard, text: 'Bảng điều khiển' },
  { to: '/student/profile', icon: User, text: 'Thông tin cá nhân' },
  { to: '/student/grades', icon: GraduationCap, text: 'Bảng điểm' },
  { to: '/student/notifications', icon: Bell, text: 'Thông báo' },
];

const teacherNavLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, text: 'Bảng điều khiển' },
  { to: '/admin/students', icon: User, text: 'Quản lý sinh viên' },
  { to: '/admin/courses', icon: BookOpen, text: 'Quản lý môn học' },
  { to: '/admin/grades', icon: GraduationCap, text: 'Quản lý điểm' },
  { to: '/admin/reports', icon: BarChart2, text: 'Báo cáo & Thống kê' },
  { to: '/admin/notifications', icon: Bell, text: 'Gửi thông báo' },
];

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navLinks = user?.role === Role.STUDENT ? studentNavLinks : teacherNavLinks;

  const NavItem: React.FC<{ to: string; icon: React.ElementType; text: string }> = ({ to, icon: Icon, text }) => {
    const isActive = location.pathname.startsWith(to);
    return (
      <NavLink
        to={to}
        onClick={() => setSidebarOpen(false)}
        className={({ isActive }) =>
          `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
            isActive
              ? 'bg-blue-600 text-white'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`
        }
      >
        <Icon className="w-5 h-5 mr-3" />
        <span>{text}</span>
      </NavLink>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center">
          <GraduationCap className="w-8 h-8 text-blue-600" />
          <span className="ml-2 text-xl font-bold text-gray-800 dark:text-white">QLSV</span>
        </div>
        <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-gray-500 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
        >
            <ChevronsLeft className="h-6 w-6" />
        </button>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navLinks.map((link) => (
          <NavItem key={link.to} {...link} />
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700">
         <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          <LogOut className="w-5 h-5 mr-3" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile sidebar */}
      <div
        className={`fixed inset-0 z-40 flex lg:hidden transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white dark:bg-gray-800">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              onClick={() => setSidebarOpen(false)}
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          {sidebarContent}
        </div>
        <div className="flex-shrink-0 w-14" aria-hidden="true"></div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
            {sidebarContent}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
