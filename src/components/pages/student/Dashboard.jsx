import React, { useState, useEffect, useRef } from "react";
import "./Dashboard.scss";
import logo from "../../../assets/images/nibras.png";
import logopng from "../../../assets/images/nib.png";
import { 
  FiBell, FiSun, FiMoon, FiMessageSquare, FiMail, FiHome, 
  FiFileText, FiUsers, FiBarChart2, FiSettings, FiX, FiLogOut,
  FiBook, FiBookOpen, FiCalendar, FiUsers as FiCommunity, FiInbox, 
  FiCheckCircle, FiClipboard, FiBookmark, FiDownload, FiShoppingCart,
  FiWifiOff
} from "react-icons/fi";
import { BiCreditCard } from "react-icons/bi";
import { GrAnnounce } from "react-icons/gr";
import { ImProfile } from "react-icons/im";
import TheMain from "./links/theMain/TheMain";
import Courses from "./links/courses/Courses";
import Exams from "./links/exams/Exams";
import Assignments from "./links/assignments/Assignments";
import Results from "./links/results/Results";
import Library from "./links/library/Library";
import Messages from "./links/messages/Messages";
import Community from "./links/community/Community";
import Announcements from "./links/announcements/Announcements";
import Attendance from "./links/attendance/Attendance";
import Achievements from "./links/achievements/Achievements";
import Profile from "./links/profile/Profile";
import Settings from "./links/settings/Settings";
import Payment from "./links/payment/Payment";

