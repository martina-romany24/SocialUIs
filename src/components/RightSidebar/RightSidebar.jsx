import React from 'react';

const RightSidebar = ({ darkMode }) => {
  const suggestedPeople = [
    { id: 1, name: 'Sarah Chen', mutualFriends: 3, avatar: '👩‍💼' },
    { id: 2, name: 'Mike Rodriguez', mutualFriends: 5, avatar: '👨‍🎨' },
    { id: 3, name: 'Emma Wilson', mutualFriends: 2, avatar: '👩‍🔬' }
  ];

  const trendingTopics = ['#TechNews', '#WebDev', '#AI', '#Startup', '#Design'];

  return (
    <aside className={`fixed right-0 top-16 bottom-0 w-80 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-l ${darkMode ? 'border-gray-700' : 'border-gray-200'} overflow-y-auto`}>
      <div className="p-6">
        {/* People You May Know */}
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6 mb-6`}>
          <h3 className="text-lg font-semibold mb-4">People You May Know</h3>
          <div className="space-y-4">
            {suggestedPeople.map((person) => (
              <div key={person.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-lg">
                    {person.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{person.name}</p>
                    <p className="text-xs text-gray-500">{person.mutualFriends} mutual friends</p>
                  </div>
                </div>
                <button className="px-3 py-1 bg-purple-500 text-white text-sm rounded-full hover:bg-purple-600 transition-colors">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Now */}
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6`}>
          <h3 className="text-lg font-semibold mb-4">Trending Now</h3>
          <div className="space-y-3">
            {trendingTopics.map((topic, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-purple-500 font-medium cursor-pointer hover:text-purple-600 transition-colors">
                  {topic}
                </span>
                <span className="text-xs text-gray-500 bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full">
                  Hot
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;