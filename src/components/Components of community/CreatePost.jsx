import React, { useState } from 'react';
import { FiPlus, FiImage, FiPaperclip, FiSmile } from 'react-icons/fi';
import { HiOutlineLockClosed } from 'react-icons/hi';
import { RiEarthLine } from 'react-icons/ri';
import "./CreatePost.scss";

const CreatePost = ({ 
  activeTab, 
  newPostContent, 
  setNewPostContent, 
  showEmojiPicker, 
  setShowEmojiPicker,
  handlePostSubmit
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`create-post ${isExpanded ? 'expanded' : ''}`}>
      <form onSubmit={handlePostSubmit}>
        <div className="post-input" onClick={() => setIsExpanded(true)}>
          <div className="avatar-placeholder">
            <span>أنت</span>
          </div>
          <textarea
            placeholder={`ما الذي تريد مشاركته في ${activeTab === 'private' ? 'مجتمع الفصل' : 'المجتمع العام'}؟`}
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            rows={isExpanded ? 3 : 1}
          />
        </div>

        {isExpanded && (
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
        )}
      </form>
    </div>
  );
};

export default CreatePost;