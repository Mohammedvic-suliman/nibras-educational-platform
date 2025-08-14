import React, { useState, useEffect } from 'react';
import { 
  FiBell, FiMail, FiAlertCircle, FiCalendar, 
  FiDollarSign, FiUser, FiFilter, FiChevronDown, 
  FiChevronUp, FiTrash2, FiCheck, FiStar 
} from 'react-icons/fi';
import './Notifications.scss';

const Notifications = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [timeFilter, setTimeFilter] = useState('all');
  const [expandedNotifications, setExpandedNotifications] = useState({});
  const [notifications, setNotifications] = useState([]);

  const students = [
    {
      id: 1,
      name: 'أحمد محمد',
      school: 'مدرسة النور الابتدائية',
      grade: 'الصف الرابع',
      image: 'https://randomuser.me/api/portraits/boys/1.jpg'
    },
    {
      id: 2,
      name: 'سارة محمد',
      school: 'مدرسة الأمل الثانوية',
      grade: 'الصف الأول ثانوي',
      image: 'https://randomuser.me/api/portraits/girls/1.jpg'
    }
  ];

  const schools = [
    { id: 1, name: 'مدرسة النور الابتدائية' },
    { id: 2, name: 'مدرسة الأمل الثانوية' }
  ];


  useEffect(() => {
    const sampleNotifications = [
      {
        id: 1,
        studentId: 1,
        schoolId: 1,
        type: 'message',
        title: 'رسالة من المدرسة',
        content: 'يرجى حضور اجتماع أولياء الأمور يوم الخميس الموافق 2023-10-05 في تمام الساعة 3 مساءً',
        date: '2023-10-01T10:30:00',
        read: false,
        important: true,
        sender: 'إدارة المدرسة'
      },
      {
        id: 2,
        studentId: 1,
        schoolId: 1,
        type: 'payment',
        title: 'تنبيه بدفع الرسوم',
        content: 'الرجاء سداد رسوم الفصل الدراسي الثاني قبل تاريخ 2023-10-15 لتجنب الغرامة المالية',
        date: '2023-09-28T14:15:00',
        read: true,
        important: true,
        amount: 1500
      },
      {
        id: 3,
        studentId: 2,
        schoolId: 2,
        type: 'event',
        title: 'فعالية مدرسية',
        content: 'سيتم تنظيم رحلة علمية إلى المتحف الوطني يوم الأحد الموافق 2023-10-08. الرجاء تعبئة نموذج الموافقة',
        date: '2023-09-25T09:00:00',
        read: true,
        important: false
      },
      {
        id: 4,
        studentId: 1,
        schoolId: 1,
        type: 'behavior',
        title: 'ملاحظة سلوكية',
        content: 'نود إعلامكم بوجود ملاحظة على سلوك الطالب خلال حصة الرياضيات اليوم. يرجى التواصل مع المرشد الطلابي',
        date: '2023-09-20T12:45:00',
        read: false,
        important: true,
        severity: 'medium'
      },
      {
        id: 5,
        studentId: 2,
        schoolId: 2,
        type: 'academic',
        title: 'تقرير أداء شهري',
        content: 'يتوفر الآن التقرير الشهري لأداء الطالب. يمكنكم الاطلاع عليه من خلال قسم التقارير',
        date: '2023-09-15T08:00:00',
        read: true,
        important: false
      }
    ];
    setNotifications(sampleNotifications);
  }, []);

  const toggleNotificationExpansion = (id) => {
    setExpandedNotifications(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const toggleImportant = (id) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, important: !notif.important } : notif
    ));
  };

  const handleStudentChange = (e) => {
    setSelectedStudent(e.target.value);
  };

  const handleSchoolChange = (e) => {
    setSelectedSchool(e.target.value);
  };

  const handleTimeFilterChange = (e) => {
    setTimeFilter(e.target.value);
  };

  const filteredNotifications = notifications.filter(notif => {
   
    if (selectedStudent && notif.studentId !== parseInt(selectedStudent)) {
      return false;
    }
    
    
    if (selectedSchool && notif.schoolId !== parseInt(selectedSchool)) {
      return false;
    }
    
    
    if (activeTab !== 'all' && notif.type !== activeTab) {
      return false;
    }
    
    
    if (timeFilter === 'unread' && notif.read) {
      return false;
    }
    
    if (timeFilter === 'important' && !notif.important) {
      return false;
    }
    
    return true;
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'message':
        return <FiMail className="notification-icon" />;
      case 'payment':
        return <FiDollarSign className="notification-icon" />;
      case 'event':
        return <FiCalendar className="notification-icon" />;
      case 'behavior':
        return <FiAlertCircle className="notification-icon" />;
      case 'academic':
        return <FiUser className="notification-icon" />;
      default:
        return <FiBell className="notification-icon" />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'message':
        return '#4e73df';
      case 'payment':
        return '#1cc88a';
      case 'event':
        return '#f6c23e';
      case 'behavior':
        return '#e74a3b';
      case 'academic':
        return '#36b9cc';
      default:
        return '#858796';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h2>
          <FiBell className="header-icon" />
          التنبيهات والإشعارات
        </h2>
        
        <div className="header-actions">
          <button 
            className="mark-all-read"
            onClick={markAllAsRead}
            disabled={notifications.every(notif => notif.read)}
          >
            تعيين الكل كمقروء
          </button>
        </div>
      </div>

      <div className="notifications-filters">
        <div className="filter-group">
          <label htmlFor="student-filter">الطالب:</label>
          <select 
            id="student-filter" 
            value={selectedStudent || ''}
            onChange={handleStudentChange}
          >
            <option value="">جميع الطلاب</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.school}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="school-filter">المدرسة:</label>
          <select 
            id="school-filter" 
            value={selectedSchool || ''}
            onChange={handleSchoolChange}
          >
            <option value="">جميع المدارس</option>
            {schools.map(school => (
              <option key={school.id} value={school.id}>{school.name}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="time-filter">التصفية:</label>
          <select 
            id="time-filter" 
            value={timeFilter}
            onChange={handleTimeFilterChange}
          >
            <option value="all">الكل</option>
            <option value="unread">غير المقروء</option>
            <option value="important">مهم</option>
          </select>
        </div>
      </div>

      <div className="notifications-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          الكل
        </button>
        <button 
          className={`tab-btn ${activeTab === 'message' ? 'active' : ''}`}
          onClick={() => setActiveTab('message')}
        >
          <FiMail className="tab-icon" />
          رسائل
        </button>
        <button 
          className={`tab-btn ${activeTab === 'payment' ? 'active' : ''}`}
          onClick={() => setActiveTab('payment')}
        >
          <FiDollarSign className="tab-icon" />
          رسوم
        </button>
        <button 
          className={`tab-btn ${activeTab === 'event' ? 'active' : ''}`}
          onClick={() => setActiveTab('event')}
        >
          <FiCalendar className="tab-icon" />
          فعاليات
        </button>
        <button 
          className={`tab-btn ${activeTab === 'behavior' ? 'active' : ''}`}
          onClick={() => setActiveTab('behavior')}
        >
          <FiAlertCircle className="tab-icon" />
          سلوكيات
        </button>
        <button 
          className={`tab-btn ${activeTab === 'academic' ? 'active' : ''}`}
          onClick={() => setActiveTab('academic')}
        >
          <FiUser className="tab-icon" />
          أكاديمية
        </button>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="empty-state">
            <FiBell className="empty-icon" />
            <p>لا توجد إشعارات لعرضها</p>
          </div>
        ) : (
          filteredNotifications.map(notification => {
            const student = students.find(s => s.id === notification.studentId);
            const school = schools.find(s => s.id === notification.schoolId);
            
            return (
              <div 
                key={notification.id} 
                className={`notification-item ${!notification.read ? 'unread' : ''} ${notification.important ? 'important' : ''}`}
                style={{ borderLeftColor: getNotificationColor(notification.type) }}
              >
                <div 
                  className="notification-header"
                  onClick={() => toggleNotificationExpansion(notification.id)}
                >
                  <div className="notification-meta">
                    {getNotificationIcon(notification.type)}
                    <div className="notification-title">
                      <h4>{notification.title}</h4>
                      <div className="notification-info">
                        {student && (
                          <span className="student-info">
                            <FiUser size={12} /> {student.name}
                          </span>
                        )}
                        {school && (
                          <span className="school-info">
                            <FiUser size={12} /> {school.name}
                          </span>
                        )}
                        <span className="date-info">
                          {formatDate(notification.date)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="notification-actions">
                    <button 
                      className={`star-btn ${notification.important ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleImportant(notification.id);
                      }}
                    >
                      <FiStar />
                    </button>
                    <div className="expand-toggle">
                      {expandedNotifications[notification.id] ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                  </div>
                </div>
                
                {expandedNotifications[notification.id] && (
                  <div className="notification-details">
                    <div className="notification-content">
                      <p>{notification.content}</p>
                      
                      {notification.type === 'payment' && (
                        <div className="payment-details">
                          <div className="detail-item">
                            <span className="detail-label">المبلغ:</span>
                            <span className="detail-value">{notification.amount} ج.س</span>
                          </div>
                          <button className="pay-now-btn">سداد الآن</button>
                        </div>
                      )}
                      
                      {notification.type === 'behavior' && (
                        <div className="severity-indicator">
                          <span className={`severity-dot ${notification.severity}`}></span>
                          <span className="severity-text">
                            {notification.severity === 'high' ? 'عالية' : 
                             notification.severity === 'medium' ? 'متوسطة' : 'منخفضة'}
                          </span>
                        </div>
                      )}
                      
                      {notification.sender && (
                        <div className="sender-info">
                          <span className="sender-label">المرسل:</span>
                          <span className="sender-name">{notification.sender}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="notification-footer">
                      {!notification.read && (
                        <button 
                          className="mark-read-btn"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <FiCheck /> تعيين كمقروء
                        </button>
                      )}
                      <button 
                        className="delete-btn"
                        onClick={() => deleteNotification(notification.id)}
                      >
                        <FiTrash2 /> حذف
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Notifications;