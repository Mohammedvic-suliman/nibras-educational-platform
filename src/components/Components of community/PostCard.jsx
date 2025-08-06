import React, { useState } from 'react';
import { 
  FiHeart, FiShare2, FiMoreHorizontal, 
  FiMessageSquare, FiSend, FiBookmark 
} from 'react-icons/fi';
import { HiOutlineLockClosed } from 'react-icons/hi';
import { RiEarthLine } from 'react-icons/ri';
import "./PostCard.scss"

const PostCard = ({ post, toggleLike, addComment }) => {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    addComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className={`post-card ${post.type}`}>
      <div className="post-header">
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
          <button className="more-options">
            <FiMoreHorizontal />
          </button>
          <button className="save-post">
            <FiBookmark />
          </button>
        </div>
      </div>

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

        {post.attachment && (
          <div className="post-attachment">
            <div className="attachment-icon">
              {post.attachment.type === 'pdf' ? '📄' : '📎'}
            </div>
            <div className="attachment-info">
              <span className="name">{post.attachment.name}</span>
              <span className="size">{post.attachment.size}</span>
            </div>
          </div>
        )}
      </div>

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
        <button 
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <FiMessageSquare /> تعليق
        </button>
        <button className="action-btn">
          <FiShare2 /> مشاركة
        </button>
      </div>

      {showComments && (
        <div className="post-comments">
          {post.comments.length > 0 ? (
            post.comments.map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-avatar">
                  <span>{comment.author.charAt(0)}</span>
                </div>
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="author">{comment.author}</span>
                    <span className="timestamp">{comment.timestamp}</span>
                  </div>
                  <p>{comment.content}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-comments">لا توجد تعليقات بعد</p>
          )}

          <form className="add-comment" onSubmit={handleCommentSubmit}>
            <input
              type="text"
              placeholder="أضف تعليقًا..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" disabled={!commentText.trim()}>
              <FiSend />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PostCard;