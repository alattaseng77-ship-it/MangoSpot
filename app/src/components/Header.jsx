import React from 'react';
import { Menu, Bell, User, LogOut } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 fixed w-full z-30 top-0 h-16 flex items-center justify-between px-4">
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-md text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={24} />
        </button>
        <div className="ml-4 flex items-center">
          <img className="h-8 w-auto" src="/dist/img/logo-dark.png" alt="Aljawhara Net" />
          <span className="ml-2 text-xl font-bold text-primary">Aljawhara Net</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
        </button>
        <div className="flex items-center space-x-2 border-l pl-4 ml-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-900">Administrator</p>
            <p className="text-xs text-gray-500">Online</p>
          </div>
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
            A
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
