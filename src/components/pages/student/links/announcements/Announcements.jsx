import React, { useState } from 'react';
import './Announcements.scss';
import { 
  FiBell, FiAlertTriangle, FiCalendar, FiAward, 
  FiDollarSign, FiBook, FiClock, FiCheckCircle,
  FiFilter, FiSearch, FiChevronDown, FiChevronUp
} from 'react-icons/fi';
import { FaChalkboardTeacher, FaSchool } from 'react-icons/fa';
import { BsMegaphoneFill } from 'react-icons/bs';

const Announcements = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedAnnouncement, setExpandedAnnouncement] = useState(null);

  const announcementTypes = {
    exam: { name: 'امتحانات', icon: <FiBook />, color: '#ff4757' },
    result: { name: 'نتائج', icon: <FiAward />, color: '#1fc675' },
    payment: { name: 'رسوم', icon: <FiDollarSign />, color: '#0072ff' },
    assignment: { name: 'واجبات', icon: <FiCheckCircle />, color: '#ffa502' },
    delay: { name: 'تأجيل', icon: <FiClock />, color: '#57606f' },
    event: { name: 'فعاليات', icon: <FiCalendar />, color: '#7d5fff' },
    general: { name: 'عام', icon: <BsMegaphoneFill />, color: '#2ed573' }
  };

  const announcements = [
    {
      id: 1,
      title: 'جدول امتحانات منتصف الفصل',
      type: 'exam',
      date: '2023-10-15',
      author: 'إدارة المدرسة',
      content: 'سيتم عقد امتحانات منتصف الفصل للفصل الدراسي الأول خلال الفترة من 25/10/2023 إلى 30/10/2023. يرجى الاطلاع على الجدول المرفق والتأكد من مواعيد الامتحانات لكل مادة.',
      attachment: 'exam_schedule.pdf',
      priority: 'high',
      isNew: true
    },
    {
      id: 2,
      title: 'نتائج اختبارات الشهر الأول',
      type: 'result',
      date: '2023-10-10',
      author: 'قسم الرياضيات',
      content: 'تم رفع نتائج اختبارات الشهر الأول لمادة الرياضيات. يمكن الاطلاع على النتائج من خلال نظام إدارة التعلم أو من خلال سكرتارية المدرسة.',
      priority: 'medium',
      isNew: true
    },
    {
      id: 3,
      title: 'سداد رسوم الفصل الدراسي الأول',
      type: 'payment',
      date: '2023-10-05',
      author: 'الشؤون المالية',
      content: 'يجب سداد رسوم الفصل الدراسي الأول كاملة قبل تاريخ 20/10/2023. يمكن السداد عبر البنك أو في مقر المدرسة خلال ساعات الدوام الرسمي.',
      priority: 'high'
    },
    {
      id: 4,
      title: 'تأجيل محاضرة الفيزياء',
      type: 'delay',
      date: '2023-10-12',
      author: 'أ. أحمد محمد',
      content: 'نظرًا لظروف طارئة، سيتم تأجيل محاضرة الفيزياء المقررة ليوم الأحد 15/10/2023 إلى يوم الثلاثاء 17/10/2023 في نفس التوقيت.',
      priority: 'low'
    },
    {
      id: 5,
      title: 'واجب الرياضيات الأسبوعي',
      type: 'assignment',
      date: '2023-10-08',
      author: 'أ. سارة عبدالله',
      content: 'الواجب الأسبوعي لمادة الرياضيات: حل التمارين من صفحة 45 إلى صفحة 48 من الكتاب المدرسي. سيتم تسليم الواجب يوم الأحد القادم 15/10/2023.',
      priority: 'medium'
    },
    {
      id: 6,
      title: 'فعالية اليوم الوطني',
      type: 'event',
      date: '2023-09-20',
      author: 'نشاط الطلاب',
      content: 'تحتفل المدرسة باليوم الوطني يوم الأربعاء القادم 23/9/2023. سيتم تنظيم فعاليات وأنشطة متنوعة تبدأ من الساعة 8 صباحًا. نرحب بحضور جميع الطلاب.',
      priority: 'medium'
    },
    {
      id: 7,
      title: 'تغيير موعد طابور الصباح',
      type: 'general',
      date: '2023-10-01',
      author: 'الإدارة المدرسية',
      content: 'اعتبارًا من يوم الأحد القادم 8/10/2023، سيتم تغيير موعد طابور الصباح ليبدأ في الساعة 7:15 صباحًا بدلاً من 7:30 صباحًا.',
      priority: 'low'
    }
  ];

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesFilter = activeFilter === 'all' || announcement.type === activeFilter;
    const matchesSearch = announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         announcement.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const toggleAnnouncement = (id) => {
    if (expandedAnnouncement === id) {
      setExpandedAnnouncement(null);
    } else {
      setExpandedAnnouncement(id);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

  return (
    <div className="announcements-container">
      <div className="announcements-header">
        <h2>
          <BsMegaphoneFill className="header-icon" />
          الإعلانات المدرسية
        </h2>
        <p>اطلع على آخر الإعلانات والتحديثات من المدرسة</p>
      </div>

      <div className="announcements-controls">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="ابحث في الإعلانات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            الكل
          </button>
          {Object.entries(announcementTypes).map(([key, value]) => (
            <button
              key={key}
              className={`filter-btn ${activeFilter === key ? 'active' : ''}`}
              onClick={() => setActiveFilter(key)}
              style={{ color: activeFilter === key ? value.color : '' }}
            >
              {value.icon}
              {value.name}
            </button>
          ))}
        </div>
      </div>

      <div className="announcements-list">
        {filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map(announcement => (
            <div 
              key={announcement.id}
              className={`announcement-card ${announcement.priority} ${expandedAnnouncement === announcement.id ? 'expanded' : ''}`}
            >
              <div 
                className="announcement-header"
                onClick={() => toggleAnnouncement(announcement.id)}
              >
                <div className="announcement-type" style={{ backgroundColor: announcementTypes[announcement.type].color }}>
                  {announcementTypes[announcement.type].icon}
                  <span>{announcementTypes[announcement.type].name}</span>
                </div>
                
                <div className="announcement-title">
                  <h3>{announcement.title}</h3>
                  {announcement.isNew && <span className="new-badge">جديد</span>}
                </div>
                
                <div className="announcement-meta">
                  <span className="announcement-date">
                    <FiCalendar />
                    {formatDate(announcement.date)}
                  </span>
                  <span className="announcement-author">
                    <FaChalkboardTeacher />
                    {announcement.author}
                  </span>
                </div>
                
                <div className="expand-icon">
                  {expandedAnnouncement === announcement.id ? <FiChevronUp /> : <FiChevronDown />}
                </div>
              </div>
              
              {expandedAnnouncement === announcement.id && (
                <div className="announcement-details">
                  <div className="announcement-content">
                    <p>{announcement.content}</p>
                  </div>
                  
                  {announcement.attachment && (
                    <div className="announcement-attachment">
                      <a href="#" className="attachment-link">
                        <FiBook />
                        {announcement.attachment}
                      </a>
                    </div>
                  )}
                  
                  <div className="announcement-actions">
                    <button className="action-btn important">
                      <FiAlertTriangle />
                      تمييز كمهم
                    </button>
                    <button className="action-btn reminder">
                      <FiBell />
                      تذكير لاحق
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-results">
            <img src="/images/no-announcements.svg" alt="لا توجد إعلانات" />
            <h3>لا توجد إعلانات متاحة</h3>
            <p>لا توجد إعلانات تطابق معايير البحث المحددة</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;