import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiMessageSquare, FiShare2, FiBookmark } from 'react-icons/fi';
import { RiVerifiedBadgeFill, RiSparklingFill } from 'react-icons/ri';

const PostCard = ({ post, variants }) => {
  return (
    <motion.div 
      className="creative-post-card"
      variants={variants}
      whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)' }}
    >
      <div className="post-header">
        <div className="author-info">
          <div className="avatar-wrapper">
            <img src={post.avatar} alt={post.author} />
            {post.badges?.includes('top-contributor') && (
              <RiSparklingFill className="contributor-badge" />
            )}
          </div>
          <div>
            <h4>
              {post.author}
              {post.badges?.includes('official') && (
                <RiVerifiedBadgeFill className="verified-badge" />
              )}
            </h4>
            <p className="post-meta">
              <span className="role-badge">{post.role}</span>
              <span className="post-time">{post.time}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
        
        {post.tags?.length > 0 && (
          <div className="tags-container">
            {post.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        )}
      </div>

      {post.attachments?.length > 0 && (
        <div className="post-attachments">
          {post.attachments.map((att, idx) => (
            <div key={idx} className="attachment">
              <img src={att.preview || att.url} alt="مرفق" />
            </div>
          ))}
        </div>
      )}

      <div className="post-actions">
        <button className={`action-btn ${post.isLiked ? 'liked' : ''}`}>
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
        <button className={`action-btn ${post.isBookmarked ? 'saved' : ''}`}>
          <FiBookmark />
        </button>
      </div>
    </motion.div>
  );
};

export default PostCard;