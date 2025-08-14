import React from 'react';
import { FiUsers, FiCalendar, FiFileText, FiBell, FiBook, FiClock, FiMapPin,FiCheckCircle } from 'react-icons/fi';
import './TheMain.scss';

const TheMain = ({ upcomingLectures, now }) => {
  // بيانات افتراضية
  const stats = [
    { id: 1, title: "إجمالي الطلاب", value: "142", icon: <FiUsers size={24} />, color: "#4e73df" },
    { id: 2, title: "المقررات النشطة", value: "5", icon: <FiBook size={24} />, color: "#1cc88a" },
    { id: 3, title: "اختبارات قادمة", value: "3", icon: <FiFileText size={24} />, color: "#f6c23e" },
    { id: 4, title: "إشعارات جديدة", value: "7", icon: <FiBell size={24} />, color: "#e74a3b" }
  ];

  const recentActivities = [
    { id: 1, title: "تم رفع الدرجات", course: "هندسة الحاسوب", time: "منذ ساعتين", type: "grading" },
    { id: 2, title: "طلب مقابلة", student: "أحمد محمد", time: "منذ يوم", type: "meeting" },
    { id: 3, title: "تسجيل حضور", course: "هندسة البرمجيات", time: "منذ 3 أيام", type: "attendance" }
  ];

  return (
    <div className="teacher-dashboard">
      {/* العنوان الرئيسي */}
      <div className="dashboard-header">
        <h2>لوحة التحكم</h2>
        <p>مرحباً بك، د. أحمد. إليك ملخص سريع لأنشطتك اليومية.</p>
      </div>

      {/* إحصائيات سريعة */}
      <div className="stats-cards">
        {stats.map(stat => (
          <div key={stat.id} className="stat-card" style={{ borderBottom: `4px solid ${stat.color}` }}>
            <div className="stat-icon" style={{ color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* المحاضرات القادمة */}
      <div className="dashboard-section">
        <div className="section-header">
          <h3><FiCalendar /> المحاضرات القادمة</h3>
          <button className="view-all">عرض الكل</button>
        </div>
        <div className="lectures-grid">
          {upcomingLectures.map(lecture => (
            <div key={lecture.id} className="lecture-card">
              <div className="lecture-time">
                <FiClock />
                <span>{lecture.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="lecture-details">
                <h4>{lecture.title}</h4>
                <p className="course-name">{lecture.course}</p>
                <div className="lecture-meta">
                  <span className="duration"><FiClock size={14} /> {lecture.duration}</span>
                  <span className="location"><FiMapPin size={14} /> {lecture.classroom}</span>
                </div>
              </div>
              <button className="start-btn">بدء المحاضرة</button>
            </div>
          ))}
        </div>
      </div>

      {/* الأنشطة الأخيرة والإشعارات */}
      <div className="bottom-section">
        {/* الأنشطة الأخيرة */}
        <div className="activities-section">
          <div className="section-header">
            <h3>الأنشطة الأخيرة</h3>
          </div>
          <div className="activities-list">
            {recentActivities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon ${activity.type}`}>
                  {activity.type === 'grading' && <FiFileText />}
                  {activity.type === 'meeting' && <FiUsers />}
                  {activity.type === 'attendance' && <FiCheckCircle />}
                </div>
                <div className="activity-details">
                  <h4>{activity.title}</h4>
                  <p>{activity.course || activity.student}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* الإشعارات المهمة */}
        <div className="notifications-section">
          <div className="section-header">
            <h3><FiBell /> الإشعارات المهمة</h3>
          </div>
          <div className="notifications-list">
            <div className="notification-item important">
              <div className="notification-badge">!</div>
              <div className="notification-content">
                <h4>اجتماع هيئة التدريس</h4>
                <p>اجتماع طارئ يوم الخميس القادم الساعة 10 صباحاً</p>
                <span className="notification-time">منذ يومين</span>
              </div>
            </div>
            <div className="notification-item">
              <div className="notification-content">
                <h4>تحديث النظام</h4>
                <p>تم تحديث نظام إدارة المقررات بإصدار جديد</p>
                <span className="notification-time">منذ أسبوع</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheMain;