import React, { useState } from "react";
import "./TheMain.scss";
import { 
  FiUsers, FiCalendar, FiBook, FiBell, 
  FiChevronRight, FiClock, FiAward, FiBarChart2,
  FiFileText, FiMessageSquare, FiDownload, 
  FiAlertTriangle, FiCheckCircle, FiBookOpen
} from "react-icons/fi";
import { RiPieChart2Line } from "react-icons/ri";
import { BsThreeDots } from "react-icons/bs";
import { IoMdNotificationsOutline } from "react-icons/io";
import { TbChartArcs } from "react-icons/tb";

// مكونات فرعية
const StatCard = ({ icon, title, value, trend, color }) => (
  <div className="stat-card" style={{ "--accent-color": color }}>
    <div className="card-content">
      <div className="icon-container">{icon}</div>
      <div className="text-content">
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
    </div>
    <div className="card-footer">
      <span className={`trend ${trend.type}`}>
        {trend.icon} {trend.value}
      </span>
      <div className="mini-chart">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="chart-bar" style={{ 
            height: `${Math.random() * 60 + 20}%` 
          }} />
        ))}
      </div>
    </div>
  </div>
);

const ClassItem = ({ subject, time, class: className, type, progress }) => (
  <div className="class-item">
    <div className="class-header">
      <span className="time-badge">
        <FiClock size={14} /> {time}
      </span>
      <span className={`type-badge ${type}`}>
        {type === "theory" ? "نظرية" : "عملية"}
      </span>
    </div>
    <div className="class-body">
      <h4>{subject}</h4>
      <p>{className}</p>
    </div>
    <div className="class-footer">
      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <span>{progress}%</span>
    </div>
  </div>
);

const AssignmentItem = ({ title, subject, dueDate, submissions, priority }) => (
  <div className={`assignment-item ${priority}`}>
    <div className="assignment-header">
      <span className="subject-badge">{subject}</span>
      <span className="due-date">{dueDate}</span>
    </div>
    <h4>{title}</h4>
    <div className="assignment-footer">
      <span className="submissions">
        <FiUsers size={14} /> {submissions} تسليم
      </span>
      <button className="action-button">
        تصحيح <FiChevronRight size={14} />
      </button>
    </div>
  </div>
);

const NotificationItem = ({ title, message, time, type, unread }) => (
  <div className={`notification-item ${type} ${unread ? "unread" : ""}`}>
    <div className="notification-icon">
      {type === "urgent" && <FiAlertTriangle size={18} />}
      {type === "update" && <FiDownload size={18} />}
      {type === "info" && <FiMessageSquare size={18} />}
    </div>
    <div className="notification-content">
      <h4>{title}</h4>
      <p>{message}</p>
      <span className="time">{time}</span>
    </div>
    {unread && <div className="unread-indicator" />}
  </div>
);

