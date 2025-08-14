import React from 'react';
import { 
  FiAlertCircle, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiCalendar, 
  FiAward, 
  FiClock,
  FiBarChart2,
  FiUser,
  FiBook,
  FiMail,
  FiDownload,
  FiPrinter
} from 'react-icons/fi';
import { 
  CircularProgressbarWithChildren, 
  buildStyles 
} from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './TheMain.scss';

const TheMain = () => {
  const students = [
    {
      id: 1,
      name: "أحمد محمد",
      school: "مدرسة النخبة الثانوية",
      grade: "الصف العاشر",
      avatar: "https://randomuser.me/api/portraits/boy/1.jpg",
      attendance: {
        present: 24,
        absent: 2,
        late: 1,
        percentage: 92.3,
        trend: "up",
        target: 95
      },
      grades: {
        average: 88,
        trend: "up",
        target: 90,
        subjects: [
          { name: "الرياضيات", grade: 95, trend: "up", icon: <FiBarChart2 /> },
          { name: "العلوم", grade: 90, trend: "up", icon: <FiBook /> },
          { name: "اللغة العربية", grade: 85, trend: "down", icon: <FiUser /> }
        ]
      },
      notifications: [
        { id: 1, title: "اجتماع أولياء الأمور الغد", date: "غداً 10:00 ص", urgent: true, icon: <FiAlertCircle /> },
        { id: 2, title: "تم رفع نتائج الرياضيات", date: "منذ يومين", urgent: false, icon: <FiAward /> }
      ]
    },
    {
      id: 2,
      name: "سارة محمد",
      school: "جامعة الملك سعود",
      grade: "السنة الثانية",
      avatar: "https://randomuser.me/api/portraits/girl/1.jpg",
      attendance: {
        present: 28,
        absent: 1,
        late: 0,
        percentage: 96.6,
        trend: "up",
        target: 95
      },
      grades: {
        average: 91,
        trend: "up",
        target: 90,
        subjects: [
          { name: "الفيزياء", grade: 93, trend: "up", icon: <FiBarChart2 /> },
          { name: "الكيمياء", grade: 89, trend: "down", icon: <FiBook /> },
          { name: "الأحياء", grade: 92, trend: "up", icon: <FiUser /> }
        ]
      },
      notifications: [
        { id: 1, title: "آخر موعد لتسجيل المواد", date: "5 أيام متبقية", urgent: true, icon: <FiCalendar /> },
        { id: 2, title: "نتائج منتصف الفصل", date: "منذ أسبوع", urgent: false, icon: <FiAward /> }
      ]
    }
  ];

  return (
    <div className="the-main">
      <div className="dashboard-header">
        <h1 className="welcome-title">لوحة متابعة الأبناء</h1>
        <div className="header-actions">
          <button className="action-btn print">
            <FiPrinter size={18} />
            <span>طباعة التقارير</span>
          </button>
          <button className="action-btn export">
            <FiDownload size={18} />
            <span>تصدير البيانات</span>
          </button>
        </div>
      </div>
      
      <div className="students-grid">
        {students.map(student => (
          <div key={student.id} className="student-profile">
            <div className="profile-header">
              <div className="avatar-container">
                <img 
                  src={student.avatar} 
                  alt={student.name}
                  className="student-avatar"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/120';
                  }}
                />
                <div className="status-indicator"></div>
              </div>
              <div className="student-meta">
                <h2>{student.name}</h2>
                <p className="institution">{student.school}</p>
                <div className="grade-level">{student.grade}</div>
              </div>
            </div>
            
            <div className="performance-metrics">
              {/* مؤشر الحضور */}
              <div className="metric-card attendance">
                <div className="metric-header">
                  <FiCalendar className="metric-icon" />
                  <h3>الحضور والانضباط</h3>
                  <div className="trend-badge">
                    {student.attendance.trend === "up" ? 
                      <FiTrendingUp className="up" /> : 
                      <FiTrendingDown className="down" />}
                  </div>
                </div>
                <div className="metric-content">
                  <div className="progress-container">
                    <CircularProgressbarWithChildren
                      value={student.attendance.percentage}
                      strokeWidth={8}
                      styles={buildStyles({
                        pathColor: student.attendance.percentage >= student.attendance.target ? 
                                  '#1fc675' : '#ff9f43',
                        trailColor: 'rgba(0, 0, 0, 0.1)',
                        textColor: '#333',
                      })}
                    >
                      <div className="progress-value">
                        {student.attendance.percentage}%
                      </div>
                    </CircularProgressbarWithChildren>
                  </div>
                  <div className="attendance-details">
                    <div className="detail-item present">
                      <span className="count">{student.attendance.present}</span>
                      <span className="label">حضور</span>
                    </div>
                    <div className="detail-item absent">
                      <span className="count">{student.attendance.absent}</span>
                      <span className="label">غياب</span>
                    </div>
                    <div className="detail-item late">
                      <span className="count">{student.attendance.late}</span>
                      <span className="label">تأخير</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* مؤشر الأداء الأكاديمي */}
              <div className="metric-card grades">
                <div className="metric-header">
                  <FiAward className="metric-icon" />
                  <h3>الأداء الأكاديمي</h3>
                  <div className="trend-badge">
                    {student.grades.trend === "up" ? 
                      <FiTrendingUp className="up" /> : 
                      <FiTrendingDown className="down" />}
                  </div>
                </div>
                <div className="metric-content">
                  <div className="grade-summary">
                    <div className="average-grade">
                      <span className="value">{student.grades.average}</span>
                      <span className="label">المعدل</span>
                    </div>
                    <div className="target-grade">
                      <span className="label">الهدف</span>
                      <span className="value">{student.grades.target}</span>
                    </div>
                  </div>
                  <div className="subjects-performance">
                    {student.grades.subjects.map((subject, index) => (
                      <div key={index} className="subject-item">
                        <div className="subject-icon">
                          {subject.icon}
                        </div>
                        <div className="subject-info">
                          <span className="name">{subject.name}</span>
                          <span className={`grade ${subject.trend}`}>
                            {subject.grade}
                            {subject.trend === "up" ? 
                              <FiTrendingUp className="icon" /> : 
                              <FiTrendingDown className="icon" />}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* التنبيهات العاجلة */}
              <div className="metric-card alerts">
                <div className="metric-header">
                  <FiAlertCircle className="metric-icon" />
                  <h3>التنبيهات المهمة</h3>
                  <div className="badge">{student.notifications.filter(n => n.urgent).length}</div>
                </div>
                <div className="metric-content">
                  {student.notifications.filter(n => n.urgent).map(notification => (
                    <div key={notification.id} className="alert-item">
                      <div className="alert-icon">
                        {notification.icon}
                      </div>
                      <div className="alert-content">
                        <h4>{notification.title}</h4>
                        <p>
                          <FiClock size={14} />
                          {notification.date}
                        </p>
                      </div>
                    </div>
                  ))}
                  {student.notifications.filter(n => !n.urgent).length > 0 && (
                    <div className="view-all">
                      <button className="text-btn">
                        عرض جميع التنبيهات ({student.notifications.length})
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="quick-actions-section">
        <h2 className="section-title">الإجراءات السريعة</h2>
        <div className="actions-grid">
          <button className="action-card">
            <div className="action-icon">
              <FiMail size={24} />
            </div>
            <h3>مراسلة المدرسة</h3>
            <p>إرسال رسالة مباشرة</p>
          </button>
          <button className="action-card">
            <div className="action-icon">
              <FiCalendar size={24} />
            </div>
            <h3>جدول الحصص</h3>
            <p>عرض الجدول الأسبوعي</p>
          </button>
          <button className="action-card">
            <div className="action-icon">
              <FiBook size={24} />
            </div>
            <h3>الواجبات المنزلية</h3>
            <p>عرض المهام المطلوبة</p>
          </button>
          <button className="action-card">
            <div className="action-icon">
              <FiUser size={24} />
            </div>
            <h3>تقرير السلوك</h3>
            <p>متابعة السلوك المدرسي</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TheMain;