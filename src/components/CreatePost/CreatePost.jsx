// import React, { useState, useCallback, memo, useRef, useEffect } from 'react';
// import {
//   Camera, Smile, Globe, Lock, Users, MoreHorizontal,
//   Edit, Trash, MessageCircle, Share
// } from 'lucide-react';

// const MoodPicker = ({ darkMode, onSelectMood, isOpen, onClose }) => {
//   if (!isOpen) return null;
//   const moods = [
//   { emoji: '😊', name: 'Happy' },
//   { emoji: '😍', name: 'Excited' },
//   { emoji: '😎', name: 'Cool' },
//   { emoji: '🤔', name: 'Thoughtful' },
//   { emoji: '😴', name: 'Tired' },
//   { emoji: '🎉', name: 'Celebrating' },
//   { emoji: '💪', name: 'Motivated' },
//   { emoji: '😊', name: 'Relaxed' },
//   { emoji: '🔥', name: 'Fired Up' },
//   { emoji: '❤️', name: 'In Love' },
//   { emoji: '🎨', name: 'Creative' },
//   { emoji: '🚀', name: 'Ambitious' },
//   ];

//   return (
//     <div className={`absolute mt-2 w-40 rounded-xl shadow z-30 ${darkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-800 border border-gray-200'}`}>
//       {moods.map((mood, idx) => (
//         <button
//           key={idx}
//           onClick={() => {
//             onSelectMood(mood);
//             onClose();
//           }}
//           className="w-full text-left px-4 py-2 text-sm hover:bg-purple-100 dark:hover:bg-gray-700"
//         >
//           {mood.emoji} {mood.name}
//         </button>
//       ))}
//     </div>
//   );
// };

// const PrivacyPicker = ({ darkMode, onSelectPrivacy, isOpen, onClose }) => {
//   if (!isOpen) return null;
//   const options = ['Public', 'Friends', 'Only Me'];

//   return (
//     <div className={`absolute mt-2 w-32 rounded-xl shadow z-30 ${darkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-800 border border-gray-200'}`}>
//       {options.map((option, idx) => (
//         <button
//           key={idx}
//           onClick={() => {
//             onSelectPrivacy(option);
//             onClose();
//           }}
//           className="w-full text-left px-4 py-2 text-sm hover:bg-purple-100 dark:hover:bg-gray-700"
//         >
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// };

// const CreatePost = memo(({ darkMode }) => {
//   const [postText, setPostText] = useState('');
//   const [privacy, setPrivacy] = useState('Public');
//   const [mood, setMood] = useState('');
//   const [image, setImage] = useState(null);
//   const [location, setLocation] = useState('');
//   const [showLocationInput, setShowLocationInput] = useState(false);
//   const [posts, setPosts] = useState([]);
//   const [hasLoadedPosts, setHasLoadedPosts] = useState(false);
//   const [showMoodPicker, setShowMoodPicker] = useState(false);
//   const [showPrivacyPicker, setShowPrivacyPicker] = useState(false);
//   const [showMenuId, setShowMenuId] = useState(null);
//   const [editingPostId, setEditingPostId] = useState(null);
//   const [editText, setEditText] = useState('');
//   const fileInputRef = useRef(null);

//   // Load posts from localStorage
//   useEffect(() => {
//     const savedPosts = localStorage.getItem('posts');
//     if (savedPosts) {
//       setPosts(JSON.parse(savedPosts));
//     }
//     setHasLoadedPosts(true);
//   }, []);

//   // Save posts to localStorage (after load)
//   useEffect(() => {
//     if (hasLoadedPosts) {
//       localStorage.setItem('posts', JSON.stringify(posts));
//     }
//   }, [posts, hasLoadedPosts]);

