import React from 'react';
import { 
  FiBook, 
  FiAward, 
  FiClock, 
  FiAlertTriangle, 
  FiChevronRight, 
  FiExternalLink,
  FiBarChart2,
  FiCheckCircle
} from 'react-icons/fi';
import { 
  RiBook2Line, 
  RiSurveyLine,
  RiCalendarTodoLine
} from 'react-icons/ri';
import { 
  BsGraphUp, 
  BsCalendarCheck,
  BsThreeDotsVertical
} from 'react-icons/bs';
import { 
  MdOutlineScience, 
  MdOutlineCalculate,
  MdOutlineAssignment
} from 'react-icons/md';
import "./TheMain.scss"

const TheMain = ({ exams, now }) => {
  // بيانات البطاقات الإحصائية
  const statsData = [
    { 
      id: 1, 
      title: "المقررات النشطة", 
      value: 3, 
      icon: <RiBook2Line className="stat-icon" />, 
      color: "#6366f1", 
      trend: 12,
      desc: "زيادة 12% عن الشهر الماضي"
    },
    { 
      id: 2, 
      title: "متوسط الدرجات", 
      value: 84.5, 
      unit: "%", 
      icon: <BsGraphUp className="stat-icon" />, 
      color: "#10b981", 
      trend: 2.3,
      desc: "تحسن بمقدار 2.3%"
    },
    { 
      id: 3, 
      title: "الاختبارات القادمة", 
      value: exams.filter(e => e.startTime > now).length, 
      icon: <RiSurveyLine className="stat-icon" />, 
      color: "#f59e0b", 
      trend: -1,
      desc: "انخفاض اختبار واحد"
    }
  ];

  // بيانات الجدول الموحد
  const tableData = [
    ...exams.filter(e => e.startTime > now).slice(0, 2).map(exam => ({
      id: `exam-${exam.id}`,
      type: "exam",
      icon: <RiCalendarTodoLine />,
      title: exam.name,
      meta: `${exam.type} • ${exam.questions} أسئلة`,
      course: exam.author,
      time: exam.startTime,
      progress: null,
      action: { label: "بدء الاختبار", color: "#4f46e5", icon: <FiExternalLink /> }
    })),
    {
      id: "alert-1",
      type: "alert",
      icon: <FiAlertTriangle />,
      title: "تم رفع واجب في مادة الفيزياء",
      meta: "موعد التسليم: غدًا",
      course: "الفيزياء",
      time: "منذ ساعتين",
      progress: null,
      action: { label: "عرض", color: "#d946ef", icon: <MdOutlineAssignment /> }
    },
    {
      id: "alert-2",
      type: "alert",
      icon: <FiAlertTriangle />,
      title: "تم إعلان نتيجة اختبار اللغة العربية",
      meta: "الدرجة: 85%",
      course: "اللغة العربية",
      time: "منذ يوم",
      progress: null,
      action: { label: "عرض", color: "#d946ef", icon: <FiBarChart2 /> }
    },
    {
      id: "course-1",
      type: "course",
      icon: <MdOutlineScience />,
      title: "الفيزياء",
      meta: "أ. سارة عثمان",
      course: null,
      time: "نشط",
      progress: 80,
      action: { label: "متابعة", color: "#10b981", icon: <FiCheckCircle /> }
    },
    {
      id: "course-2",
      type: "course",
      icon: <MdOutlineCalculate />,
      title: "الرياضيات",
      meta: "أ. أحمد علي",
      course: null,
      time: "قيد التقدم",
      progress: 40,
      action: { label: "متابعة", color: "#10b981", icon: <FiCheckCircle /> }
    }
  ];

  return (
    <div className="academic-dashboard">
      {/* بطاقات الإحصائيات المطورة */}
      <div className="stats-container">
        {statsData.map(stat => (
          <div key={stat.id} className="stat-card" style={{ "--accent": stat.color }}>
            <div className="card-header">
              <div className="stat-icon-container">
                {stat.icon}
              </div>
              <div className="stat-trend" data-trend={stat.trend > 0 ? 'up' : 'down'}>
                {stat.trend > 0 ? '+' : ''}{stat.trend}%
              </div>
            </div>
            <div className="card-body">
              <h3 className="stat-title">{stat.title}</h3>
              <div className="stat-value">
                {stat.value}
                {stat.unit && <span className="unit">{stat.unit}</span>}
              </div>
              <p className="stat-desc">{stat.desc}</p>
            </div>
            <div className="card-wave"></div>
          </div>
        ))}
      </div>

      {/* الجدول التفاعلي */}
      <div className="academic-table-container">
        <div className="table-controls">
          <h2 className="table-title">النشاط الأكاديمي</h2>
          <div className="table-filters">
            <button className="filter-btn active">الكل</button>
            <button className="filter-btn">الاختبارات</button>
            <button className="filter-btn">التنبيهات</button>
            <button className="filter-btn">المقررات</button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="academic-table">
            <thead>
              <tr>
                <th className="type-header">النوع</th>
                <th className="content-header">المحتوى</th>
                <th className="meta-header">التفاصيل</th>
                <th className="status-header">الحالة</th>
                <th className="action-header"></th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((item) => (
                <tr key={item.id} className={`data-row ${item.type}-row`}>
                  <td className="type-cell">
                    <div className={`type-indicator ${item.type}`}>
                      {item.icon}
                      <span className="type-label">
                        {item.type === 'exam' && 'اختبار'}
                        {item.type === 'alert' && 'تنبيه'}
                        {item.type === 'course' && 'مقرر'}
                      </span>
                    </div>
                  </td>
                  <td className="content-cell">
                    <div className="content-wrapper">
                      <h3 className="item-title">{item.title}</h3>
                      <p className="item-meta">{item.meta}</p>
                    </div>
                  </td>
                  <td className="meta-cell">
                    {item.course ? (
                      <div className="course-tag">
                        <FiBook className="course-icon"/>
                        <span>{item.course}</span>
                      </div>
                    ) : (
                      <div className="progress-tracker">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                        <span className="progress-value">{item.progress}%</span>
                      </div>
                    )}
                  </td>
                  <td className="status-cell">
                    {typeof item.time === 'string' ? (
                      <span className={`status-badge ${item.time.includes('نشط') ? 'active' : 'pending'}`}>
                        {item.time}
                      </span>
                    ) : (
                      <div className="time-display">
                        <span className="date">
                          {item.time.toLocaleDateString('ar-SA', { weekday: 'short', day: 'numeric', month: 'short' })}
                        </span>
                        <span className="time">
                          {item.time.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="action-cell">
                    <div className="action-buttons">
                      <button 
                        className="main-action"
                        style={{ backgroundColor: item.action.color }}
                      >
                        {item.action.icon}
                        {item.action.label}
                      </button>
                      <button className="menu-action">
                        <BsThreeDotsVertical />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <div className="rows-counter">عرض 1-{tableData.length} من {tableData.length}</div>
          <button className="view-all-btn">
            عرض الكل
            <FiChevronRight className="chevron-icon"/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TheMain;