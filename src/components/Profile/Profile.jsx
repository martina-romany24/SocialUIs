// import React, { useState } from 'react';
// import { MapPin, Calendar, Link, Camera, Edit, MoreHorizontal } from 'lucide-react';

// const Profile = () => {
//   const [activeTab, setActiveTab] = useState('Posts');

//   const tabs = ['Posts','Media', 'Followers'];

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header Background */}
//       <div className="relative h-48 bg-gradient-to-br from-purple-300 via-purple-200 to-pink-200 overflow-hidden">
//         <div className="absolute inset-0 bg-opacity-10"></div>
        
//         {/* Camera Icon */}
//         <div className="absolute top-6 right-6">
//           <div className="w-10 h-10 bg-gray-400 bg-opacity-30 rounded-full flex items-center justify-center hover:bg-opacity-40 cursor-pointer transition-all">
//             <Camera className="w-5 h-5 text-gray-600" />
//           </div>
//         </div>
//       </div>

//       {/* Main Container - Centered with max width */}
//       <div className="max-w-4xl mx-auto relative -mt-24 px-6">
//         <div className="bg-gray rounded-2xl shadow-lg overflow-hidden">
          
//           {/* Profile Header Section */}
//           <div className="px-8 pt-16 pb-6">
//             {/* Profile Picture */}
//             <div className="absolute top-6 left-8">
//               <div className="relative">
//                 <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
//                   <img 
//                     src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face" 
//                     alt="John Doe"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-purple-600 transition-colors">
//                   <Camera className="w-3 h-3 text-white" />
//                 </div>
//               </div>
//             </div>

//             {/* Edit Profile Button */}
//             <div className="flex justify-end mb-4">
//               <button className="flex items-center space-x-2 px-5 py-2 bg-purple-500 text-purple-500 rounded-lg hover:bg-purple-600 transition-all shadow-md text-sm font-medium">
//                 <Edit className="w-4 h-4" />
//                 <span>Edit Profile</span>
//               </button>
//             </div>

//             {/* Profile Info */}
//             <div className="mb-6">
//               <h2 className="text-2xl font-bold text-gray-900 mb-1">John Doe</h2>
//               <p className="text-gray-600 mb-3">Software Developer & Creative Thinker</p>
              
//               {/* Profile Details */}
//               <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
//                 <div className="flex items-center space-x-1">
//                   <MapPin className="w-4 h-4" />
//                   <span>New York, NY</span>
//                 </div>
//                 <div className="flex items-center space-x-1">
//                   <Calendar className="w-4 h-4" />
//                   <span>Joined March 2024</span>
//                 </div>
//                 <div className="flex items-center space-x-1">
//                   <Link className="w-4 h-4" />
//                   <span className="text-purple-600 hover:underline cursor-pointer">johndoe.dev</span>
//                 </div>
//               </div>

//               {/* Mood Status */}
//               <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full text-sm">
//                 <span className="font-medium">Feeling creative</span>
//                 <span>🤔</span>
//               </div>
//             </div>

//             {/* Stats */}
//             <div className="flex space-x-8 pb-6 border-b border-gray-100">
//               <div className="text-center cursor-pointer hover:opacity-80 transition-opacity">
//                 <div className="text-xl font-bold text-gray-900">1,234</div>
//                 <div className="text-gray-500 text-sm">Posts</div>
//               </div>
//               <div className="text-center cursor-pointer hover:opacity-80 transition-opacity">
//                 <div className="text-xl font-bold text-gray-900">5,678</div>
//                 <div className="text-gray-500 text-sm">Followers</div>
//               </div>
//               <div className="text-center cursor-pointer hover:opacity-80 transition-opacity">
//                 <div className="text-xl font-bold text-gray-900">890</div>
//                 <div className="text-gray-500 text-sm">Following</div>
//               </div>
//             </div>

