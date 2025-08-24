import React, { useState, useRef } from 'react';
import { Plus, X, Upload, Image, Video } from 'lucide-react';

const Stories = ({ darkMode }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [userStories, setUserStories] = useState([]);
  const fileInputRef = useRef(null);

  const defaultStories = [
    { id: 2, name: 'Sarah Chen', avatar: null, color: 'bg-pink-200' },
    { id: 3, name: 'Mike Rodriguez', avatar: null, color: 'bg-blue-200' },
    // { id: 4, name: 'Emma Wilson', avatar: null, color: 'bg-green-200' },
    // { id: 5, name: 'Alex Thompson', avatar: null, color: 'bg-purple-200' },
    // { id: 6, name: 'Lisa Park', avatar: null, color: 'bg-yellow-200' }
  ];

  // Combine Add Story button, user's stories, then other stories
  const stories = [
    { id: 1, name: 'Add Story', avatar: null, isAdd: true },
    ...userStories,
    ...defaultStories
  ];

  const handleAddStoryClick = () => {
    setShowUploadModal(true);
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check if file is image or video
      const fileType = file.type.split('/')[0];
      if (fileType === 'image' || fileType === 'video') {
        setSelectedFile(file);
        
        // Create preview URL
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      } else {
        alert('Please select an image or video file');
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCloseModal = () => {
    setShowUploadModal(false);
    setSelectedFile(null);
    // Don't revoke URL if it's being used by a published story
    if (previewUrl && !userStories.some(story => story.previewUrl === previewUrl)) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
  };

  const handlePublishStory = () => {
    if (selectedFile) {
      // Create new story object - preserve the preview URL
      const newStory = {
        id: Date.now(), // Simple ID generation
        name: 'Your Story',
        avatar: null,
        color: 'bg-gradient-to-br from-purple-400 to-pink-400',
        file: selectedFile,
        previewUrl: previewUrl, // Keep this for display
        isUserStory: true
      };

      // Add to user stories
      setUserStories(prev => [newStory, ...prev]);
      
      // Here you would typically upload the file to your server
      console.log('Publishing story with file:', selectedFile);
      
      // Close modal and reset form (but preserve URL for the story)
      setShowUploadModal(false);
      setSelectedFile(null);
      setPreviewUrl(null);
      
     
    }
  };

  const isVideo = selectedFile?.type.startsWith('video/');

  return (
    <>
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 mb-6 shadow-lg border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Stories</h2>
          <div className="flex space-x-2">
            <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            </button>
          </div>
        </div>
        
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {stories.map((story) => (
            <div key={story.id} className="flex-shrink-0">
              {story.isAdd ? (
                <div 
                  onClick={handleAddStoryClick}
                  className={`w-20 h-28 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform border-2 border-dashed ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}
                >
                  <Plus className="w-6 h-6 text-purple-500 mb-2" />
                  <span className="text-xs text-center font-medium">Add Story</span>
                </div>
              ) : (
                <div className="cursor-pointer hover:scale-105 transition-transform">
                  <div className={`w-20 h-28 rounded-2xl flex items-center justify-center text-2xl mb-2 relative overflow-hidden ${story.isUserStory ? 'bg-black' : story.color}`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    {story.isUserStory && story.previewUrl ? (
                      story.file?.type.startsWith('video/') ? (
                        <video 
                          src={story.previewUrl} 
                          className="w-full h-full object-cover absolute inset-0"
                          muted
                          poster=""
                        />
                      ) : (
                        <img 
                          src={story.previewUrl} 
                          alt="Your story" 
                          className="w-full h-full object-cover absolute inset-0"
                        />
                      )
                    ) : (
                      <span className="relative z-10">{story.avatar}</span>
                    )}
                    {story.isUserStory && (
                      <div className="absolute bottom-1 right-1 w-4 h-4 bg-purple-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <p className="text-xs text-center font-medium truncate w-20">{story.name}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Add to Story</h3>
              <button 
                onClick={handleCloseModal}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!selectedFile ? (
              <div className="space-y-4">
                <button
                  onClick={handleUploadClick}
                  className={`w-full p-6 border-2 border-dashed ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-50'} rounded-2xl flex flex-col items-center justify-center hover:bg-opacity-80 transition-colors`}
                >
                  <Upload className="w-12 h-12 text-purple-500 mb-3" />
                  <p className="text-lg font-medium mb-2">Upload Photo or Video</p>
                  <p className="text-sm text-gray-500 text-center">
                    Click to browse your files
                  </p>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleUploadClick}
                    className={`p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl flex flex-col items-center hover:scale-105 transition-transform`}
                  >
                    <Image className="w-8 h-8 text-blue-500 mb-2" />
                    <span className="text-sm font-medium">Photo</span>
                  </button>
                  
                  <button
                    onClick={handleUploadClick}
                    className={`p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl flex flex-col items-center hover:scale-105 transition-transform`}
                  >
                    <Video className="w-8 h-8 text-green-500 mb-2" />
                    <span className="text-sm font-medium">Video</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File Preview */}
                <div className="relative rounded-2xl overflow-hidden bg-black">
                  {isVideo ? (
                    <video 
                      src={previewUrl} 
                      controls 
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className="w-full h-64 object-cover"
                    />
                  )}
                  
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      if (previewUrl) {
                        URL.revokeObjectURL(previewUrl);
                      }
                      setPreviewUrl(null);
                    }}
                    className="absolute top-2 right-2 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* File Info */}
                <div className={`p-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl`}>
                  <p className="text-sm font-medium truncate">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {isVideo ? 'Video' : 'Image'}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      if (previewUrl) {
                        URL.revokeObjectURL(previewUrl);
                      }
                      setPreviewUrl(null);
                    }}
                    className={`flex-1 py-3 px-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-xl font-medium hover:opacity-80 transition-opacity`}
                  >
                    Change File
                  </button>
                  
                  <button
                    onClick={handlePublishStory}
                    className="flex-1 py-3 px-4 bg-purple-500 text-purple rounded-xl font-medium hover:bg-purple-600 transition-colors"
                  >
                    Share Story
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </>
  );
};

export default Stories;