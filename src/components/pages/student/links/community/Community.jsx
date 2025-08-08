import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { 
  FiHeart, FiMessageSquare, FiShare2, FiBookmark, 
  FiImage, FiFile, FiSmile, FiSend, FiMoreVertical,
  FiX, FiZap, FiTrendingUp, FiAward
} from 'react-icons/fi';
import { RiCommunityLine, RiGroupLine, RiSparklingFill, RiVerifiedBadgeFill } from 'react-icons/ri';

const useIsomorphicEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const VisualElement = ({ children, style, ...props }) => {
  return (
    <div style={{ position: 'relative', ...style }} {...props}>
      {children}
    </div>
  );
};

const useMotionValue = (initialValue) => {
  const [value, setValue] = useState(initialValue);
  return {
    get: () => value,
    set: (newValue) => setValue(newValue),
    onChange: (callback) => {
      useEffect(() => {
        callback(value);
      }, [value]);
    }
  };
};

const createStore = (initialState) => {
  let state = initialState;
  const listeners = new Set();
  return {
    getState: () => state,
    setState: (newState) => {
      state = newState;
      listeners.forEach(listener => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
};

const EmojiPicker = ({ onSelect }) => {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef(null);

  useIsomorphicEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const emojis = [
    { emoji: '😀', name: 'وجه ضاحك' },
    { emoji: '👍', name: 'إبهام لأعلى' },
  ];

  return (
    <div ref={pickerRef} style={{ position: 'relative' }}>
      <button onClick={() => setShowPicker(!showPicker)}>
        <FiSmile />
      </button>
      {showPicker && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: 0,
          background: 'white',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          padding: '8px',
          zIndex: 1000,
          width: '200px',
          maxHeight: '300px',
          overflowY: 'auto'
        }}>
          {emojis.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                onSelect(item.emoji);
                setShowPicker(false);
              }}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                padding: '4px',
                cursor: 'pointer'
              }}
            >
              {item.emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const PostComposer = ({ newPost, setNewPost, onClose, activeTab }) => {
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files).map(file => ({
      type: file.type.startsWith('image') ? 'image' : 'file',
      file,
      url: URL.createObjectURL(file),
      name: file.name
    }));
    setNewPost({...newPost, attachments: [...newPost.attachments, ...files]});
  };

  const removeAttachment = (index) => {
    const updatedAttachments = [...newPost.attachments];
    updatedAttachments.splice(index, 1);
    setNewPost({...newPost, attachments: updatedAttachments});
  };

  return (
    <VisualElement style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: 'white',
      borderRadius: '16px',
      padding: '1.5rem',
      width: '90%',
      maxWidth: '600px',
      zIndex: 1000,
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0, color: '#0072ff' }}>إنشاء منشور جديد</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>
          <FiX />
        </button>
      </div>
      <div>
        <textarea
          placeholder={`ماذا تريد مشاركته في ${activeTab === 'class' ? 'مجتمع الفصل' : 'المجتمع العام'}؟`}
          value={newPost.content}
          onChange={(e) => setNewPost({...newPost, content: e.target.value})}
          style={{
            width: '100%',
            minHeight: '150px',
            border: '1px solid #f5f5f5',
            borderRadius: '8px',
            padding: '1rem',
            resize: 'none',
            fontFamily: 'inherit',
            fontSize: '1rem'
          }}
        />
        {newPost.attachments.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
            {newPost.attachments.map((file, index) => (
              <div key={index} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
                {file.type === 'image' ? (
                  <img src={file.url} alt={file.name} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', padding: '0.5rem', background: '#f5f5f5', borderRadius: '8px', width: '200px' }}>
                    <FiFile />
                    <span style={{ marginLeft: '0.5rem' }}>{file.name}</span>
                  </div>
                )}
                <button 
                  onClick={() => removeAttachment(index)}
                  style={{
                    position: 'absolute',
                    top: '0.25rem',
                    left: '0.25rem',
                    background: 'rgba(0, 0, 0, 0.6)',
                    border: 'none',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    cursor: 'pointer'
                  }}
                >
                  <FiX size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            type="button" 
            onClick={() => fileInputRef.current.click()}
            style={{
              background: 'none',
              border: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#777'
            }}
          >
            <FiImage />
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload}
              multiple 
              style={{ display: 'none' }} 
            />
          </button>
          <EmojiPicker 
            onSelect={(emoji) => setNewPost({
              ...newPost, 
              content: newPost.content + emoji
            })} 
          />
        </div>
        <button 
          style={{
            background: '#0072ff',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            opacity: (!newPost.content.trim() && newPost.attachments.length === 0) ? 0.6 : 1
          }}
          disabled={!newPost.content.trim() && newPost.attachments.length === 0}
        >
          <FiSend />
          نشر
        </button>
      </div>
    </VisualElement>
  );
};

const Community = () => {
  const [activeTab, setActiveTab] = useState('class');
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({
    content: '',
    attachments: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showComposer, setShowComposer] = useState(false);

  useEffect(() => {
    const dummyPosts = [
      {
        id: 1,
        type: 'class',
        author: 'أحمد علي',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        role: 'طالب متميز',
        content: '🎯 هل يمكن مساعدتي في حل هذا السؤال؟ أعتقد أن هناك طريقة أذكى من التي استخدمتها! #رياضيات #تحدي',
        time: 'منذ ساعتين',
        likes: 15,
        comments: 4,
        isLiked: false,
        isBookmarked: true,
        tags: ['رياضيات', 'تحدي'],
        attachments: [
          {
            type: 'image',
            url: 'https://source.unsplash.com/random/600x400/?math',
            preview: 'https://source.unsplash.com/random/300x200/?math'
          }
        ],
        badges: ['top-contributor']
      }
    ];
    
    setTimeout(() => {
      setPosts(dummyPosts);
      setIsLoading(false);
    }, 1200);
  }, []);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.content.trim() && newPost.attachments.length === 0) return;

    const createdPost = {
      id: Date.now(),
      type: activeTab,
      author: 'أنت',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      role: 'طالب',
      content: newPost.content,
      time: 'الآن',
      likes: 0,
      comments: [],
      isLiked: false,
      isBookmarked: false,
      tags: newPost.content.match(/#\w+/g) || [],
      attachments: [...newPost.attachments],
      badges: []
    };

    setPosts([createdPost, ...posts]);
    setNewPost({ content: '', attachments: [] });
    setShowComposer(false);
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  return (
    <div className="creative-community">
      <div className="hero-header">
        <RiCommunityLine className="sparkle-icon" />
        <h1>
          <span>المجتمع</span> التعليمي
          <RiSparklingFill className="sparkle" />
        </h1>
        <p>مكان للإلهام وتبادل الأفكار المبدعة</p>
      </div>

      <div className="animated-tabs">
        <button
          className={`tab-btn ${activeTab === 'class' ? 'active' : ''}`}
          onClick={() => setActiveTab('class')}
        >
          <RiGroupLine />
          <span>فصلك الدراسي</span>
          <span className="tab-badge">
            {posts.filter(p => p.type === 'class').length} جديد
          </span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          <FiTrendingUp />
          <span>المجتمع العام</span>
        </button>
      </div>

      <button
        className="floating-action-btn"
        onClick={() => setShowComposer(true)}
      >
        <FiZap />
      </button>

      {showComposer && (
        <PostComposer 
          newPost={newPost}
          setNewPost={setNewPost}
          onClose={() => setShowComposer(false)}
          activeTab={activeTab}
        />
      )}

      <div className="posts-grid">
        {isLoading ? (
          [...Array(3)].map((_, i) => (
            <div className="post-skeleton" key={i}>
              <div className="skeleton-header">
                <div className="skeleton-avatar"></div>
                <div className="skeleton-author"></div>
              </div>
              <div className="skeleton-content">
                <div className="skeleton-line short"></div>
                <div className="skeleton-line medium"></div>
                <div className="skeleton-line long"></div>
              </div>
              <div className="skeleton-actions"></div>
            </div>
          ))
        ) : posts.filter(p => p.type === activeTab).length === 0 ? (
          <div className="empty-state">
            <FiMessageSquare className="empty-icon" />
            <h3>لا توجد منشورات حتى الآن</h3>
            <p>كن أول من يشارك في المجتمع التعليمي</p>
          </div>
        ) : (
          posts
            .filter(p => p.type === activeTab)
            .map(post => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <div className="author-info">
                    <div className="avatar-wrapper">
                      <img 
                        src={post.avatar} 
                        alt={post.author}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.style.display = 'none';
                          e.target.nextSibling.textContent = post.author.charAt(0);
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="avatar-fallback"></div>
                      {post.badges.includes('top-contributor') && (
                        <RiSparklingFill className="contributor-badge" />
                      )}
                    </div>
                    <div>
                      <h4>
                        {post.author}
                        {post.badges.includes('official') && (
                          <RiVerifiedBadgeFill className="verified-badge" />
                        )}
                      </h4>
                      <p className="post-meta">
                        <span className="role-badge">{post.role}</span>
                        <span className="post-time">{post.time}</span>
                      </p>
                    </div>
                  </div>
                  <button 
                    className={`bookmark-btn ${post.isBookmarked ? 'active' : ''}`}
                    onClick={() => {
                      setPosts(posts.map(p => 
                        p.id === post.id ? {...p, isBookmarked: !p.isBookmarked} : p
                      ));
                    }}
                  >
                    <FiBookmark />
                  </button>
                </div>

                <div className="post-content">
                  <p>{post.content}</p>
                  
                  {post.tags.length > 0 && (
                    <div className="tags-container">
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>

                {post.attachments.length > 0 && (
                  <div className="post-attachments">
                    {post.attachments.map((att, idx) => (
                      <div key={idx} className="attachment">
                        <img src={att.preview || att.url} alt="مرفق" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="post-actions">
                  <button 
                    className={`action-btn ${post.isLiked ? 'liked' : ''}`}
                    onClick={() => handleLike(post.id)}
                  >
                    <FiHeart />
                    <span>{post.likes}</span>
                  </button>
                  <button className="action-btn">
                    <FiMessageSquare />
                    <span>{post.comments}</span>
                  </button>
                  <button className="action-btn">
                    <FiShare2 />
                  </button>
                </div>
              </div>
            ))
        )}
      </div>

      <div className="achievements-feed">
        <h3>
          <FiAward />
          <span>إنجازات المجتمع</span>
        </h3>
        <div className="achievements-list">
          <div className="achievement-item">
            <div className="achievement-info">
              <span>المساهم النشط</span>
              <span>80%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;