//             {/* Navigation Tabs */}
//             <div className="flex mt-6 -mb-6 border-b border-gray-100">
//               {tabs.map((tab) => (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`px-6 py-3 text-sm font-medium transition-all relative ${
//                     activeTab === tab
//                       ? 'text-gray-900'
//                       : 'text-gray-500 hover:text-gray-700'
//                   }`}
//                 >
//                   {tab}
//                   {activeTab === tab && (
//                     <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></div>
//                   )}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="mt-6">
//           {activeTab === 'Posts' && (
//             <div className="space-y-4">
//               {/* Sample Post */}
//               <div className="bg-gray rounded-xl shadow-md p-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center space-x-3">
//                     <img 
//                       src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
//                       alt="John Doe"
//                       className="w-10 h-10 rounded-full object-cover"
//                     />
//                     <div>
//                       <h3 className="font-semibold text-gray-900 text-sm">John Doe</h3>
//                       <div className="flex items-center space-x-2 text-xs text-gray-500">
//                         <span>1 hour ago</span>
//                         <div className="flex items-center space-x-1">
//                           <MapPin className="w-3 h-3" />
//                           <span>New York, NY</span>
//                         </div>
//                         <div className="inline-flex items-center space-x-1 bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
//                           <span>Creative</span>
//                           <span>🤔</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                   <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
//                     <MoreHorizontal className="w-4 h-4 text-gray-400" />
//                   </button>
//                 </div>
                
//                 <div className="text-gray-700 text-sm leading-relaxed mb-4">
//                   <p>Just finished working on an amazing new project! The creative process never gets old. There's something magical about turning ideas into reality through code. ✨</p>
//                 </div>
                
//                 <div className="flex items-center space-x-6 pt-3 border-t border-gray-50">
//                   <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
//                     <span>❤️</span>
//                     <span className="text-sm">24</span>
//                   </button>
//                   <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
//                     <span>💬</span>
//                     <span className="text-sm">8</span>
//                   </button>
//                   <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
//                     <span>🔄</span>
//                     <span className="text-sm">3</span>
//                   </button>
//                 </div>
//               </div>

//               {/* Load More */}
//               <div className="text-center py-8">
//                 <button className="px-6 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-sm">
//                   Load more posts
//                 </button>
//               </div>
//             </div>
//           )}

//           {activeTab !== 'Posts' && (
//             <div className="bg-gray rounded-xl shadow-md p-12 text-center">
//               <div className="text-gray-400">
//                 <div className="text-3xl mb-3">
//                   {activeTab === 'Moods' && '😊'}
//                   {activeTab === 'Media' && '📸'}
//                   {activeTab === 'Followers' && '👥'}
//                 </div>
//                 <p className="text-gray-500">
//                   {activeTab} content will appear here
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
      
//       {/* Bottom Spacing */}
//       <div className="h-12"></div>
//     </div>
//   );
// };

// export default Profile;


