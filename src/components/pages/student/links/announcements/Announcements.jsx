import React, { useState, useEffect } from 'react';
import { 
  FiBell, FiCalendar, FiFilter, FiSearch, 
  FiX, FiChevronDown, FiChevronUp, 
  FiDownload, FiEye, FiEyeOff, FiStar
} from 'react-icons/fi';
import { GrAnnounce } from 'react-icons/gr';
import { RiNotificationBadgeLine } from 'react-icons/ri';
import './Announcements.scss';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "بدء التسجيل للفصل الدراسي الجديد",
      content: "يتوجب على جميع الطلاب إكمال عملية التسجيل للفصل الدراسي القادم قبل تاريخ 15 أكتوبر. يمكنكم الدخول إلى البوابة الأكاديمية لإتمام الإجراءات.",
      date: "2023-10-01",
      priority: "high",
      category: "أكاديمي",
      read: false,
      pinned: true,
      attachments: [
        { name: "جدول الفصول.pdf", size: "2.4MB" },
        { name: "تعليمات التسجيل.docx", size: "1.2MB" }
      ]
    },
    {
      id: 2,
      title: "إغلاق المبنى الرئيسي للصيانة",
      content: "سيكون المبنى الرئيسي مغلقاً يوم السبت القادم الموافق 7 أكتوبر لإجراء أعمال صيانة دورية. نعتذر عن أي إزعاج قد يسببه ذلك.",
      date: "2023-09-28",
      priority: "medium",
      category: "إداري",
      read: true,
      pinned: false,
      attachments: []
    },
    {
      id: 3,
      title: "ورشة عمل في البرمجة التقدمية",
      content: "تدعو الكلية جميع الطلاب المهتمين لحضور ورشة عمل في البرمجة التقدمية والتي ستقام يوم الأربعاء القادم في القاعة 102 من الساعة 10 صباحاً حتى 2 ظهراً.",
      date: "2023-09-25",
      priority: "low",
      category: "فعاليات",
      read: false,
      pinned: false,
      attachments: [
        { name: "جدول الورشة.pdf", size: "1.8MB" }
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    priority: 'all',
    readStatus: 'all',
    pinnedOnly: false
  });
  const [expandedId, setExpandedId] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // تصفية الإعلانات حسب معايير البحث
  const filteredAnnouncements = announcements.filter(ann => {
    const matchesSearch = ann.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         ann.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filters.category === 'all' || ann.category === filters.category;
    const matchesPriority = filters.priority === 'all' || ann.priority === filters.priority;
    const matchesReadStatus = filters.readStatus === 'all' || 
                            (filters.readStatus === 'read' && ann.read) || 
                            (filters.readStatus === 'unread' && !ann.read);
    const matchesPinned = !filters.pinnedOnly || ann.pinned;
    
    return matchesSearch && matchesCategory && matchesPriority && matchesReadStatus && matchesPinned;
  });

  // تنظيم الإعلانات حسب التثبيت والأولوية
  const sortedAnnouncements = [...filteredAnnouncements].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (a.priority === 'high' && b.priority !== 'high') return -1;
    if (b.priority === 'high' && a.priority !== 'high') return 1;
    return new Date(b.date) - new Date(a.date);
  });

  const categories = [...new Set(announcements.map(a => a.category))];
  const unreadCount = announcements.filter(a => !a.read).length;

  // إجراءات المستخدم
  const toggleRead = (id) => {
    setAnnouncements(announcements.map(a => 
      a.id === id ? { ...a, read: !a.read } : a
    ));
  };

  const togglePin = (id) => {
    setAnnouncements(announcements.map(a => 
      a.id === id ? { ...a, pinned: !a.pinned } : a
    ));
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
    if (expandedId !== id) {
      markAsRead(id);
    }
  };

  const markAsRead = (id) => {
    setAnnouncements(announcements.map(a => 
      a.id === id ? { ...a, read: true } : a
    ));
  };

  const markAllAsRead = () => {
    setAnnouncements(announcements.map(a => ({ ...a, read: true })));
  };

  return (
    <div className="announcements-container">
      {/* شريط التحكم العلوي */}
      <div className="announcements-toolbar">
        <div className="toolbar-left">
          <div className="view-title">
            <GrAnnounce className="title-icon" />
            <h2>الإعلانات</h2>
            {unreadCount > 0 && (
              <span className="unread-count">{unreadCount}+</span>
            )}
          </div>
          
          <div className="view-actions">
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="عرض قائمة"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="4" width="14" height="2" rx="1" fill="currentColor"/>
                <rect x="3" y="9" width="14" height="2" rx="1" fill="currentColor"/>
                <rect x="3" y="14" width="14" height="2" rx="1" fill="currentColor"/>
              </svg>
            </button>
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="عرض شبكة"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="2" width="7" height="7" rx="1" fill="currentColor"/>
                <rect x="11" y="2" width="7" height="7" rx="1" fill="currentColor"/>
                <rect x="2" y="11" width="7" height="7" rx="1" fill="currentColor"/>
                <rect x="11" y="11" width="7" height="7" rx="1" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="toolbar-right">
          <div className="search-container">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="ابحث في الإعلانات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm('')}>
                <FiX />
              </button>
            )}
          </div>
          
          <div className="filter-container">
            <button 
              className={`filter-btn ${isFilterOpen ? 'active' : ''}`}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <FiFilter />
              <span>تصفية</span>
            </button>
            
            {isFilterOpen && (
              <div className="filter-dropdown">
                <div className="filter-section">
                  <label>حالة الإعلان:</label>
                  <select
                    value={filters.readStatus}
                    onChange={(e) => setFilters({...filters, readStatus: e.target.value})}
                  >
                    <option value="all">الكل</option>
                    <option value="read">مقروء</option>
                    <option value="unread">غير مقروء</option>
                  </select>
                </div>
                
                <div className="filter-section">
                  <label>أولوية:</label>
                  <select
                    value={filters.priority}
                    onChange={(e) => setFilters({...filters, priority: e.target.value})}
                  >
                    <option value="all">الكل</option>
                    <option value="high">عالي</option>
                    <option value="medium">متوسط</option>
                    <option value="low">منخفض</option>
                  </select>
                </div>
                
                <div className="filter-section">
                  <label>الفئة:</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                  >
                    <option value="all">الكل</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                <div className="filter-actions">
                  <button 
                    className="filter-reset"
                    onClick={() => setFilters({
                      category: 'all',
                      priority: 'all',
                      readStatus: 'all',
                      pinnedOnly: false
                    })}
                  >
                    إعادة تعيين
                  </button>
                  <button 
                    className="filter-close"
                    onClick={() => setIsFilterOpen(false)}
                  >
                    تطبيق
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <button 
            className="mark-read-btn"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            تعيين الكل كمقروء
          </button>
        </div>
      </div>

      {/* لوحة الفلاتر السريعة */}
      <div className="quick-filters">
        <button 
          className={`quick-filter ${filters.pinnedOnly ? 'active' : ''}`}
          onClick={() => setFilters({...filters, pinnedOnly: !filters.pinnedOnly})}
        >
          <FiStar /> المثبتة فقط
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            className={`quick-filter ${filters.category === cat ? 'active' : ''}`}
            onClick={() => setFilters({...filters, category: filters.category === cat ? 'all' : cat})}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* محتوى الإعلانات */}
      <div className={`announcements-content ${viewMode}`}>
        {sortedAnnouncements.length === 0 ? (
          <div className="empty-state">
            <RiNotificationBadgeLine className="empty-icon" />
            <h3>لا توجد إعلانات لعرضها</h3>
            <p>حاول تعديل عوامل التصفية أو البحث عن شيء مختلف</p>
          </div>
        ) : viewMode === 'list' ? (
          <div className="announcements-list">
            {sortedAnnouncements.map(ann => (
              <div 
                key={ann.id}
                className={`announcement-card ${ann.priority} ${ann.read ? '' : 'unread'} ${ann.pinned ? 'pinned' : ''}`}
              >
                <div className="card-header" onClick={() => toggleExpand(ann.id)}>
                  <div className="card-badge">
                    {ann.priority === 'high' && (
                      <span className="priority-badge high">عاجل</span>
                    )}
                    {!ann.read && (
                      <span className="unread-badge">جديد</span>
                    )}
                  </div>
                  
                  <div className="card-main">
                    <div className="card-title">
                      <h3>{ann.title}</h3>
                      {ann.pinned && (
                        <FiStar className="pin-icon" />
                      )}
                    </div>
                    <div className="card-meta">
                      <span className="category">{ann.category}</span>
                      <span className="date">
                        <FiCalendar /> {new Date(ann.date).toLocaleDateString('ar-SA')}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    className="toggle-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(ann.id);
                    }}
                  >
                    {expandedId === ann.id ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </div>
                
                {expandedId === ann.id && (
                  <div className="card-details">
                    <div className="card-content">
                      <p>{ann.content}</p>
                      
                      {ann.attachments.length > 0 && (
                        <div className="attachments">
                          <h4>المرفقات:</h4>
                          <div className="attachment-list">
                            {ann.attachments.map((file, idx) => (
                              <div key={idx} className="attachment-item">
                                <div className="file-info">
                                  <span className="file-name">{file.name}</span>
                                  <span className="file-size">{file.size}</span>
                                </div>
                                <button className="download-btn">
                                  <FiDownload /> تحميل
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="card-actions">
                      <button 
                        className={`action-btn ${ann.read ? 'read' : ''}`}
                        onClick={() => toggleRead(ann.id)}
                      >
                        {ann.read ? <FiEyeOff /> : <FiEye />}
                        <span>{ann.read ? 'وضع غير مقروء' : 'وضع مقروء'}</span>
                      </button>
                      <button 
                        className={`action-btn ${ann.pinned ? 'pinned' : ''}`}
                        onClick={() => togglePin(ann.id)}
                      >
                        <FiStar />
                        <span>{ann.pinned ? 'إلغاء التثبيت' : 'تثبيت'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="announcements-grid">
            {sortedAnnouncements.map(ann => (
              <div 
                key={ann.id}
                className={`announcement-card ${ann.priority} ${ann.read ? '' : 'unread'} ${ann.pinned ? 'pinned' : ''}`}
                onClick={() => {
                  toggleExpand(ann.id === expandedId ? null : ann.id);
                  markAsRead(ann.id);
                }}
              >
                <div className="card-badge">
                  {ann.priority === 'high' && (
                    <span className="priority-badge high">عاجل</span>
                  )}
                  {!ann.read && (
                    <span className="unread-badge">جديد</span>
                  )}
                </div>
                
                {ann.pinned && (
                  <FiStar className="pin-icon" />
                )}
                
                <div className="card-main">
                  <h3>{ann.title}</h3>
                  <p className="card-excerpt">
                    {ann.content.substring(0, 100)}{ann.content.length > 100 ? '...' : ''}
                  </p>
                </div>
                
                <div className="card-footer">
                  <span className="category">{ann.category}</span>
                  <span className="date">
                    <FiCalendar /> {new Date(ann.date).toLocaleDateString('ar-SA')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;