import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar/Navbar';
import LeftSidebar from './components/LeftSidebar/LeftSidebar';
import RightSidebar from './components/RightSidebar/RightSidebar';
import Stories from './components/Stories/Stories';
import CreatePost from './components/CreatePost/CreatePost';
import { MessageCircle, Share, MoreHorizontal } from 'lucide-react';
import Profile from './components/Profile/Profile.jsx';
import ProfileSettings from './components/ProfileSettings/ProfileSettings.jsx';

// Placeholder components for all pages
const HomePage = ({ darkMode }) => (
  <>
    <Stories darkMode={darkMode} />
    <CreatePost darkMode={darkMode} />
    {/* You can add posts or whatever here if needed */}
    
  </>
);

const ProfilePage = () => (
  <>
    <Profile/>
  </>
);


// Localization
const translations = {
  en: {
    trending: 'Trending',
    messages: 'Messages',
    savedPosts: 'Saved Posts',
    peopleYouMayKnow: 'People You May Know',
    search: 'Search',
    settings: 'Settings',
    profile: 'Profile',
    language: 'Ar',
  },
  ar: {
    trending: 'الشائع',
    messages: 'الرسائل',
    savedPosts: 'المحفوظات',
    peopleYouMayKnow: 'قد تعرفهم',
    search: 'بحث',
    settings: 'الإعدادات',
    profile: 'الملف الشخصي',
    language: 'En',
  },
};

const TrendingPage = ({ t }) => (
  <div className="full h-screen p-6">
    <h2 className="text-2xl font-semibold ">{t.trending}</h2>
    <p>This is the trending page content.</p>
  </div>
);

const MessagesPage = ({ t }) => (
  <div className="p-6">
    <h2 className="text-2xl font-semibold mb-4">{t.messages}</h2>
    <p>This is the messages page content.</p>
  </div>
);

const SavedPostsPage = ({ t }) => (
  <div className="p-6">
    <h2 className="text-2xl font-semibold mb-4">{t.savedPosts}</h2>
    <p>This is the saved posts page content.</p>
  </div>
);

const PeopleYouMayKnowPage = ({ t }) => (
  <div className="p-6">
    <h2 className="text-2xl font-semibold mb-4">{t.peopleYouMayKnow}</h2>
    <p>This is the people you may know page content.</p>
  </div>
);

const SearchPage = ({ t }) => (
  <div className="p-6">
    <h2 className="text-2xl font-semibold mb-4">{t.search}</h2>
    <p>This is the search page content.</p>
  </div>
);

const SettingsPage = () => (
  <>
    <ProfileSettings/>
  </>
);

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en');

  const baseClasses = darkMode ? 'dark bg-gray-700 text-white' : 'bg-gray-40 text-gray-900';

  return (
    <Router>
      <div className={`flex min-h-screen ${baseClasses}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        {/* Language Toggle Button */}
        <button
          onClick={toggleLang}
          className="fixed top-4 right-7 z-50 px-3 py-1 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700"
        >
          {t.language}
        </button>
        <div className="flex pt-16 w-full">
          <LeftSidebar darkMode={darkMode} />
          {/* Main Content */}
          <main className="flex-1 ml-90 mr-80 p-6">
            <Routes>
              <Route path="/" element={<HomePage darkMode={darkMode} t={t} />} />
              <Route path="/profile" element={<ProfilePage t={t} />} />
              <Route path="/trending" element={<TrendingPage t={t} />} />
              <Route path="/messages" element={<MessagesPage t={t} />} />
              <Route path="/saved-posts" element={<SavedPostsPage t={t} />} />
              <Route path="/people-you-may-know" element={<PeopleYouMayKnowPage t={t} />} />
              <Route path="/search" element={<SearchPage t={t} />} />
              <Route path="/settings" element={<SettingsPage t={t} />} />
              {/* Redirect unknown routes to Home */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <RightSidebar darkMode={darkMode} />
        </div>
      </div>
    </Router>
  );
};

export default App;