const TheMain = () => {
  // بيانات الطلاب
  const statsData = [
    {
      icon: <FiUsers size={24} />,
      title: "الطلاب",
      value: "142",
      trend: { type: "up", value: "+5.2%", icon: <FiBarChart2 size={14} /> },
      color: "#4E7BED"
    },
    {
      icon: <FiCalendar size={24} />,
      title: "الحصص اليوم",
      value: "4",
      trend: { type: "neutral", value: "مستقر", icon: <FiCheckCircle size={14} /> },
      color: "#6ACD8B"
    },
    {
      icon: <FiBookOpen size={24} />,
      title: "واجبات بانتظار التصحيح",
      value: "8",
      trend: { type: "down", value: "-3.1%", icon: <FiAlertTriangle size={14} /> },
      color: "#FF6B6B"
    },
    {
      icon: <IoMdNotificationsOutline size={24} />,
      title: "إشعارات جديدة",
      value: "3",
      trend: { type: "up", value: "+20%", icon: <FiBarChart2 size={14} /> },
      color: "#9C57E4"
    }
  ];

  // الحصص القادمة
  const classesData = [
    {
      subject: "الرياضيات",
      class: "الصف 10A",
      time: "10:00 - 11:30",
      type: "theory",
      progress: 75
    },
    {
      subject: "الفيزياء",
      class: "الصف 11B",
      time: "12:00 - 13:30",
      type: "lab",
      progress: 40
    },
    {
      subject: "الكيمياء",
      class: "الصف 10C",
      time: "14:00 - 15:30",
      type: "lab",
      progress: 20
    }
  ];

  // الواجبات غير المصححة
  const assignmentsData = [
    {
      title: "الواجب 1 - الدوال التربيعية",
      subject: "الرياضيات",
      dueDate: "20 مايو 2023",
      submissions: 24,
      priority: "high"
    },
    {
      title: "تجربة معملية - التفاعلات الكيميائية",
      subject: "الكيمياء",
      dueDate: "22 مايو 2023",
      submissions: 18,
      priority: "medium"
    },
    {
      title: "بحث عن القوانين الفيزيائية",
      subject: "الفيزياء",
      dueDate: "25 مايو 2023",
      submissions: 30,
      priority: "low"
    }
  ];

  // الإشعارات
  const notificationsData = [
    {
      title: "اجتماع المدرسين",
      message: "اجتماع طارئ يوم الخميس الساعة 11 صباحاً",
      time: "منذ ساعة",
      type: "urgent",
      unread: true
    },
    {
      title: "تحديث المنهج",
      message: "تم تحديث منهج الكيمياء للصف العاشر",
      time: "منذ يومين",
      type: "update",
      unread: false
    },
    {
      title: "نظام الدرجات الجديد",
      message: "تم تحديث نظام إدخال الدرجات للفصل الثالث",
      time: "منذ 3 أيام",
      type: "info",
      unread: false
    }
  ];

  return (
    <div className="teacher-dashboard">
      {/* شريط العنوان */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>الرئيسية</h1>
          <p>نظرة عامة على أدائك اليومي</p>
        </div>
        <div className="date-badge">
          <span>الأربعاء، 24 مايو 2023</span>
        </div>
      </div>

      {/* بطاقات الإحصائيات */}
      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* المحتوى الرئيسي */}
      <div className="content-grid">
        {/* الحصص القادمة */}
        <div className="content-section classes-section">
          <div className="section-header">
            <h2>
              <FiCalendar className="section-icon" />
              الحصص القادمة
            </h2>
            <button className="view-all">
              عرض الكل <FiChevronRight size={16} />
            </button>
          </div>
          <div className="section-content">
            {classesData.map((classItem, index) => (
              <ClassItem key={index} {...classItem} />
            ))}
          </div>
        </div>

        {/* الواجبات */}
        <div className="content-section assignments-section">
          <div className="section-header">
            <h2>
              <FiFileText className="section-icon" />
              الواجبات
            </h2>
            <div className="section-actions">
              <button className="view-all">
                عرض الكل <FiChevronRight size={16} />
              </button>
              <button className="menu-button">
                <BsThreeDots size={18} />
              </button>
            </div>
          </div>
          <div className="section-content">
            <div className="assignments-tabs">
              <button className="tab active">بانتظار التصحيح (8)</button>
              <button className="tab">المكتملة (24)</button>
            </div>
            <div className="assignments-list">
              {assignmentsData.map((assignment, index) => (
                <AssignmentItem key={index} {...assignment} />
              ))}
            </div>
          </div>
        </div>

        {/* الإشعارات */}
        <div className="content-section notifications-section">
          <div className="section-header">
            <h2>
              <FiBell className="section-icon" />
              الإشعارات
            </h2>
            <button className="view-all">
              عرض الكل <FiChevronRight size={16} />
            </button>
          </div>
          <div className="section-content">
            {notificationsData.map((notification, index) => (
              <NotificationItem key={index} {...notification} />
            ))}
          </div>
        </div>

        {/* التحليلات */}
        <div className="content-section analytics-section">
          <div className="section-header">
            <h2>
              <RiPieChart2Line className="section-icon" />
              تحليلات الأداء
            </h2>
            <select className="time-selector">
              <option>هذا الأسبوع</option>
              <option>هذا الشهر</option>
              <option>هذا الفصل</option>
            </select>
          </div>
          <div className="section-content">
            <div className="analytics-chart">
              <TbChartArcs size={48} className="chart-icon" />
              <p>رسم بياني يظهر تقدم الطلاب</p>
            </div>
            <div className="analytics-stats">
              <div className="analytics-stat">
                <span className="stat-label">معدل الحضور</span>
                <span className="stat-value">94%</span>
                <div className="progress-track">
                  <div className="progress-bar" style={{ width: "94%" }} />
                </div>
              </div>
              <div className="analytics-stat">
                <span className="stat-label">متوسط الدرجات</span>
                <span className="stat-value">82%</span>
                <div className="progress-track">
                  <div className="progress-bar" style={{ width: "82%" }} />
                </div>
              </div>
              <div className="analytics-stat">
                <span className="stat-label">إنجاز الواجبات</span>
                <span className="stat-value">76%</span>
                <div className="progress-track">
                  <div className="progress-bar" style={{ width: "76%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheMain;