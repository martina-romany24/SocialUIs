/* eslint-disable no-unused-vars */
// import React from 'react';
// import { 
//   Home, 
//   User, 
//   Plus, 
//   TrendingUp, 
//   MessageCircle, 
//   Bookmark, 
//   Users, 
//   Search, 
//   Settings 
// } from 'lucide-react';

// const LeftSidebar = ({ darkMode, activeTab, setActiveTab }) => {
//   const sidebarItems = [
//     { icon: Home, label: 'Home' },
//     { icon: User, label: 'Profile' ,path: '../Profile/Profile.jsx' },
//     { icon: TrendingUp, label: 'Trending' },
//     { icon: MessageCircle, label: 'Messages' },
//     { icon: Bookmark, label: 'Saved Posts' },
//     { icon: Users, label: 'People You May Know' },
//     { icon: Search, label: 'Search' },
//     { icon: Settings, label: 'Settings' }
//   ];

//   return (
// <aside className={`fixed left-0 top-16 bottom-0 w-64 ${darkMode ? 'bg-gray-800' : 'bg-white'} overflow-y-auto`}>
//   <div className="p-6">
//     <nav className="space-y-2">
    
//       {sidebarItems.map((item, index) => (
//         <button
//         key={index}
//         onClick={() => setActiveTab(item.label)}
//         className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all hover:bg-#0073B6 scale-105 ${
//           activeTab === item.label 
//             ? 'shadow-md' 
//             : `${darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`
//         }`}
//         >
//           <item.icon className="w-5 h-5" />
//           <span className="font-medium">{item.label}</span>
//         </button>
//       ))}
//     </nav>
//   </div>
// </aside>


//   );
// };

// export default LeftSidebar;

import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  User, 
  Plus, 
  TrendingUp, 
  MessageCircle, 
  Bookmark, 
  Users, 
  Search, 
  Settings 
} from 'lucide-react';

const LeftSidebar = ({ darkMode }) => {
  const sidebarItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: User, label: 'Profile', path: '/profile' },
    
    { icon: TrendingUp, label: 'Trending', path: '/trending' },
    { icon: MessageCircle, label: 'Messages', path: '/messages' },
    { icon: Bookmark, label: 'Saved Posts', path: '/saved-posts' },
    { icon: Users, label: 'People You May Know', path: '/people-you-may-know' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className={`fixed left-0 top-16 bottom-0 w-64 ${darkMode ? 'bg-gray-800' : 'bg-white'} overflow-y-auto`}>
      <div className="p-6">
        <nav className="space-y-2">
          {sidebarItems.map(({ icon: Icon, label, path }) => (
            <NavLink
              key={label}
              to={path}
              end={path === '/'} // exact matching for home
              className={({ isActive }) =>
                `w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all hover:scale-105 ${
                  isActive
                    ? 'shadow-md bg-gray-100 text-white'
                    : darkMode
                    ? 'hover:bg-gray-700 text-gray-300'
                    : 'hover:bg-gray-100 text-gray-700'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default LeftSidebar;