//   // Convert uploaded image to base64
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImage(reader.result); // base64
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = useCallback(() => {
//     if (!postText.trim() && !image) return;

//     const newPost = {
//       id: Date.now(),
//       author: 'John Doe',
//       avatar: '👨‍💼',
//       time: 'Just now',
//       location,
//       mood: mood ? `${mood.name} ${mood.emoji}` : '',
//       content: postText.trim(),
//       privacy,
//       likes: 0,
//       comments: 0,
//       shares: 0,
//       image,
//       isNew: true,
//       isLiked: false,
//     };

//     setPosts([newPost, ...posts]);
//     setPostText('');
//     setMood('');
//     setPrivacy('Public');
//     setLocation('');
//     setShowLocationInput(false);
//     setImage(null);
//   }, [postText, mood, privacy, image, location, posts]);

//   const handleDelete = (id) => {
//     setPosts(posts.filter(p => p.id !== id));
//   };

//   const handlePhotoClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleGetCurrentLocation = () => {
//   if (!navigator.geolocation) {
//     alert('Geolocation is not supported by your browser');
//     return;
//   }

//   navigator.geolocation.getCurrentPosition(
//     async (position) => {
//       const { latitude, longitude } = position.coords;

//       try {
//         const response = await fetch(
//           `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//         );
//         const data = await response.json();

//         const city = data.address.city || data.address.town || data.address.village || '';
//         const country = data.address.country || '';
//         const displayLocation = [city, country].filter(Boolean).join(', ');

//         setLocation(displayLocation || `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
//       } catch (error) {
//         console.error('Error fetching location name:', error);
//         setLocation(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
//       }
//     },
//     (error) => {
//       alert('Unable to retrieve your location');
//       console.error(error);
//     }
//   );
// };

//   const PrivacyIcon = privacy === 'Public' ? Globe : privacy === 'Friends' ? Users : Lock;

//   return (
//     <>
//       <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-4 mb-4 shadow-md border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//         <div className="flex items-start space-x-3 mb-3">
//           <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
//             <span className="text-white text-sm font-semibold">JD</span>
//           </div>
//           <textarea
//             value={postText}
//             onChange={(e) => setPostText(e.target.value)}
//             placeholder="What's on your mind, John?"
//             className={`flex-1 px-3 py-2 rounded-lg resize-none border-0 ${
//               darkMode ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-900 placeholder-gray-500'
//             } focus:outline-none focus:ring-2 focus:ring-purple-500`}
//             rows="2"
//             maxLength="280"
//           />
//         </div>

//         {image && (
//           <div className="mb-3">
//             <img src={image} alt="Post preview" className="rounded-lg max-h-60 object-cover" />
//           </div>
//         )}

//         {mood && (
//           <div className={`mb-3 px-3 py-1 rounded-full text-sm inline-block ${darkMode ? 'bg-gray-700 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
//             {mood.emoji} {mood.name}
//           </div>
//         )}

//         {showLocationInput && (
//           <input
//             type="text"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             placeholder="Enter your location"
//             className={`mt-2 w-full px-3 py-2 rounded-lg text-sm border focus:outline-none focus:ring-2 ${
//               darkMode ? 'bg-gray-700 text-white border-gray-600 focus:ring-purple-500' : 'bg-gray-100 text-gray-900 border-gray-300 focus:ring-purple-500'
//             }`}
//           />
//         )}

//         <div className="flex items-center justify-between mt-3">
//           <div className="flex space-x-2">
//             <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
//             <button onClick={handlePhotoClick} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
//               <Camera className="w-4 h-4 text-blue-500" />
//               <span className="text-blue-500">Photo</span>
//             </button>

//             <div className="relative">
//               <button onClick={() => setShowMoodPicker(!showMoodPicker)} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
//                 <Smile className="w-4 h-4 text-yellow-500" />
//                 <span className="text-yellow-500">Mood</span>
//               </button>
//               <MoodPicker darkMode={darkMode} onSelectMood={setMood} isOpen={showMoodPicker} onClose={() => setShowMoodPicker(false)} />
//             </div>

//             <button
//   onClick={handleGetCurrentLocation}
//   className="text-green-500 hover: text-sm"
// >
//   Location
// </button>

// {location && (
//   <p className="text-sm mt-2 text-gray-600">📍 {location}</p>
// )}

            

//           </div>

//           <div className="flex items-center space-x-2">
//             <div className="relative">
//               <button onClick={() => setShowPrivacyPicker(!showPrivacyPicker)} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
//                 <PrivacyIcon className="w-3 h-3" />
//                 <span>{privacy}</span>
//               </button>
//               <PrivacyPicker darkMode={darkMode} onSelectPrivacy={setPrivacy} isOpen={showPrivacyPicker} onClose={() => setShowPrivacyPicker(false)} />
//             </div>
//             <button
//               onClick={handleSubmit}
//               disabled={!postText.trim() && !image}
//               className={`px-4 py-1 rounded-full text-sm transition-all ${
//                 postText.trim() || image
//                   ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
//                   : `${darkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
//               }`}
//             >
//               Share
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Posts */}
//       <div className="space-y-4">
//         {posts.map(post => {
//           const isEditing = editingPostId === post.id;

//           return (
//             <div key={post.id} className={`relative p-4 rounded-xl shadow border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
//               <div className="flex justify-between items-start">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
//                     <span className="text-white text-sm font-semibold">JD</span>
//                   </div>
//                   <div>
//                     <div className="font-semibold text-sm">{post.author}</div>
//                     <div className="text-xs text-gray-400">
//                       {post.time} • {post.privacy}
//                       {post.mood && ` • Feeling ${post.mood}`}
//                     </div>
//                     {post.location && <div className="text-xs text-gray-500 dark:text-gray-400">📍 {post.location}</div>}
//                   </div>
//                 </div>
//                 <div className="relative">
//                   <button onClick={() => setShowMenuId(showMenuId === post.id ? null : post.id)}>
//                     <MoreHorizontal className="w-5 h-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
//                   </button>
//                   {showMenuId === post.id && (
//                     <div className={`absolute right-0 mt-2 z-30 w-32 rounded-xl border shadow bg-white dark:bg-gray-800 dark:border-gray-700`}>
//                       <button
//                         onClick={() => {
//                           setEditingPostId(post.id);
//                           setEditText(post.content);
//                           setShowMenuId(null);
//                         }}
//                         className="w-full flex items-center px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
//                       >
//                         <Edit className="w-4 h-4 mr-2" /> Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(post.id)}
//                         className="w-full flex items-center px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700"
//                       >
//                         <Trash className="w-4 h-4 mr-2" /> Delete
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {isEditing ? (
//                 <div className="mt-3">
//                   <textarea
//                     value={editText}
//                     onChange={(e) => setEditText(e.target.value)}
//                     rows="3"
//                     className={`w-full px-3 py-2 rounded-lg resize-none border focus:outline-none focus:ring-2 ${
//                       darkMode ? 'bg-gray-700 text-white border-gray-600 focus:ring-purple-500' : 'bg-gray-100 text-gray-900 border-gray-300 focus:ring-purple-500'
//                     }`}
//                   />
//                   <div className="mt-2 flex space-x-2">
//                     <button
//                       onClick={() => {
//                         setPosts(posts.map(p => p.id === post.id ? { ...p, content: editText } : p));
//                         setEditingPostId(null);
//                       }}
//                       className="px-3 py-1 text-sm rounded-full bg-green-500 text-white hover:bg-green-600"
//                     >
//                       Save
//                     </button>
//                     <button
//                       onClick={() => setEditingPostId(null)}
//                       className="px-3 py-1 text-sm rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="mt-3 text-sm whitespace-pre-line">{post.content}</div>
//               )}

//               {post.image && <img src={post.image} alt="Post" className="mt-3 rounded-lg max-h-60 object-cover" />}

//               <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
//                 <div className="flex space-x-6">
//                   <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
//                     <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
//                       <span className="text-red-500">❤️</span>
//                     </div>
//                     <span className="text-sm font-medium">{post.likes}</span>
//                   </button>
//                   <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
//                     <MessageCircle className="w-5 h-5" />
//                     <span className="text-sm font-medium">{post.comments}</span>
//                   </button>
                  
//                   <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
//                     <Share className="w-5 h-5" />
//                     <span className="text-sm font-medium">{post.shares}</span>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// });

// export default CreatePost;



import React, { useState, useCallback, memo, useRef, useEffect } from 'react';
import {
  Camera, Smile, Globe, Lock, Users, MoreHorizontal,
  Edit, Trash, MessageCircle, Share, Send
} from 'lucide-react';

const MoodPicker = ({ darkMode, onSelectMood, isOpen, onClose }) => {
  const pickerRef = useRef(null);
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e) {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const moods = [
  { emoji: '😊', name: 'Happy' },
  { emoji: '😍', name: 'Excited' },
  { emoji: '😎', name: 'Cool' },
  { emoji: '🤔', name: 'Thoughtful' },
  { emoji: '😴', name: 'Tired' },
  { emoji: '🎉', name: 'Celebrating' },
  { emoji: '💪', name: 'Motivated' },
  { emoji: '😊', name: 'Relaxed' },
  { emoji: '🔥', name: 'Fired Up' },
  { emoji: '❤️', name: 'In Love' },
  { emoji: '🎨', name: 'Creative' },
  { emoji: '🚀', name: 'Ambitious' },
  ];

  return (
    <div
  ref={pickerRef}
  className={`absolute mt-2 w-64 rounded-xl shadow z-30 p-2 grid grid-cols-2 gap-2 ${
    darkMode
      ? 'bg-gray-800 text-white border border-gray-700'
      : 'bg-white text-gray-800 border border-gray-200'
  }`}
>
  {moods.map((mood, idx) => (
    <button
      key={idx}
      onClick={() => {
        onSelectMood(mood);
        onClose();
      }}
      className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-purple-100 dark:hover:bg-gray-700"
    >
      <span className="text-lg">{mood.emoji}</span>
      <span>{mood.name}</span>
    </button>
  ))}
</div>

  );
};

const PrivacyPicker = ({ darkMode, onSelectPrivacy, isOpen, onClose }) => {
  if (!isOpen) return null;
  const options = ['Public', 'Friends', 'Only Me'];

  return (
    <div className={`absolute mt-2 w-32 rounded-xl shadow z-30 ${darkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-800 border border-gray-200'}`}>
      {options.map((option, idx) => (
        <button
          key={idx}
          onClick={() => {
            onSelectPrivacy(option);
            onClose();
          }}
          className="w-full text-left px-4 py-2 text-sm hover:bg-purple-100 dark:hover:bg-gray-700"
        >
          {option}
        </button>
      ))}
    </div>
  );
};

const ReactionPicker = ({ darkMode, onSelectReaction, isOpen, onClose }) => {
  if (!isOpen) return null;
  
  const reactions = [
    { emoji: '❤️', name: 'Love', color: 'text-red-500' },
    { emoji: '😂', name: 'Haha', color: 'text-yellow-500' },
    { emoji: '😮', name: 'Wow', color: 'text-blue-500' },
    { emoji: '😢', name: 'Sad', color: 'text-blue-400' },
    { emoji: '😡', name: 'Angry', color: 'text-red-600' },
  ];

  return (
    <div 
      className={`absolute bottom-full left-0 mb-2 flex space-x-1 p-2 rounded-full shadow-lg border z-40 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
      onMouseEnter={() => {}} // Keep picker visible when hovering over it
      onMouseLeave={onClose}
    >
      {reactions.map((reaction, idx) => (
        <button
          key={idx}
          onClick={() => {
            onSelectReaction(reaction);
            onClose();
          }}
          className="w-10 h-10 rounded-full hover:scale-125 transition-transform flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
          title={reaction.name}
        >
          <span className="text-lg">{reaction.emoji}</span>
        </button>
      ))}
    </div>
  );
};

const CommentSection = ({ post, darkMode, onAddComment }) => {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleAddComment = () => {
    if (commentText.trim()) {
      onAddComment(post.id, commentText.trim());
      setCommentText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <div className="mt-3">
      {/* Toggle Comments Button */}
      {post.commentsList && post.commentsList.length > 0 && (
        <button 
          onClick={() => setShowComments(!showComments)}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-2"
        >
          {showComments ? 'Hide' : 'View'} {post.commentsList.length} comment{post.commentsList.length !== 1 ? 's' : ''}
        </button>
      )}

      {/* Comments List */}
      {showComments && post.commentsList && (
        <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
          {post.commentsList.map((comment) => (
            <div key={comment.id} className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <div className="flex items-start space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs">U</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-xs">{comment.author}</div>
                  <div className="text-sm">{comment.text}</div>
                  <div className="text-xs text-gray-500 mt-1">{comment.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Comment */}
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">U</span>
        </div>
        <div className="flex-1 flex items-center space-x-2">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Write a comment..."
            className={`flex-1 px-3 py-2 rounded-full text-sm border focus:outline-none focus:ring-2 ${
              darkMode ? 'bg-gray-700 text-white border-gray-600 focus:ring-purple-500 placeholder-gray-400' : 'bg-gray-100 text-gray-900 border-gray-300 focus:ring-purple-500 placeholder-gray-500'
            }`}
          />
          <button
            onClick={handleAddComment}
            disabled={!commentText.trim()}
            className={`p-2 rounded-full transition-colors ${
              commentText.trim() 
                ? 'bg-purple-500 text-white hover:bg-purple-600' 
                : `${darkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const CreatePost = memo(({ darkMode }) => {
  const [postText, setPostText] = useState('');
  const [privacy, setPrivacy] = useState('Public');
  const [mood, setMood] = useState('');
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState('');
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [posts, setPosts] = useState([]);
  const [hasLoadedPosts, setHasLoadedPosts] = useState(false);
  const [showMoodPicker, setShowMoodPicker] = useState(false);
  const [showPrivacyPicker, setShowPrivacyPicker] = useState(false);
  const [showMenuId, setShowMenuId] = useState(null);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editText, setEditText] = useState('');
  const [showReactionPicker, setShowReactionPicker] = useState(null);
  const fileInputRef = useRef(null);

  // Load posts from localStorage
  useEffect(() => {
    const savedPosts = localStorage.getItem('posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
    setHasLoadedPosts(true);
  }, []);

  // Save posts to localStorage (after load)
  useEffect(() => {
    if (hasLoadedPosts) {
      localStorage.setItem('posts', JSON.stringify(posts));
    }
  }, [posts, hasLoadedPosts]);

  // Convert uploaded image to base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // base64
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = useCallback(() => {
    if (!postText.trim() && !image) return;

    const newPost = {
      id: Date.now(),
      author: 'John Doe',
      avatar: '👨‍💼',
      time: 'Just now',
      location,
      mood: mood ? `${mood.name} ${mood.emoji}` : '',
      content: postText.trim(),
      privacy,
      likes: 0,
      comments: 0,
      shares: 0,
      image,
      isNew: true,
      isLiked: false,
      reaction: null,
      commentsList: [],
    };

    setPosts([newPost, ...posts]);
    setPostText('');
    setMood('');
    setPrivacy('Public');
    setLocation('');
    setShowLocationInput(false);
    setImage(null);
  }, [postText, mood, privacy, image, location, posts]);

  const handleReaction = (postId, reaction) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.isLiked;
        if (isLiked) {
          // Unlike: remove reaction and decrease like count
          return {
            ...post,
            reaction: null,
            likes: post.likes > 0 ? post.likes - 1 : 0,
            isLiked: false
          };
        } else {
          // Like: set reaction and increase like count
          return {
            ...post,
            reaction: reaction,
            likes: post.likes + 1,
            isLiked: true
          };
        }
      }
      return post;
    }));
  };

  const handleAddComment = (postId, commentText) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: Date.now(),
          author: 'Current User',
          text: commentText,
          time: 'Just now'
        };
        
        return {
          ...post,
          commentsList: [...(post.commentsList || []), newComment],
          comments: post.comments + 1
        };
      }
      return post;
    }));
  };

  const handleShare = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, shares: post.shares + 1 }
        : post
    ));
  };

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleGetCurrentLocation = () => {
  if (!navigator.geolocation) {
    alert('Geolocation is not supported by your browser');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        );
        const data = await response.json();

        const city = data.address.city || data.address.town || data.address.village || '';
        const country = data.address.country || '';
        const displayLocation = [city, country].filter(Boolean).join(', ');

        setLocation(displayLocation || `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
      } catch (error) {
        console.error('Error fetching location name:', error);
        setLocation(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
      }
    },
    (error) => {
      alert('Unable to retrieve your location');
      console.error(error);
    }
  );
};

  const PrivacyIcon = privacy === 'Public' ? Globe : privacy === 'Friends' ? Users : Lock;

  return (
    <>
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-4 mb-4 shadow-md border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">JD</span>
          </div>
          <textarea
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder="What's on your mind, John?"
            className={`flex-1 px-3 py-2 rounded-lg resize-none border-0 ${
              darkMode ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-purple-500`}
            rows="2"
            maxLength="280"
          />
        </div>

        {image && (
          <div className="mb-3">
            <img src={image} alt="Post preview" className="rounded-lg max-h-60 object-cover" />
          </div>
        )}

        {mood && (
          <div className={`mb-3 px-3 py-1 rounded-full text-sm inline-block ${darkMode ? 'bg-gray-700 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
            {mood.emoji} {mood.name}
          </div>
        )}

        {showLocationInput && (
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your location"
            className={`mt-2 w-full px-3 py-2 rounded-lg text-sm border focus:outline-none focus:ring-2 ${
              darkMode ? 'bg-gray-700 text-white border-gray-600 focus:ring-purple-500' : 'bg-gray-100 text-gray-900 border-gray-300 focus:ring-purple-500'
            }`}
          />
        )}

        <div className="flex items-center justify-between mt-3">
          <div className="flex space-x-2">
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
            <button onClick={handlePhotoClick} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
              <Camera className="w-4 h-4 text-blue-500" />
              <span className="text-blue-500">Photo</span>
            </button>

            <div className="relative">
              <button onClick={() => setShowMoodPicker(!showMoodPicker)} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <Smile className="w-4 h-4 text-yellow-500" />
                <span className="text-yellow-500">Mood</span>
              </button>
              <MoodPicker darkMode={darkMode} onSelectMood={setMood} isOpen={showMoodPicker} onClose={() => setShowMoodPicker(false)} />
            </div>

            <button
              onClick={handleGetCurrentLocation}
              className="text-green-500 hover: text-sm"
            >
              Location
            </button>

            {location && (
              <p className="text-sm mt-2 text-gray-600">📍 {location}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <button onClick={() => setShowPrivacyPicker(!showPrivacyPicker)} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <PrivacyIcon className="w-3 h-3" />
                <span>{privacy}</span>
              </button>
              <PrivacyPicker darkMode={darkMode} onSelectPrivacy={setPrivacy} isOpen={showPrivacyPicker} onClose={() => setShowPrivacyPicker(false)} />
            </div>
            <button
              onClick={handleSubmit}
              disabled={!postText.trim() && !image}
              className={`px-4 py-1 rounded-full text-sm transition-all ${
                postText.trim() || image
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                  : `${darkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
              }`}
            >
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {posts.map(post => {
          const isEditing = editingPostId === post.id;

          return (
            <div key={post.id} className={`relative p-4 rounded-xl shadow border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">JD</span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{post.author}</div>
                    <div className="text-xs text-gray-400">
                      {post.time} • {post.privacy}
                      {post.mood && ` • Feeling ${post.mood}`}
                    </div>
                    {post.location && <div className="text-xs text-gray-500 dark:text-gray-400">📍 {post.location}</div>}
                  </div>
                </div>
                <div className="relative">
                  <button onClick={() => setShowMenuId(showMenuId === post.id ? null : post.id)}>
                    <MoreHorizontal className="w-5 h-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
                  </button>
                  {showMenuId === post.id && (
                    <div className={`absolute right-0 mt-2 z-30 w-32 rounded-xl border shadow bg-white dark:bg-gray-800 dark:border-gray-700`}>
                      <button
                        onClick={() => {
                          setEditingPostId(post.id);
                          setEditText(post.content);
                          setShowMenuId(null);
                        }}
                        className="w-full flex items-center px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Trash className="w-4 h-4 mr-2" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {isEditing ? (
                <div className="mt-3">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows="3"
                    className={`w-full px-3 py-2 rounded-lg resize-none border focus:outline-none focus:ring-2 ${
                      darkMode ? 'bg-gray-700 text-white border-gray-600 focus:ring-purple-500' : 'bg-gray-100 text-gray-900 border-gray-300 focus:ring-purple-500'
                    }`}
                  />
                  <div className="mt-2 flex space-x-2">
                    <button
                      onClick={() => {
                        setPosts(posts.map(p => p.id === post.id ? { ...p, content: editText } : p));
                        setEditingPostId(null);
                      }}
                      className="px-3 py-1 text-sm rounded-full bg-green-500 text-white hover:bg-green-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingPostId(null)}
                      className="px-3 py-1 text-sm rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 text-sm whitespace-pre-line">{post.content}</div>
              )}

              {post.image && <img src={post.image} alt="Post" className="mt-3 rounded-lg max-h-60 object-cover" />}

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex space-x-6">
                  {/* Love/Reaction Button */}
                  <div className="relative">
                    <div
                      onMouseEnter={() => setShowReactionPicker(post.id)}
                      onMouseLeave={() => setShowReactionPicker(null)}
                    >
                      <button 
                        className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors"
                        onClick={() => handleReaction(post.id, { emoji: '❤️', name: 'Love', color: 'text-red-500' })}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${post.isLiked ? 'bg-red-50 dark:bg-red-900/20' : 'bg-gray-50 dark:bg-gray-700'}`}>
                          <span className={post.reaction ? post.reaction.color : 'text-gray-500'}>
                            {post.reaction?.emoji || '❤️'}
                          </span>
                        </div>
                        <span className={`text-sm font-medium ${post.isLiked ? 'text-red-500' : ''}`}>
                          {post.likes}
                        </span>
                      </button>
                      
                      <ReactionPicker 
                        darkMode={darkMode} 
                        onSelectReaction={(reaction) => handleReaction(post.id, reaction)}
                        isOpen={showReactionPicker === post.id}
                        onClose={() => setShowReactionPicker(null)}
                        postId={post.id}
                      />
                    </div>
                  </div>

                  {/* Comment Button */}
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>
                  
                  {/* Share Button */}
                  <button 
                    onClick={() => handleShare(post.id)}
                    className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors"
                  >
                    <Share className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.shares}</span>
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              <CommentSection 
                post={post} 
                darkMode={darkMode} 
                onAddComment={handleAddComment}
              />
            </div>
          );
        })}
      </div>
    </>
  );
});

export default CreatePost;