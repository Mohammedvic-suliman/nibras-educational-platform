import React, { useState, useEffect } from 'react';
import { 
  FiMessageSquare, FiHeart, FiShare2, FiMoreHorizontal, 
  FiSearch, FiPlus, FiUser, FiClock, FiSend, FiBookmark,
  FiImage, FiPaperclip, FiSmile
} from 'react-icons/fi';
import { HiOutlineLockClosed, HiOutlineUsers } from 'react-icons/hi';
import { RiEarthLine, RiNotificationLine } from 'react-icons/ri';
import { BiComment } from 'react-icons/bi';
import { IoMdNotificationsOutline } from 'react-icons/io';
import EmojiPicker from 'emoji-picker-react';
import './Community.scss';

const Community = () => {
  const [activeTab, setActiveTab] = useState('private');
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  // بيانات وهمية مع تحسينات
  useEffect(() => {
    const dummyPosts = [
      {
        id: 1,
        type: 'private',
        author: 'أحمد محمد',
        role: 'طالب',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        content: 'هل يمكن مساعدتي في حل المسألة رقم 5 من الواجب؟ لقد واجهت صعوبة في فهم الجزء الأخير منها.',
        image: 'https://via.placeholder.com/600x400?text=مسألة+رياضيات',
        timestamp: 'منذ ساعتين',
        likes: 8,
        comments: [
          {
            id: 1,
            author: 'سارة علي',
            avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
            content: 'أنا يمكنني المساعدة، الجزء الأخير يتطلب تطبيق النظرية الأساسية',
            timestamp: 'منذ ساعة'
          }
        ],
        isLiked: false,
        isBookmarked: false,
        tags: ['رياضيات', 'واجب']
      },
      {
        id: 2,
        type: 'public',
        author: 'سارة علي',
        role: 'طالبة',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        content: 'شاركنا رأيك في الامتحان الأخير، كيف وجدتم مستوى الأسئلة؟ #امتحان #رأي',
        timestamp: 'منذ 5 ساعات',
        likes: 15,
        comments: [],
        isLiked: true,
        isBookmarked: true,
        tags: ['امتحان', 'رأي']
      }
    ];
    setPosts(dummyPosts);
  }, []);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost = {
      id: posts.length + 1,
      type: activeTab,
      author: 'أنت',
      role: 'طالب',
      avatar: '',
      content: newPostContent,
      timestamp: 'الآن',
      likes: 0,
      comments: [],
      isLiked: false,
      isBookmarked: false,
      tags: []
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setShowEmojiPicker(false);
  };

  const toggleLike = (postId) => {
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

  const toggleBookmark = (postId) => {
    setPosts(posts.map(post => ({
      ...post,
      isBookmarked: post.id === postId ? !post.isBookmarked : post.isBookmarked
    })));
  };

  const addComment = (postId, comment) => {
    if (!comment.trim()) return;
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: Date.now(),
              author: 'أنت',
              avatar: '',
              content: comment,
              timestamp: 'الآن'
            }
          ]
        };
      }
      return post;
    }));
  };

  const filteredPosts = posts.filter(post => {
    const matchesTab = activeTab === 'all' || post.type === activeTab;
    const matchesSearch = post.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (post.tags && post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    const matchesFilter = activeFilter === 'all' || 
                         (activeFilter === 'withMedia' && (post.image || post.attachment)) ||
                         (activeFilter === 'popular' && post.likes >= 10);

    return matchesTab && matchesSearch && matchesFilter;
  });

  return (
    <div className="community-app">
      {/* Header Section */}
      <header className="community-header">
        <div className="header-content">
          <h1>
            <span>المجتمع</span> التعليمي
          </h1>
          <p>تواصل مع زملائك وشارك المعرفة</p>
        </div>

        <div className="header-tabs">
          <div className="tabs-container">
            <button 
              className={`tab ${activeTab === 'private' ? 'active' : ''}`}
              onClick={() => setActiveTab('private')}
            >
              <HiOutlineLockClosed className="tab-icon" />
              <span>الفصل الدراسي</span>
            </button>
            <button 
              className={`tab ${activeTab === 'public' ? 'active' : ''}`}
              onClick={() => setActiveTab('public')}
            >
              <RiEarthLine className="tab-icon" />
              <span>المجتمع العام</span>
            </button>
            <button 
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              <HiOutlineUsers className="tab-icon" />
              <span>الكل</span>
            </button>
          </div>

          <div className="search-container">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="ابحث في المنشورات، الأعضاء، المواضيع..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="header-filters">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            الكل
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'popular' ? 'active' : ''}`}
            onClick={() => setActiveFilter('popular')}
          >
            الأكثر تفاعلاً
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'withMedia' ? 'active' : ''}`}
            onClick={() => setActiveFilter('withMedia')}
          >
            بالمرفقات
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="community-content">
        {/* Left Sidebar */}
        <aside className="left-sidebar">
          <div className="community-stats">
            <div className="stat-item">
              <HiOutlineUsers className="stat-icon" />
              <span>48 عضو</span>
            </div>
            <div className="stat-item">
              <FiMessageSquare className="stat-icon" />
              <span>126 منشور</span>
            </div>
          </div>

          <div className="community-topics">
            <h3>
              <RiNotificationLine />
              <span>المواضيع الشائعة</span>
            </h3>
            <ul>
              {['رياضيات', 'امتحانات', 'واجبات', 'ملخصات', 'أسئلة'].map(topic => (
                <li key={topic}>#{topic}</li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="main-content">
          <div className="create-post">
            <form onSubmit={handlePostSubmit}>
              <div className="post-input">
                <div className="avatar-placeholder">
                  <span>أنت</span>
                </div>
                <textarea
                  placeholder={`ما الذي تريد مشاركته في ${activeTab === 'private' ? 'مجتمع الفصل' : 'المجتمع العام'}؟`}
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="post-actions">
                <div className="action-buttons">
                  <button type="button" className="action-btn">
                    <FiImage />
                  </button>
                  <button type="button" className="action-btn">
                    <FiPaperclip />
                  </button>
                  <button 
                    type="button" 
                    className="action-btn"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  >
                    <FiSmile />
                  </button>
                  {showEmojiPicker && (
                    <div className="emoji-picker-container">
                      <EmojiPicker 
                        onEmojiClick={(emojiData) => {
                          setNewPostContent(prev => prev + emojiData.emoji);
                          setShowEmojiPicker(false);
                        }}
                        width={300}
                        height={400}
                      />
                    </div>
                  )}
                </div>

                <div className="post-submit">
                  <span className="post-type">
                    {activeTab === 'private' ? (
                      <>
                        <HiOutlineLockClosed /> مرئي لأعضاء الفصل فقط
                      </>
                    ) : (
                      <>
                        <RiEarthLine /> مرئي للجميع
                      </>
                    )}
                  </span>
                  <button type="submit" disabled={!newPostContent.trim()}>
                    <FiPlus /> نشر
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="posts-feed">
            {filteredPosts.length === 0 ? (
              <div className="empty-feed">
                <img src="/images/empty-community.svg" alt="لا توجد منشورات" />
                <h3>لا توجد منشورات لعرضها</h3>
                <p>كن أول من ينشر في المجتمع!</p>
              </div>
            ) : (
              filteredPosts.map(post => (
                <article key={post.id} className={`post-card ${post.type}`}>
                  <header className="post-header">
                    <div className="author-info">
                      <div className="avatar">
                        {post.avatar ? (
                          <img src={post.avatar} alt={post.author} />
                        ) : (
                          <span>{post.author.charAt(0)}</span>
                        )}
                      </div>
                      <div className="details">
                        <div className="name-role">
                          <h4>{post.author}</h4>
                          <span className="role">{post.role}</span>
                        </div>
                        <div className="post-meta">
                          <span className="timestamp">
                            <FiClock size={12} /> {post.timestamp}
                          </span>
                          <span className="post-type">
                            {post.type === 'private' ? (
                              <HiOutlineLockClosed size={12} />
                            ) : (
                              <RiEarthLine size={12} />
                            )}
                            {post.type === 'private' ? 'خاص' : 'عام'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="post-actions">
                      <button 
                        className={`bookmark-btn ${post.isBookmarked ? 'active' : ''}`}
                        onClick={() => toggleBookmark(post.id)}
                      >
                        <FiBookmark />
                      </button>
                      <button className="more-options">
                        <FiMoreHorizontal />
                      </button>
                    </div>
                  </header>

                  <div className="post-content">
                    <p>{post.content}</p>
                    
                    {post.tags && post.tags.length > 0 && (
                      <div className="post-tags">
                        {post.tags.map(tag => (
                          <span key={tag} className="tag">#{tag}</span>
                        ))}
                      </div>
                    )}

                    {post.image && (
                      <div className="post-image">
                        <img src={post.image} alt="مرفق" />
                      </div>
                    )}
                  </div>

                  <footer className="post-footer">
                    <div className="post-stats">
                      <span>{post.likes} إعجاب</span>
                      <span>{post.comments.length} تعليق</span>
                    </div>

                    <div className="post-actions-bar">
                      <button 
                        className={`action-btn ${post.isLiked ? 'liked' : ''}`}
                        onClick={() => toggleLike(post.id)}
                      >
                        <FiHeart /> أعجبني
                      </button>
                      <button className="action-btn">
                        <BiComment /> تعليق
                      </button>
                      <button className="action-btn">
                        <FiShare2 /> مشاركة
                      </button>
                    </div>

                    {post.comments.length > 0 && (
                      <div className="post-comments">
                        {post.comments.map(comment => (
                          <div key={comment.id} className="comment">
                            <div className="comment-avatar">
                              {comment.avatar ? (
                                <img src={comment.avatar} alt={comment.author} />
                              ) : (
                                <span>{comment.author.charAt(0)}</span>
                              )}
                            </div>
                            <div className="comment-content">
                              <div className="comment-header">
                                <span className="author">{comment.author}</span>
                                <span className="timestamp">{comment.timestamp}</span>
                              </div>
                              <p>{comment.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </footer>
                </article>
              ))
            )}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="right-sidebar">
          <div className="community-announcements">
            <h3>
              <IoMdNotificationsOutline />
              <span>إعلانات المجتمع</span>
            </h3>
            <div className="announcement-card">
              <div className="announcement-badge">جديد</div>
              <p>سيتم إغلاق النظام يوم الجمعة القادم للصيانة الدورية</p>
              <span className="announcement-time">منذ يومين</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Community;