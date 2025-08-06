import React from 'react';
import { FiSearch } from 'react-icons/fi';
import { RiEarthLine, RiGroupLine } from 'react-icons/ri';
import { HiOutlineLockClosed } from 'react-icons/hi';
import "./CommunityHeader.scss"

const CommunityHeader = ({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  setSearchQuery,
  activeFilter,
  setActiveFilter
}) => {
  return (
    <div className="community-header">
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
            <RiGroupLine className="tab-icon" />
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
    </div>
  );
};

export default CommunityHeader;