import React, { useState } from 'react';
import { MapPin, Calendar, Link, Camera, Edit, MoreHorizontal, X, Check, MessageCircle, Share, Heart, Repeat2, Plus, UserPlus } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Posts');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showPostMenu, setShowPostMenu] = useState(null);
  const [newPost, setNewPost] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);
  
  // Profile data state
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    title: 'Software Developer & Creative Thinker',
    location: 'New York, NY',
    website: 'johndoe.dev',
    mood: 'Feeling creative',
    moodEmoji: '🤔',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=400&fit=crop',
    posts: 1234,
    followers: 5678,
    following: 890
  });

  // Temporary state for editing
  const [editData, setEditData] = useState({ ...profileData });

  // Posts state
  const [posts, setPosts] = useState([
    {
      id: 1,
      content: "Just finished working on an amazing new project! The creative process never gets old. There's something magical about turning ideas into reality through code. ✨",
      timeAgo: "1 hour ago",
      likes: 24,
      comments: 8,
      shares: 3,
      liked: false,
      shared: false
    },
    {
      id: 2,
      content: "Beautiful sunset today! Sometimes you need to step away from the screen and appreciate the simple things in life. Nature always provides the best inspiration. 🌅",
      timeAgo: "3 hours ago",
      likes: 45,
      comments: 12,
      shares: 7,
      liked: true,
      shared: false
    }
  ]);

  // Media state
  const [media] = useState([
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=300&h=300&fit=crop'
  ]);

  // Followers state
  const [followers] = useState([
    { id: 2, name: 'Mike Chen', title: 'Full Stack Developer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { id: 3, name: 'Emma Davis', title: 'Product Manager', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { id: 4, name: 'Alex Rodriguez', title: 'Data Scientist', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' }
  ]);

  const tabs = ['Posts', 'Media'];

  // Profile functions
  const handleSaveProfile = () => {
    setProfileData({ ...editData });
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setEditData({ ...profileData });
    setIsEditingProfile(false);
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleInputChange('profileImage', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleInputChange('coverImage', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Post functions
  const handleLike = (postId) => {
    setPosts(prevPosts => prevPosts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            liked: !post.liked, 
            likes: post.liked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const handleShare = (postId) => {
    setPosts(prevPosts => prevPosts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            shared: !post.shared, 
            shares: post.shared ? post.shares - 1 : post.shares + 1 
          }
        : post
    ));
  };

  const handleComment = (postId) => {
    // Simulate opening comment section
    alert(`Opening comments for post ${postId}`);
  };

  const handleAddPost = () => {
    if (newPost.trim()) {
      const newPostObj = {
        id: posts.length + 1,
        content: newPost,
        timeAgo: "Just now",
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false,
        shared: false
      };
      setPosts([newPostObj, ...posts]);
      setNewPost('');
      setShowNewPost(false);
      // Update post count
      setProfileData(prev => ({ ...prev, posts: prev.posts + 1 }));
    }
  };

  const handleDeletePost = (postId) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
    setProfileData(prev => ({ ...prev, posts: prev.posts - 1 }));
    setShowPostMenu(null);
  };

  const handleEditPost = (postId) => {
    alert(`Edit post ${postId} - Feature coming soon!`);
    setShowPostMenu(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Background */}
      <div 
        className="relative h-48 bg-gradient-to-br from-purple-300 via-purple-200 to-pink-200 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${isEditingProfile ? editData.coverImage || 'none' : profileData.coverImage || 'none'})`,
          backgroundBlendMode: profileData.coverImage ? 'overlay' : 'normal'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-300 via-purple-200 to-pink-200 opacity-70"></div>
        
        {/* Camera Icon for Cover Photo */}
        <div className="absolute top-6 right-6">
          {!isEditingProfile ? (
            <button 
              onClick={() => setIsEditingProfile(true)}
              className="w-10 h-10 bg-purple-500 bg-opacity-30 rounded-full flex items-center justify-center hover:bg-opacity-50 cursor-pointer transition-all"
            >
              <Camera className="w-5 h-5 text-white" />
            </button>
          ) : (
            <label className="w-10 h-10 bg-gray-200 bg-opacity-30 rounded-full flex items-center justify-center hover:bg-opacity-50 cursor-pointer transition-all">
              <Camera className="w-5 h-5 text-purple-500" />
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverImageUpload}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      {/* Main Container - Centered with max width */}
      <div className="max-w-4xl mx-auto relative -mt-24 px-6">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          
          {/* Profile Header Section */}
          <div className="px-8 pt-16 pb-6">
            {/* Profile Picture */}
            <div className="absolute top-6 left-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                  <img 
                    src={isEditingProfile ? editData.profileImage : profileData.profileImage}
                    alt={profileData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {!isEditingProfile && (
                  <label className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-purple-600 transition-colors">
                    <Camera className="w-3 h-3 text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Edit Profile Button */}
            <div className="flex justify-end mb-4">
              {!isEditingProfile ? (
                <button 
                  onClick={() => setIsEditingProfile(true)}
                  className="flex items-center space-x-2 px-5 py-2 bg-purple-500 text-purple-500 rounded-lg hover:bg-purple-600 transition-all shadow-md text-sm font-medium"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button 
                    onClick={handleCancelEdit}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-all text-sm font-medium"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                  <button 
                    onClick={handleSaveProfile}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-purple-500 rounded-lg hover:bg-green-600 transition-all text-sm font-medium"
                  >
                    <Check className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="mb-6">
              {!isEditingProfile ? (
                <>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">{profileData.name}</h2>
                  <p className="text-gray-600 mb-3">{profileData.title}</p>
                </>
              ) : (
                <div className="space-y-3 mb-3">
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full text-2xl font-bold text-gray-900 bg-transparent border-b-2 border-gray-200 focus:border-purple-500 outline-none pb-1"
                    placeholder="Your name"
                  />
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full text-gray-600 bg-transparent border-b-2 border-gray-200 focus:border-purple-500 outline-none pb-1"
                    placeholder="Your title/bio"
                  />
                </div>
              )}
              
              {/* Profile Details */}
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                {!isEditingProfile ? (
                  <>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{profileData.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Joined March 2024</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Link className="w-4 h-4" />
                      <a href={`https://${profileData.website}`} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline cursor-pointer">
                        {profileData.website}
                      </a>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col space-y-2 w-full">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <input
                        type="text"
                        value={editData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="flex-1 bg-transparent border-b border-gray-200 focus:border-purple-500 outline-none pb-1"
                        placeholder="Your location"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Link className="w-4 h-4" />
                      <input
                        type="text"
                        value={editData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        className="flex-1 bg-transparent border-b border-gray-200 focus:border-purple-500 outline-none pb-1"
                        placeholder="Your website"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Mood Status */}
              {!isEditingProfile ? (
                <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full text-sm">
                  <span className="font-medium">{profileData.mood}</span>
                  <span>{profileData.moodEmoji}</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 mb-4">
                  <input
                    type="text"
                    value={editData.mood}
                    onChange={(e) => handleInputChange('mood', e.target.value)}
                    className="bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full text-sm border-none outline-none"
                    placeholder="Your mood"
                  />
                  <input
                    type="text"
                    value={editData.moodEmoji}
                    onChange={(e) => handleInputChange('moodEmoji', e.target.value)}
                    className="w-12 text-center bg-purple-100 text-purple-700 px-2 py-1.5 rounded-full text-sm border-none outline-none"
                    placeholder="😊"
                  />
                </div>
              )}

              {/* Photo Selection - Only show when editing */}
              {isEditingProfile && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Change Profile Photo</h3>
                  
                  {/* File Upload for Profile Photo */}
                  <div className="mb-4">
                    <label className="flex items-center justify-center w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 cursor-pointer transition-colors">
                      <Camera className="w-4 h-4 mr-2" />
                      Upload Profile Photo from PC
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <h3 className="text-sm font-medium text-gray-900 mb-3 mt-6">Change Cover Photo</h3>
                  
                  {/* File Upload for Cover Photo */}
                  <div className="mb-4">
                    <label className="flex items-center justify-center w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 cursor-pointer transition-colors">
                      <Camera className="w-4 h-4 mr-2" />
                      Upload Cover Photo from PC
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCoverImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Cover Photo Preview */}
                  {editData.coverImage && (
                    <div className="mt-4">
                      <p className="text-xs text-gray-600 mb-2">Cover Photo Preview:</p>
                      <div className="w-full h-32 rounded-lg overflow-hidden bg-gray-100">
                        <img 
                          src={editData.coverImage} 
                          alt="Cover preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="flex space-x-8 pb-6 border-b border-gray-100">
              <button 
                onClick={() => setActiveTab('Posts')}
                className="text-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="text-xl font-bold text-gray-900">{profileData.posts.toLocaleString()}</div>
                <div className="text-gray-500 text-sm">Posts</div>
              </button>
              <button 
                onClick={() => setActiveTab('Followers')}
                className="text-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="text-xl font-bold text-gray-900">{profileData.followers.toLocaleString()}</div>
                <div className="text-gray-500 text-sm">Followers</div>
              </button>
              <div className="text-center cursor-pointer hover:opacity-80 transition-opacity">
                <div className="text-xl font-bold text-gray-900">{profileData.following}</div>
                <div className="text-gray-500 text-sm">Following</div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex mt-6 -mb-6 border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium transition-all relative ${
                    activeTab === tab
                      ? 'text-gray-900'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-6">
          {activeTab === 'Posts' && (
            <div className="space-y-4">
              {/* New Post Button */}
              <div className="bg-white rounded-xl shadow-md p-6">
                {!showNewPost ? (
                  <button 
                    onClick={() => setShowNewPost(true)}
                    className="flex items-center space-x-3 w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <img 
                      src={profileData.profileImage}
                      alt={profileData.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="text-gray-500 flex-1 text-left">What's on your mind, {profileData.name.split(' ')[0]}?</span>
                    <Plus className="w-5 h-5 text-gray-400" />
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={profileData.profileImage}
                        alt={profileData.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <textarea
                          value={newPost}
                          onChange={(e) => setNewPost(e.target.value)}
                          placeholder="Share your thoughts..."
                          className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:border-purple-500"
                          rows="3"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => {
                          setShowNewPost(false);
                          setNewPost('');
                        }}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleAddPost}
                        disabled={!newPost.trim()}
                        className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                      >
                        Post
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Posts */}
              {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={profileData.profileImage}
                        alt={profileData.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{profileData.name}</h3>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>{post.timeAgo}</span>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{profileData.location}</span>
                          </div>
                          <div className="inline-flex items-center space-x-1 bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                            <span>feeling {profileData.mood.replace('Feeling ', '')}</span>
                            <span>{profileData.moodEmoji}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <button 
                        onClick={() => setShowPostMenu(showPostMenu === post.id ? null : post.id)}
                        className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4 text-gray-400" />
                      </button>
                      {showPostMenu === post.id && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 w-32">
                          <button 
                            onClick={() => handleEditPost(post.id)}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                          >
                            Edit post
                          </button>
                          <button 
                            onClick={() => handleDeletePost(post.id)}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600"
                          >
                            Delete post
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-gray-700 text-sm leading-relaxed mb-4">
                    <p>{post.content}</p>
                  </div>
                  
                  <div className="flex items-center space-x-6 pt-3 border-t border-gray-50">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 transition-colors ${
                        post.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button 
                      onClick={() => handleComment(post.id)}
                      className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button 
                      onClick={() => handleShare(post.id)}
                      className={`flex items-center space-x-2 transition-colors ${
                        post.shared ? 'text-green-500' : 'text-gray-500 hover:text-green-500'
                      }`}
                    >
                      <Repeat2 className="w-5 h-5" />
                      <span className="text-sm">{post.shares}</span>
                    </button>
                  </div>
                </div>
              ))}
            
            </div>
          )
          }

          {activeTab === 'Media' && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {media.map((image, index) => (
                  <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden hover:opacity-90 transition-opacity cursor-pointer">
                    <img 
                      src={image} 
                      alt={`Media ${index + 1}`}
                      className="w-full h-full object-cover"
                      onClick={() => alert(`Opening media ${index + 1} in full view`)}
                    />
                  </div>
                ))}
              </div>
              {media.length === 0 && (
                <div className="text-center py-12">
                  <Camera className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No media uploaded yet</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'Followers' && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="space-y-4">
                {followers.map((follower) => (
                  <div key={follower.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={follower.image}
                        alt={follower.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{follower.name}</h3>
                        <p className="text-sm text-gray-500">{follower.title}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => alert(`Following ${follower.name}`)}
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Follow</span>
                    </button>
                  </div>
                ))}
              </div>
              {followers.length === 0 && (
                <div className="text-center py-12">
                  <UserPlus className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No followers yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Bottom Spacing */}
      <div className="h-12"></div>
    </div>
  );
};

export default Profile;