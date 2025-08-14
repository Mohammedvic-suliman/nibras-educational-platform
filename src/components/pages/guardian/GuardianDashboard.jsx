import React, { useState, useEffect, useRef } from "react";
import "./GuardianDashboard.scss";
import logo from "../../../assets/images/nibras.png";
import logopng from "../../../assets/images/nib.png";
import { 
  FiBell, FiSun, FiMoon, FiMessageSquare, FiMail, FiHome, 
  FiFileText, FiUsers, FiBarChart2, FiSettings, FiX, FiLogOut,
  FiBook, FiCalendar, FiCheckCircle, FiClipboard, FiCreditCard,
  FiAlertCircle, FiClock, FiPieChart, FiList, FiBookOpen,FiDownload,FiWifiOff
} from "react-icons/fi";
import TheMain from "./links/theMain/TheMain";
import Attendance from "./links/attendance/Attendance";
import Grades from "./links/grades/Grades";
import Assignments from "./links/assignments/Assignments";
import Schedule from "./links/schedule/Schedule";
import Notifications from "./links/notifications/Notifications";
import Payments from "./links/payments/Payments";
import Communication from "./links/communication/Communication";

const GuardianDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessagesDropdown, setShowMessagesDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showSystemMenu, setShowSystemMenu] = useState(false);
  const [dataSaverMode, setDataSaverMode] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);

  const notificationsRef = useRef(null);
  const messagesRef = useRef(null);
  const profileRef = useRef(null);
  const systemMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (messagesRef.current && !messagesRef.current.contains(event.target)) {
        setShowMessagesDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
      if (systemMenuRef.current && !systemMenuRef.current.contains(event.target)) {
        setShowSystemMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const sidebarExpanded = !sidebarCollapsed || sidebarHovered;

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    setShowMessagesDropdown(false);
    setShowProfileDropdown(false);
    setShowSystemMenu(false);
  };

  const toggleMessages = () => {
    setShowMessagesDropdown(!showMessagesDropdown);
    setShowNotifications(false);
    setShowProfileDropdown(false);
    setShowSystemMenu(false);
  };

  const toggleProfile = () => {
    setShowProfileDropdown(!showProfileDropdown);
    setShowNotifications(false);
    setShowMessagesDropdown(false);
    setShowSystemMenu(false);
  };

  const toggleSystemMenu = () => {
    setShowSystemMenu(!showSystemMenu);
    setShowNotifications(false);
    setShowMessagesDropdown(false);
    setShowProfileDropdown(false);
  };

  const [directMessages, setDirectMessages] = useState([
    { id: 1, sender: "المدرسة الابتدائية", message: "اجتماع أولياء الأمور يوم الخميس", time: "منذ ساعتين", unread: true },
    { id: 2, sender: "المعلم أحمد", message: "تقرير أداء الطالب", time: "منذ يوم", unread: false },
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, text: "تقرير الحضور الشهري متاح الآن", time: "منذ 10 دقائق" },
    { id: 2, text: "تم رفع نتائج امتحان الرياضيات", time: "منذ ساعة" },
    { id: 3, text: "تنبيه: غياب الطالب يوم الأحد", time: "منذ 3 ساعات" }
  ]);

  const [attendance, setAttendance] = useState([
    { date: "2023-10-01", status: "حاضر" },
    { date: "2023-10-02", status: "حاضر" },
    { date: "2023-10-03", status: "غائب" }
  ]);

  const [grades, setGrades] = useState([
    { subject: "الرياضيات", score: 85, average: 75, rank: 10 },
    { subject: "اللغة العربية", score: 90, average: 82, rank: 5 },
    { subject: "العلوم", score: 78, average: 80, rank: 15 }
  ]);

  const [assignments, setAssignments] = useState([
    { id: 1, subject: "الرياضيات", title: "تمارين الجبر", dueDate: "2023-10-10", status: "مكتمل" },
    { id: 2, subject: "العلوم", title: "تجربة المغناطيس", dueDate: "2023-10-15", status: "قيد التنفيذ" }
  ]);

  const [schedule, setSchedule] = useState([
    { day: "الأحد", time: "08:00 - 09:30", subject: "الرياضيات" },
    { day: "الاثنين", time: "10:00 - 11:30", subject: "العلوم" }
  ]);

  return (
    <div className={`dashboard ${darkMode ? "dark-mode" : ""} rtl ${activeTab === "dashboard" ? "dashboard-active" : ""}`}>
      <aside 
        className={`sidebar ${sidebarCollapsed ? "collapsed" : ""} ${sidebarHovered ? "hovered" : ""}`}
        onMouseEnter={() => setSidebarHovered(true)}
        onMouseLeave={() => setSidebarHovered(false)}
      >
        <div className="sidebar-header">
          <div className="logo-section">
            <img
              src={logopng}
              alt="شعار نبراس"
              className={`logo-full ${sidebarCollapsed ? "hidden" : ""}`}
            />
            {sidebarExpanded && (
              <span className="logo-text">نبراس للآباء</span>
            )}
            <img
              src={logopng}
              alt="أيقونة نبراس"
              className={`logo-icon ${!sidebarCollapsed ? "hidden" : ""}`}
            />
          </div>
        </div>

        <nav className="nav-links">
          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">الرئيسية</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("dashboard");
              }}
              className={activeTab === "dashboard" ? "active" : ""}
            >
              <FiHome className="nav-icon" />
              <span className="nav-label">الصفحة الرئيسية</span>
              {activeTab === "dashboard" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">المتابعة</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("attendance");
              }}
              className={activeTab === "attendance" ? "active" : ""}
            >
              <FiCheckCircle className="nav-icon" />
              <span className="nav-label">الحضور والانضباط</span>
              {activeTab === "attendance" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("grades");
              }}
              className={activeTab === "grades" ? "active" : ""}
            >
              <FiBarChart2 className="nav-icon" />
              <span className="nav-label">الدرجات والتقارير</span>
              {activeTab === "grades" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("assignments");
              }}
              className={activeTab === "assignments" ? "active" : ""}
            >
              <FiClipboard className="nav-icon" />
              <span className="nav-label">المهام والواجبات</span>
              {activeTab === "assignments" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">الجدول</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("schedule");
              }}
              className={activeTab === "schedule" ? "active" : ""}
            >
              <FiCalendar className="nav-icon" />
              <span className="nav-label">جدول الحصص</span>
              {activeTab === "schedule" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">التواصل</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("notifications");
              }}
              className={activeTab === "notifications" ? "active" : ""}
            >
              <FiBell className="nav-icon" />
              <span className="nav-label">التنبيهات والإشعارات</span>
              {activeTab === "notifications" && <div className="active-indicator"></div>}
              <span className="badge">{notifications.length}</span>
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("payments");
              }}
              className={activeTab === "payments" ? "active" : ""}
            >
              <FiCreditCard className="nav-icon" />
              <span className="nav-label">الرسوم والمدفوعات</span>
              {activeTab === "payments" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("communication");
              }}
              className={activeTab === "communication" ? "active" : ""}
            >
              <FiMessageSquare className="nav-icon" />
              <span className="nav-label">التواصل مع المدرسة</span>
              {activeTab === "communication" && <div className="active-indicator"></div>}
            </a>
          </div>
        </nav>

        <div className="logout-section">
          <button 
            className="logout-button"
            onClick={() => {
              console.log("تم تسجيل الخروج");
            }}
          >
            <FiLogOut className="logout-icon" />
            <span className="logout-label">تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      <div className="main-content">
        {activeTab === "dashboard" && (
          <header className="header">
            <div className="profile-wrapper" ref={profileRef}>
              <div 
                className="user-profile action-icon"
                onClick={toggleProfile}
              >
                <div className="avatar-wrapper">
                  <img 
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="صورة المستخدم"
                    className="user-avatar"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="avatar-fallback">و</div>
                </div>
              </div>
              
              {showProfileDropdown && (
                <div className="profile-dropdown show">
                  <div className="profile-info">
                    <div className="avatar-wrapper large">
                      <img 
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="صورة المستخدم"
                        className="user-avatar"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="avatar-fallback">و</div>
                    </div>
                    <div className="user-details">
                      <h4>ولي أمر</h4>
                      <small>parent@example.com</small>
                      <div className="user-status">
                        <span className="status-dot online"></span>
                        <span className="status-text">متصل</span>
                      </div>
                    </div>
                  </div>
                  <div className="dropdown-menu">
                    <a href="#" className="menu-item">
                      <FiUsers size={16} />
                      <span>ملفي الشخصي</span>
                    </a>
                    <a href="#" className="menu-item">
                      <FiSettings size={16} />
                      <span>الإعدادات</span>
                    </a>
                    <div className="divider"></div>
                    <button className="menu-item logout" onClick={() => console.log("تم تسجيل الخروج")}>
                      <FiLogOut size={16} />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                </div>
              )}
              <h2>مرحباً، ولي الأمر</h2>
            </div>
            
            <div className="header-actions">
              <div className="system-menu-wrapper" ref={systemMenuRef}>
                <button 
                  className="system-menu-toggle action-icon"
                  onClick={toggleSystemMenu}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z" fill="currentColor"/>
                    <path d="M17.5 12.5C18.8807 12.5 20 11.3807 20 10C20 8.61929 18.8807 7.5 17.5 7.5C16.1193 7.5 15 8.61929 15 10C15 11.3807 16.1193 12.5 17.5 12.5Z" fill="currentColor"/>
                    <path d="M2.5 12.5C3.88071 12.5 5 11.3807 5 10C5 8.61929 3.88071 7.5 2.5 7.5C1.11929 7.5 0 8.61929 0 10C0 11.3807 1.11929 12.5 2.5 12.5Z" fill="currentColor"/>
                  </svg>
                </button>
                
                {showSystemMenu && (
                  <div className="system-menu-dropdown show">
                    <div className="dropdown-header">
                      <h4>إعدادات النظام</h4>
                    </div>
                    <div className="menu-items">
                      <button 
                        className="menu-item"
                        onClick={toggleDarkMode}
                      >
                        <div className="menu-icon">
                          {darkMode ? <FiSun /> : <FiMoon />}
                        </div>
                        <div className="menu-content">
                          <span>الوضع الليلي</span>
                          <small>تغيير مظهر النظام</small>
                        </div>
                        <div className="menu-switch">
                          <div className={`switch ${darkMode ? 'on' : ''}`}>
                            <div className="switch-handle"></div>
                          </div>
                        </div>
                      </button>
                      
                      <button 
                        className={`menu-item ${offlineMode ? 'disabled' : ''}`}
                        onClick={() => !offlineMode && setDataSaverMode(!dataSaverMode)}
                        disabled={offlineMode}
                      >
                        <div className="menu-icon">
                          <FiDownload />
                        </div>
                        <div className="menu-content">
                          <span>وضع توفير البيانات</span>
                          <small>تقليل استخدام البيانات</small>
                        </div>
                        <div className="menu-switch">
                          <div className={`switch ${dataSaverMode ? 'on' : ''}`}>
                            <div className="switch-handle"></div>
                          </div>
                        </div>
                      </button>
                      
                      <div className="divider"></div>
                      
                      <button 
                        className="menu-item"
                        onClick={() => {
                          setOfflineMode(!offlineMode);
                          if (!offlineMode) {
                            setDataSaverMode(false);
                          }
                        }}
                      >
                        <div className="menu-icon">
                          <FiWifiOff />
                        </div>
                        <div className="menu-content">
                          <span>الوضع بدون إنترنت</span>
                          <small>استخدام البيانات المحفوظة</small>
                        </div>
                        <div className="menu-switch">
                          <div className={`switch ${offlineMode ? 'on' : ''}`}>
                            <div className="switch-handle"></div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button className="dark-mode-toggle" onClick={toggleDarkMode}>
                {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
              </button>

              <div className="notifications-wrapper" ref={notificationsRef}>
                <div 
                  className="notification-icon action-icon"
                  onClick={toggleNotifications}
                >
                  <FiBell size={20} />
                  {notifications.length > 0 && (
                    <span className="notification-badge">{notifications.length}</span>
                  )}
                </div>
                
                {showNotifications && (
                  <div className="notification-dropdown show">
                    <div className="dropdown-header">
                      <h4>الإشعارات</h4>
                      <button 
                        className="mark-all-read"
                        onClick={() => {}}
                      >
                        تعيين الكل كمقروء
                      </button>
                    </div>
                    <div className="notifications-list">
                      {notifications.map(notification => (
                        <div key={notification.id} className="notification-item">
                          <div className="notification-icon">
                            <div className="icon-bg">
                              <FiBell size={16} />
                            </div>
                          </div>
                          <div className="notification-content">
                            <p>{notification.text}</p>
                            <small>{notification.time}</small>
                          </div>
                          <button className="notification-close">
                            <FiX size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="dropdown-footer">
                      <a href="#">عرض جميع الإشعارات</a>
                    </div>
                  </div>
                )}
              </div>

              <div className="messages-wrapper" ref={messagesRef}>
                <div 
                  className="messages-icon action-icon"
                  onClick={toggleMessages}
                >
                  <FiMessageSquare size={20} />
                  {directMessages.filter(m => m.unread).length > 0 && (
                    <span className="messages-badge">
                      {directMessages.filter(m => m.unread).length}
                    </span>
                  )}
                </div>
                
                {showMessagesDropdown && (
                  <div className="messages-dropdown show">
                    <div className="dropdown-header">
                      <h4>الرسائل</h4>
                      <button className="new-message">
                        <FiMail size={16} /> جديد
                      </button>
                    </div>
                    <div className="messages-list">
                      {directMessages.map(message => (
                        <div key={message.id} className={`message-item ${message.unread ? "unread" : ""}`}>
                          <div className="message-avatar">
                            {message.sender.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="message-content">
                            <div className="message-sender">{message.sender}</div>
                            <div className="message-preview">{message.message}</div>
                            <div className="message-meta">
                              <span className="message-time">{message.time}</span>
                              {message.unread && <span className="unread-dot"></span>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="dropdown-footer">
                      <a href="#">عرض جميع الرسائل</a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>
        )}

        <div className="scroll-container">
          <div className={`content-container ${activeTab !== "dashboard" ? "full-height" : ""}`}>
            {activeTab === "dashboard" && <TheMain/>}
            {activeTab === "attendance" && <Attendance/>} 
            {activeTab === "grades" && <Grades/>}
            {activeTab === "assignments" && <Assignments/>}
            {activeTab === "schedule" && <Schedule/>}
            {activeTab === "notifications" && <Notifications/>}
            {activeTab === "payments" && <Payments/>}
            {activeTab === "communication" && <Communication/>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuardianDashboard;