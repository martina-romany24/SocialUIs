import React, { useState } from 'react';
import { User, Camera, Upload, X, ChevronDown } from 'lucide-react';

const ProfileSettings = () => {
  const [formData, setFormData] = useState({
    displayName: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    website: 'johndoe.dev',
    bio: 'Software Developer & Creative Thinker',
    mood: 'Cool'
  });

  const [profileImage, setProfileImage] = useState('/src/assets/profilepic.jpg');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const moods = [
    { value: 'Cool', emoji: '😎' },
    { value: 'Happy', emoji: '😊' },
    { value: 'Excited', emoji: '🚀' },
    { value: 'Focused', emoji: '🎯' },
    { value: 'Creative', emoji: '🎨' },
    { value: 'Relaxed', emoji: '😌' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfileImage('/api/placeholder/120/120');
  };

  const handleSave = () => {
    console.log('Saving profile data:', formData);
    alert('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-white from-slate-50 to-indigo-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <User className="w-6 h-6 text-indigo-600" />
            <h3 className="text-2xl font-bold text-gray-900">Profile Information</h3>
          </div>

          {/* Profile Picture Section */}
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="flex items-start gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-200 shadow-sm bg-gray-100">
                  <img 
                    src={profileImage} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-indigo-600 rounded-full p-1.5 shadow-md">
                  {/* <Camera className="w-3 h-3 text-white" /> */}
                  {!isEditingProfile && (
                                    <label className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-purple-600 transition-colors">
                                      <Camera className="w-3 h-3 text-white" />
                                      <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                      />
                                    </label>
                                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-3 pt-2">
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Profile Picture</h3>
                  <p className="text-sm text-gray-500 mb-4">Update your profile picture</p>
                </div>
                
                <div className="flex gap-3">
                  <label className="cursor-pointer">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700 transition-colors">
                      Upload New
                    </div>
                  </label>
                  
                  <button 
                    onClick={handleRemoveImage}
                    className="px-4 py-2 text-gray-600 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="flex-1 grid grid-cols-1 gap-6">
              {/* Display Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={(e) => handleInputChange('displayName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                />
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">@</span>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                />
              </div>

              {/* Website */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none"
              placeholder="Tell us about yourself..."
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {formData.bio.length}/500
            </div>
          </div>

          {/* Current Mood */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Mood
            </label>
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full md:w-64 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors flex items-center justify-between bg-white"
              >
                <span className="flex items-center gap-2">
                  <span className="text-lg">
                    {moods.find(mood => mood.value === formData.mood)?.emoji}
                  </span>
                  {formData.mood}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute z-10 w-full md:w-64 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                  {moods.map((mood) => (
                    <button
                      key={mood.value}
                      onClick={() => {
                        handleInputChange('mood', mood.value);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-2 transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      <span className="text-lg">{mood.emoji}</span>
                      {mood.value}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Save Changes
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ProfileSettings;