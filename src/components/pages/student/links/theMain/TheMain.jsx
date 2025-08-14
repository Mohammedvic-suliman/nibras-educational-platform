import React, { useState, useEffect } from 'react';
import { 
  FiBook, FiCalendar, FiAward, FiBell, FiBarChart2, 
  FiClock, FiBookmark, FiDownload, FiHelpCircle, FiFilter,
  FiChevronDown, FiChevronUp
} from 'react-icons/fi';
import { RiGraduationCapLine } from 'react-icons/ri';
import { BsGraphUp, BsThreeDotsVertical } from 'react-icons/bs';
import { MdOutlineQuiz, MdOutlineAssignment } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import './TheMain.scss';

const ProgressRing = ({ progress, color, size = 80, strokeWidth = 8 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="progress-ring">
      <svg width={size} height={size} className="progress-ring-svg">
        <circle
          className="progress-ring-circle-bg"
          stroke="#f0f0f0"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="progress-ring-circle"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="progress-text" style={{ color }}>{progress}%</span>
    </div>
  );
};

const UnifiedTable = ({ courses, exams, announcements, now }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [expandedRows, setExpandedRows] = useState([]);

  const toggleRow = (id) => {
    setExpandedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const requestSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getSortedData = () => {
    const allData = [
      ...courses.map(item => ({ 
        ...item, 
        type: 'course',
        date: new Date(),
        status: 'مستمر'
      })),
      ...exams.map(item => ({ 
        ...item, 
        type: 'exam',
        date: item.startTime,
        status: now < new Date(item.startTime) ? 'قريب' : 
               now > new Date(item.startTime) && now < new Date(new Date(item.startTime).getTime() + parseInt(item.duration) * 60000) ? 
               'جاري التنفيذ' : 'منتهي'
      })),
      ...announcements.map(item => ({ 
        ...item, 
        type: 'announcement',
        date: item.date,
        status: 'جديد'
      }))
    ];

    return [...allData].sort((a, b) => {
      if (sortConfig.key === 'date') {
        return sortConfig.direction === 'asc' 
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date);
      }
      return sortConfig.direction === 'asc'
        ? a[sortConfig.key]?.localeCompare(b[sortConfig.key])
        : b[sortConfig.key]?.localeCompare(a[sortConfig.key]);
    });
  };

  const renderItemIcon = (type) => {
    switch(type) {
      case 'course': return <FiBook className="item-icon course-icon" />;
      case 'exam': return <MdOutlineQuiz className="item-icon exam-icon" />;
      case 'announcement': return <FiBell className="item-icon announcement-icon" />;
      default: return <FiBook className="item-icon" />;
    }
  };

  const renderStatusBadge = (status) => {
    let bgColor, textColor;
    switch(status) {
      case 'قريب': 
        bgColor = '#6366F1'; 
        textColor = '#EEF2FF';
        break;
      case 'جاري التنفيذ': 
        bgColor = '#10B981'; 
        textColor = '#ECFDF5';
        break;
      case 'منتهي': 
        bgColor = '#6B7280'; 
        textColor = '#F9FAFB';
        break;
      case 'جديد': 
        bgColor = '#F59E0B'; 
        textColor = '#FFFBEB';
        break;
      default: 
        bgColor = '#3B82F6'; 
        textColor = '#EFF6FF';
    }
    return (
      <span className="status-badge" style={{ backgroundColor: bgColor, color: textColor }}>
        {status}
      </span>
    );
  };

  const renderItemDetails = (item) => {
    switch(item.type) {
      case 'course':
        return (
          <div className="item-details">
            <div className="detail-row">
              <span>المدرس:</span>
              <strong>{item.instructor}</strong>
            </div>
            <div className="detail-row">
              <span>الفصول:</span>
              <strong>{item.chapters}</strong>
            </div>
            <div className="progress-container">
              <ProgressRing progress={item.progress} color={item.color} size={60} strokeWidth={6} />
              <button className="action-btn" style={{ backgroundColor: item.color }}>
                استمر في التعلم
              </button>
            </div>
          </div>
        );
      case 'exam':
        return (
          <div className="item-details">
            <div className="detail-row">
              <span>النوع:</span>
              <strong>{item.type}</strong>
            </div>
            <div className="detail-row">
              <span>المدة:</span>
              <strong>{item.duration}</strong>
            </div>
            <div className="detail-row">
              <span>المدرس:</span>
              <strong>{item.author}</strong>
            </div>
            <div className="exam-stats">
              <div className="stat-item">
                <span>الأسئلة:</span>
                <strong>{item.questions}</strong>
              </div>
              <div className="stat-item">
                <span>المشاركون:</span>
                <strong>{item.participants}</strong>
              </div>
            </div>
            <button className="exam-action" style={{ backgroundColor: item.status === 'قريب' ? '#6366F1' : item.status === 'جاري التنفيذ' ? '#10B981' : '#3B82F6' }}>
              {item.status === 'قريب' ? 'التحضير للاختبار' : item.status === 'جاري التنفيذ' ? 'استئناف الاختبار' : 'عرض النتائج'}
            </button>
          </div>
        );
      case 'announcement':
        return (
          <div className="item-details">
            <div className="announcement-content">
              <p>{item.title}</p>
              <div className="action-buttons">
                <button className="view-btn">عرض التفاصيل</button>
                <button className="download-btn">
                  <FiDownload /> تحميل المرفقات
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="unified-table-container">
      <div className="table-header">
        <h2><FiBook /> المحتوى التعليمي</h2>
        <div className="table-controls">
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              الكل
            </button>
            <button 
              className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              المقررات
            </button>
            <button 
              className={`tab-btn ${activeTab === 'exams' ? 'active' : ''}`}
              onClick={() => setActiveTab('exams')}
            >
              الاختبارات
            </button>
            <button 
              className={`tab-btn ${activeTab === 'announcements' ? 'active' : ''}`}
              onClick={() => setActiveTab('announcements')}
            >
              الإعلانات
            </button>
          </div>
          <button className="filter-btn">
            <FiFilter /> ترتيب
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="unified-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('type')}>
                النوع {sortConfig.key === 'type' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => requestSort('name')}>
                العنوان {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => requestSort('date')}>
                التاريخ {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => requestSort('status')}>
                الحالة {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {getSortedData()
              .filter(item => activeTab === 'all' || item.type === activeTab)
              .map(item => (
                <React.Fragment key={`${item.type}-${item.id}`}>
                  <tr className="main-row">
                    <td>
                      <div className="type-cell">
                        {renderItemIcon(item.type)}
                        <span className="type-text">
                          {item.type === 'course' ? 'مقرر' : item.type === 'exam' ? 'اختبار' : 'إعلان'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <strong>{item.name || item.title}</strong>
                      {item.type === 'course' && <small>{item.instructor}</small>}
                    </td>
                    <td>
                      {item.type === 'announcement' 
                        ? new Date(item.date).toLocaleDateString('ar-EG')
                        : item.type === 'exam'
                          ? new Date(item.startTime).toLocaleString('ar-EG')
                          : 'مستمر'}
                    </td>
                    <td>
                      {renderStatusBadge(item.status)}
                    </td>
                    <td>
                      <button 
                        className="expand-btn"
                        onClick={() => toggleRow(`${item.type}-${item.id}`)}
                      >
                        {expandedRows.includes(`${item.type}-${item.id}`) ? <FiChevronUp /> : <FiChevronDown />}
                      </button>
                    </td>
                  </tr>
                  {expandedRows.includes(`${item.type}-${item.id}`) && (
                    <tr className="details-row">
                      <td colSpan="5">
                        {renderItemDetails(item)}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TheMain = ({ exams, now }) => {
  const stats = [
    { id: 1, title: 'ساعات الدراسة', value: '48', change: '+12%', icon: <FiClock />, color: '#6366F1' },
    { id: 2, title: 'الواجبات المكتملة', value: '24', change: '+5%', icon: <MdOutlineAssignment />, color: '#10B981' },
    { id: 3, title: 'الاختبارات المحلولة', value: '18', change: '+8%', icon: <MdOutlineQuiz />, color: '#3B82F6' },
    { id: 4, title: 'المستوى التعليمي', value: 'متقدم', icon: <RiGraduationCapLine />, color: '#F59E0B' }
  ];

  const courses = [
    { id: 1, name: 'الرياضيات', progress: 75, instructor: 'أ. أحمد علي', chapters: 8, color: '#6366F1' },
    { id: 2, name: 'الفيزياء', progress: 60, instructor: 'أ. سارة محمد', chapters: 6, color: '#10B981' },
    { id: 3, name: 'الكيمياء', progress: 45, instructor: 'د. خالد عبدالله', chapters: 5, color: '#3B82F6' },
    { id: 4, name: 'الأحياء', progress: 30, instructor: 'د. نوره السعد', chapters: 4, color: '#F59E0B' }
  ];

  const announcements = [
    { id: 1, title: 'بدء التسجيل في مسابقة الروبوتات', date: '2023-11-15' },
    { id: 2, title: 'ورشة عمل عن مهارات الحفظ السريع', date: '2023-11-20' },
    { id: 3, title: 'تحديث جديد على المنصة التعليمية', date: '2023-11-10' }
  ];

  return (
    <div className="the-main">
      <div className="glass-header">
        <div className="header-content">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            مرحبًا بك في منصتك التعليمية
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            استعد لتحقيق التميز الأكاديمي
          </motion.p>
        </div>
        <div className="header-stats">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.id}
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <UnifiedTable 
        courses={courses} 
        exams={exams} 
        announcements={announcements} 
        now={now}
      />

      <div className="progress-section">
        <div className="section-header">
          <h2><FiBarChart2 /> تقدمي الدراسي</h2>
        </div>
        <div className="progress-container">
          <div className="progress-chart">
            <div className="chart-header">
              <h3>معدل الإنجاز الشهري</h3>
              <span className="percentage">78%</span>
            </div>
            <ProgressRing progress={78} color="#6366F1" size={80} strokeWidth={8} />
            <div className="chart-stats">
              <div className="stat-item">
                <span className="stat-value">92%</span>
                <span className="stat-label">حضور</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">85%</span>
                <span className="stat-label">واجبات</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">76%</span>
                <span className="stat-label">اختبارات</span>
              </div>
            </div>
          </div>
          <div className="study-tips">
            <h3>نصائح للدراسة <BsGraphUp /></h3>
            <ul>
              <li>خصص 25 دقيقة للدراسة ثم 5 دقائق راحة</li>
              <li>راجع الدروس أولاً بأول</li>
              <li>استخدم الخرائط الذهنية للحفظ</li>
              <li>حل نماذج الاختبارات السابقة</li>
            </ul>
            <button className="help-btn">
              <FiHelpCircle /> مساعدة دراسية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheMain;