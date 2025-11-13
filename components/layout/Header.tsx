
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_STUDENTS } from '../../data/mockData';
import { Menu } from 'lucide-react';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { user } = useAuth();

  const student = MOCK_STUDENTS.find(s => s.id === user?.id);
  const displayName = student ? student.fullName : user?.username;

  return (
    <header className="relative z-10 flex-shrink-0 flex h-16 bg-white dark:bg-gray-800 shadow">
      <button
        onClick={() => setSidebarOpen(true)}
        className="px-4 border-r border-gray-200 dark:border-gray-700 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 lg:hidden"
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" />
      </button>
      <div className="flex-1 px-4 flex justify-between">
        <div className="flex-1 flex">
          {/* Search bar can go here if needed */}
        </div>
        <div className="ml-4 flex items-center md:ml-6">
          <span className="text-gray-700 dark:text-gray-300">
            Xin chào, <span className="font-medium">{displayName}</span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