const Dashboard = () => {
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
    { id: 1, sender: "الأستاذ أحمد علي", message: "بخصوص امتحان الغد...", time: "منذ ساعتين", unread: true },
    { id: 2, sender: "الأستاذة سارة عثمان", message: "نتائج واجبك", time: "منذ يوم", unread: false },
    { id: 3, sender: "المشرف", message: "إشعار صيانة النظام", time: "منذ 3 أيام", unread: false }
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, text: "لديك امتحان جديد لمراجعته", time: "منذ 10 دقائق" },
    { id: 2, text: "5 طلاب أكملوا الامتحان", time: "منذ ساعة" },
    { id: 3, text: "تحديث النظام مقرر الليلة", time: "منذ 3 ساعات" }
  ]);

  const [exams, setExams] = useState([
    {
      id: 1,
      name: "امتحان الرياضيات النهائي",
      type: "اختيار متعدد",
      duration: "45 دقيقة",
      status: "قريب",
      author: "الأستاذ أحمد علي",
      startTime: new Date(Date.now() + 1000 * 60 * 3),
      questions: 25,
      participants: 120
    },
    {
      id: 2,
      name: "امتحان منتصف الفصل للفيزياء",
      type: "مقالي",
      duration: "60 دقيقة",
      status: "جاري التنفيذ",
      author: "الأستاذة سارة عثمان",
      startTime: new Date(Date.now() - 1000 * 60 * 5),
      questions: 15,
      participants: 85
    },
    {
      id: 3,
      name: "اختبار الكيمياء",
      type: "مختلط",
      duration: "30 دقيقة",
      status: "مكتمل",
      author: "الدكتور محمد خالد",
      startTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
      questions: 10,
      participants: 65
    }
  ]);

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const [courses, setCourses] = useState([
    { id: 1, name: "الرياضيات", instructor: "أ. أحمد علي", progress: 75 },
    { id: 2, name: "الفيزياء", instructor: "أ. سارة عثمان", progress: 60 },
    { id: 3, name: "الكيمياء", instructor: "د. محمد خالد", progress: 45 }
  ]);

  const [libraryItems, setLibraryItems] = useState([
    { id: 1, title: "الرياضيات المتقدمة", type: "كتاب", author: "د. علي حسن" },
    { id: 2, title: "أسس الفيزياء", type: "ملخص", author: "أ. سامي محمد" },
    { id: 3, title: "تجارب كيميائية", type: "فيديو", author: "د. نادية أحمد" }
  ]);

  const [attendance, setAttendance] = useState([
    { date: "2023-10-01", status: "حاضر" },
    { date: "2023-10-02", status: "حاضر" },
    { date: "2023-10-03", status: "غائب" }
  ]);

  const [communityPosts, setCommunityPosts] = useState([
    { id: 1, author: "محمد", content: "هل يمكن مساعدتي في حل هذه المسألة؟", time: "منذ ساعة" },
    { id: 2, author: "نور", content: "شاركنا رأيك في الامتحان الأخير", time: "منذ 3 ساعات" }
  ]);

  const [assignments, setAssignments] = useState([
    { id: 1, course: "الرياضيات", title: "واجب الجبر", dueDate: "2023-10-10", status: "مكتمل" },
    { id: 2, course: "الفيزياء", title: "تجربة الحركة", dueDate: "2023-10-15", status: "قيد التنفيذ" }
  ]);

  const [achievements, setAchievements] = useState([
    { id: 1, title: "إكمال 5 واجبات", date: "2023-09-20", badge: "bronze" },
    { id: 2, title: "الحصول على 90% في الرياضيات", date: "2023-09-25", badge: "silver" }
  ]);

  const [bookmarks, setBookmarks] = useState([
    { id: 1, title: "ملخص الرياضيات", type: "ملف PDF", course: "الرياضيات", date: "2023-10-01" },
    { id: 2, title: "فيديو شرح الفيزياء", type: "فيديو", course: "الفيزياء", date: "2023-09-28" },
    { id: 3, title: "أسئلة الامتحانات السابقة", type: "وثيقة", course: "الكيمياء", date: "2023-10-05" }
  ]);

  const [downloads, setDownloads] = useState([
    { id: 1, title: "كتاب الكيمياء", size: "25MB", status: "مكتمل", date: "2023-10-05" },
    { id: 2, title: "امتحانات سابقة", size: "12MB", status: "قيد التنزيل", progress: 65 },
    { id: 3, title: "محاضرات الفيديو", size: "350MB", status: "مكتمل", date: "2023-09-30" }
  ]);

  const [purchases, setPurchases] = useState([
    { id: 1, item: "دورة الرياضيات المتقدمة", price: "150 جنيه", date: "2023-09-15", status: "مكتمل" },
    { id: 2, item: "حزمة الكتب العلمية", price: "200 جنيه", date: "2023-10-02", status: "قيد التوصيل" },
    { id: 3, item: "اشتراك سنوي", price: "500 جنيه", date: "2023-08-20", status: "مكتمل" }
  ]);

  return (
    <div className={`dashboard ${darkMode ? "dark-mode" : ""} rtl ${activeTab === "dashboard" ? "dashboard-active" : ""}`}>
      <aside 
        className={`sidebar ${sidebarCollapsed ? "collapsed" : ""} ${sidebarHovered ? "hovered" : ""}`}
        onMouseEnter={() => setSidebarHovered(true)}
        onMouseLeave={() => setSidebarHovered(false)}
      >
        <div className="sidebar-header">
          <div className="sidebar-header">
            <div className="logo-section">
              <img
                src={logopng}
                alt="شعار نبراس"
                className={`logo-full ${sidebarCollapsed ? "hidden" : ""}`}
              />
              {sidebarExpanded && (
                <span className="logo-text">نبراس</span>
              )}
              <img
                src={logopng}
                alt="أيقونة نبراس"
                className={`logo-icon ${!sidebarCollapsed ? "hidden" : ""}`}
              />
            </div>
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
              <span className="nav-label">الرئيسية</span>
              {activeTab === "dashboard" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">أكاديمي</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("courses");
              }}
              className={activeTab === "courses" ? "active" : ""}
            >
              <FiBook className="nav-icon" />
              <span className="nav-label">المقررات</span>
              {activeTab === "courses" && <div className="active-indicator"></div>}
              <span className="badge">3</span>
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("exams");
              }}
              className={activeTab === "exams" ? "active" : ""}
            >
              <FiFileText className="nav-icon" />
              <span className="nav-label">الامتحانات</span>
              {activeTab === "exams" && <div className="active-indicator"></div>}
              <span className="badge badge-warning">جديد</span>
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
              <span className="nav-label">الواجبات</span>
              {activeTab === "assignments" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("results");
              }}
              className={activeTab === "results" ? "active" : ""}
            >
              <FiBarChart2 className="nav-icon" />
              <span className="nav-label">النتائج</span>
              {activeTab === "results" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("library");
              }}
              className={activeTab === "library" ? "active" : ""}
            >
              <FiBookOpen className="nav-icon" />
              <span className="nav-label">المكتبة</span>
              {activeTab === "library" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">التواصل</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("messages");
              }}
              className={activeTab === "messages" ? "active" : ""}
            >
              <FiInbox className="nav-icon" />
              <span className="nav-label">الرسائل</span>
              {activeTab === "messages" && <div className="active-indicator"></div>}
              <span className="badge">2</span>
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("community");
              }}
              className={activeTab === "community" ? "active" : ""}
            >
              <FiCommunity className="nav-icon" />
              <span className="nav-label">المجتمع</span>
              {activeTab === "community" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("announcements");
              }}
              className={activeTab === "announcements" ? "active" : ""}
            >
              <GrAnnounce className="nav-icon" />
              <span className="nav-label">الإعلانات</span>
              {activeTab === "announcements" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">الطالب</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("attendance");
              }}
              className={activeTab === "attendance" ? "active" : ""}
            >
              <FiCalendar className="nav-icon" />
              <span className="nav-label">الحضور</span>
              {activeTab === "attendance" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("achievements");
              }}
              className={activeTab === "achievements" ? "active" : ""}
            >
              <FiCheckCircle className="nav-icon" />
              <span className="nav-label">الإنجازات</span>
              {activeTab === "achievements" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("profile");
              }}
              className={activeTab === "profile" ? "active" : ""}
            >
              <ImProfile className="nav-icon" />
              <span className="nav-label">الملف الشخصي</span>
              {activeTab === "profile" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">أدوات</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("bookmarks");
              }}
              className={activeTab === "bookmarks" ? "active" : ""}
            >
              <FiBookmark className="nav-icon" />
              <span className="nav-label">العلامات المرجعية</span>
              {activeTab === "bookmarks" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("downloads");
              }}
              className={activeTab === "downloads" ? "active" : ""}
            >
              <FiDownload className="nav-icon" />
              <span className="nav-label">التنزيلات</span>
              {activeTab === "downloads" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("purchases");
              }}
              className={activeTab === "purchases" ? "active" : ""}
            >
              <FiShoppingCart className="nav-icon" />
              <span className="nav-label">المشتريات</span>
              {activeTab === "purchases" && <div className="active-indicator"></div>}
            </a>

            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("payment");
              }}
              className={activeTab === "payment" ? "active" : ""}
            >
              <BiCreditCard className="nav-icon" />
              <span className="nav-label">سداد</span>
              {activeTab === "payment" && <div className="active-indicator"></div>}
            </a>
          </div>

          <div className="sidebar-section">
            {sidebarExpanded && <div className="section-header">الإدارة</div>}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("students");
              }}
              className={activeTab === "students" ? "active" : ""}
            >
              <FiUsers className="nav-icon" />
              <span className="nav-label">الطلاب</span>
              {activeTab === "students" && <div className="active-indicator"></div>}
            </a>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("settings");
              }}
              className={activeTab === "settings" ? "active" : ""}
            >
              <FiSettings className="nav-icon" />
              <span className="nav-label">الإعدادات</span>
              {activeTab === "settings" && <div className="active-indicator"></div>}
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
                  <div className="avatar-fallback">ط</div>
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
                      <div className="avatar-fallback">ط</div>
                    </div>
                    <div className="user-details">
                      <h4>طالب</h4>
                      <small>طالب@example.com</small>
                      <div className="user-status">
                        <span className="status-dot online"></span>
                        <span className="status-text">متصل</span>
                      </div>
                    </div>
                  </div>
                  <div className="dropdown-menu">
                    <a href="#" className="menu-item">
                      <ImProfile size={16} />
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
              <h2>مرحباً، طالب</h2>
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
            {activeTab === "dashboard" && <TheMain exams={exams} now={now} />}
            {activeTab === "exams" && <Exams/>}
            {activeTab === "students" && <div className="tab-content">محتويات النتائج قريباً</div>}
            {activeTab === "results" && <Results/>}
            {activeTab === "announcements" && <Announcements/>}
            {activeTab === "profile" && <Profile/>}
            {activeTab === "settings" && <Settings/>}           
            {activeTab === "courses" &&<Courses/> }
            {activeTab === "library" &&<Library/>}
            {activeTab === "attendance" && <Attendance/>}
            {activeTab === "community" &&<Community/>}
            {activeTab === "messages" && <Messages/>}
            {activeTab === "assignments" &&<Assignments/>}
            {activeTab === "achievements" &&<Achievements/> }
            {activeTab === "bookmarks" &&<div className="tab-content">محتويات الإعدادات قريباً</div>}
            {activeTab === "downloads" &&<div className="tab-content">محتويات الإعدادات قريباً</div>}
            {activeTab === "purchases" &&<div className="tab-content">محتويات الإعدادات قريباً</div>}
            {activeTab === "payment" && <Payment/>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;