import React, { useState, useEffect, useRef } from 'react';
import { FiMessageSquare, FiHeart, FiShare2, FiMoreHorizontal, 
         FiSend, FiImage, FiFile, FiBookmark, FiX, FiChevronDown } from 'react-icons/fi';
import { RiGroupLine, RiEarthLine } from 'react-icons/ri';
import { IoMdSend } from 'react-icons/io';
import { BsEmojiSmile, BsBookmarkCheckFill } from 'react-icons/bs';
import './Community.scss';

const Community = () => {
  const [activeTab, setActiveTab] = useState('class');
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [expandedComments, setExpandedComments] = useState({});
  const [commentText, setCommentText] = useState('');
  const [activeCommentPost, setActiveCommentPost] = useState(null);
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
  const postsEndRef = useRef(null);

  const classCommunity = [
    {
      id: 1,
      author: 'أحمد محمد',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      content: 'هل يمكن مساعدتي في حل المسألة رقم 5 في الواجب؟',
      time: 'منذ ساعة',
      likes: 3,
      comments: [
        {
          id: 1,
          author: 'محمد علي',
          avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
          content: 'بالطبع، المسألة تحتاج تطبيق نظرية فيثاغورس',
          time: 'منذ 45 دقيقة',
          likes: 2
        }
      ],
      isLiked: false,
      isBookmarked: false,
      attachments: []
    }
  ];

  const publicCommunity = [
    {
      id: 1,
      author: 'خالد سعيد',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
      content: 'تجربتي مع امتحان منتصف الفصل، نصائح للجميع...',
      time: 'منذ يوم',
      likes: 12,
      comments: [
        {
          id: 1,
          author: 'ريماس ناصر',
          avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
          content: 'شكراً على النصائح القيمة!',
          time: 'منذ 12 ساعة',
          likes: 3
        }
      ],
      isLiked: false,
      isBookmarked: false,
      attachments: [
        { type: 'file', name: 'ملخص_الرياضيات.pdf' }
      ]
    }
  ];

  const scrollToBottom = () => {
    postsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    setPosts(activeTab === 'class' ? classCommunity : publicCommunity);
  }, [activeTab]);

  useEffect(() => {
    scrollToBottom();
  }, [posts, expandedComments]);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const newPostObj = {
      id: Date.now(),
      author: 'أنت',
      avatar: '',
      content: newPost,
      time: 'الآن',
      likes: 0,
      comments: [],
      isLiked: false,
      isBookmarked: false,
      attachments: selectedFile ? [{ type: selectedFile.type, url: selectedFile.name }] : []
    };

    setPosts([newPostObj, ...posts]);
    setNewPost('');
    setSelectedFile(null);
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

  const toggleComments = (postId) => {
    setExpandedComments(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleAddComment = (postId) => {
    if (!commentText.trim()) return;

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
              content: commentText,
              time: 'الآن',
              likes: 0
            }
          ]
        };
      }
      return post;
    }));

    setCommentText('');
    setActiveCommentPost(null);
  };

  const toggleBookmark = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isBookmarked = !post.isBookmarked;
        if (isBookmarked) {
          setBookmarkedPosts([...bookmarkedPosts, postId]);
        } else {
          setBookmarkedPosts(bookmarkedPosts.filter(id => id !== postId));
        }
        return {
          ...post,
          isBookmarked
        };
      }
      return post;
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile({
        name: file.name,
        type: file.type.includes('image') ? 'image' : 'file'
      });
    }
  };

  return (
    <div className="community-container">
      <div className="community-header-container">
        <div className="community-header">
          <h2>المجتمع التعليمي</h2>
          <div className="community-tabs">
            <button 
              className={`tab-btn ${activeTab === 'class' ? 'active' : ''}`}
              onClick={() => setActiveTab('class')}
            >
              <RiGroupLine className="tab-icon" />
              <span>مجتمع الفصل</span>
            </button>
            <button 
              className={`tab-btn ${activeTab === 'public' ? 'active' : ''}`}
              onClick={() => setActiveTab('public')}
            >
              <RiEarthLine className="tab-icon" />
              <span>المجتمع العام</span>
            </button>
          </div>
        </div>
      </div>

      <div className="community-scroll-container">
        <div className="community-content">
          <div className="create-post">
            <form onSubmit={handlePostSubmit}>
              <div className="post-input">
                <textarea
                  placeholder={`ما الذي تريد مشاركته في ${activeTab === 'class' ? 'مجتمع الفصل' : 'المجتمع العام'}؟`}
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  rows="3"
                />
                {selectedFile && (
                  <div className="file-preview">
                    {selectedFile.type === 'image' ? (
                      <FiImage className="file-icon" />
                    ) : (
                      <FiFile className="file-icon" />
                    )}
                    <span>{selectedFile.name}</span>
                    <button 
                      type="button" 
                      className="remove-file"
                      onClick={() => setSelectedFile(null)}
                    >
                      &times;
                    </button>
                  </div>
                )}
              </div>
              <div className="post-actions">
                <div className="attachment-options">
                  <label htmlFor="file-upload" className="attachment-btn">
                    <FiImage />
                    <input
                      id="file-upload"
                      type="file"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileChange}
                      hidden
                    />
                  </label>
                  <button type="button" className="emoji-btn">
                    <BsEmojiSmile />
                  </button>
                </div>
                <button type="submit" className="post-submit">
                  <FiSend className="submit-icon" />
                  <span>نشر</span>
                </button>
              </div>
            </form>
          </div>

          <div className="posts-list">
            {posts.map(post => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <div className="author-info">
                    <div className="author-avatar">
                      {post.avatar ? (
                        <img src={post.avatar} alt={post.author} />
                      ) : (
                        <div className="avatar-fallback">
                          {post.author.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                    </div>
                    <div className="author-details">
                      <h4>{post.author}</h4>
                      <span className="post-time">{post.time}</span>
                    </div>
                  </div>
                  <div className="post-header-actions">
                    <button 
                      className={`bookmark-btn ${post.isBookmarked ? 'bookmarked' : ''}`}
                      onClick={() => toggleBookmark(post.id)}
                    >
                      {post.isBookmarked ? <BsBookmarkCheckFill /> : <FiBookmark />}
                    </button>
                    <button className="post-options">
                      <FiMoreHorizontal />
                    </button>
                  </div>
                </div>

                <div className="post-content">
                  <p>{post.content}</p>
                  {post.attachments.length > 0 && (
                    <div className="post-attachments">
                      {post.attachments.map((attachment, index) => (
                        attachment.type === 'image' ? (
                          <div key={index} className="attachment-image">
                            <img src={attachment.url} alt="مرفق" />
                          </div>
                        ) : (
                          <div key={index} className="attachment-file">
                            <FiFile className="file-icon" />
                            <span>{attachment.name}</span>
                            <a href="#" className="download-btn">تحميل</a>
                          </div>
                        )
                      ))}
                    </div>
                  )}
                </div>

                <div className="post-footer">
                  <div className="actions-left">
                    <button 
                      className={`like-btn ${post.isLiked ? 'liked' : ''}`}
                      onClick={() => handleLike(post.id)}
                    >
                      <FiHeart className="like-icon" />
                      <span>{post.likes}</span>
                    </button>
                    
                    <button 
                      className="comment-btn" 
                      onClick={() => toggleComments(post.id)}
                    >
                      <FiMessageSquare />
                      <span>{post.comments.length} تعليق</span>
                      <FiChevronDown className={`toggle-icon ${expandedComments[post.id] ? 'expanded' : ''}`} />
                    </button>
                  </div>
                  
                  <button className="share-btn">
                    <FiShare2 />
                  </button>
                </div>

                {expandedComments[post.id] && (
                  <div className="comments-section">
                    <div className="comments-list">
                      {post.comments.map(comment => (
                        <div key={comment.id} className="comment-item">
                          <div className="comment-avatar">
                            {comment.avatar ? (
                              <img src={comment.avatar} alt={comment.author} />
                            ) : (
                              <div className="avatar-fallback">
                                {comment.author.split(' ').map(n => n[0]).join('')}
                              </div>
                            )}
                          </div>
                          <div className="comment-content">
                            <div className="comment-header">
                              <span className="comment-author">{comment.author}</span>
                              <span className="comment-time">{comment.time}</span>
                            </div>
                            <p>{comment.content}</p>
                            <div className="comment-actions">
                              <button className="comment-like-btn">
                                <FiHeart size={14} />
                                <span>{comment.likes}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="add-comment">
                      <input
                        type="text"
                        placeholder="أضف تعليقاً..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onFocus={() => setActiveCommentPost(post.id)}
                      />
                      {activeCommentPost === post.id && (
                        <button 
                          className="send-comment"
                          onClick={() => handleAddComment(post.id)}
                        >
                          <IoMdSend />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={postsEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;