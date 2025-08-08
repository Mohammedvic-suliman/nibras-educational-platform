import React, { useState } from 'react';
import './Settings.scss';
import { FiUser, FiLock, FiBell, FiMoon, FiSun, FiGlobe, FiBookmark, FiHelpCircle,FiMail } from 'react-icons/fi';
import { FaSchool, FaLanguage } from 'react-icons/fa';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { BsPalette } from 'react-icons/bs';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('ar');
  const [notifications, setNotifications] = useState({
    general: true,
    assignments: true,
    exams: true,
    messages: false
  });

  const handleNotificationChange = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <div className={`settings-container ${darkMode ? 'dark-mode' : ''}`}>
      <div className="settings-header">
        <h2>الإعدادات</h2>
        <p>خصّص تجربتك التعليمية حسب احتياجاتك</p>
      </div>

      <div className="settings-content">
        <div className="settings-grid">
          {/* البطاقة الأولى - الحساب */}
          <div className="settings-card">
            <div className="card-header">
              <FiUser className="header-icon" />
              <h3>إعدادات الحساب</h3>
            </div>
            <div className="card-content">
              <div className="setting-item">
                <div className="setting-info">
                  <FiUser className="setting-icon" />
                  <div>
                    <h4>المعلومات الشخصية</h4>
                    <p>تعديل الاسم، الصورة، والمعلومات الأساسية</p>
                  </div>
                </div>
                <button className="edit-btn">تعديل</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <FaSchool className="setting-icon" />
                  <div>
                    <h4>المعلومات الأكاديمية</h4>
                    <p>الصف، الفصل، والمدرسة</p>
                  </div>
                </div>
                <button className="edit-btn">تعديل</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <FiLock className="setting-icon" />
                  <div>
                    <h4>كلمة المرور</h4>
                    <p>تغيير كلمة المرور الخاصة بك</p>
                  </div>
                </div>
                <button className="edit-btn">تغيير</button>
              </div>
            </div>
          </div>

          {/* البطاقة الثانية - الإشعارات */}
          <div className="settings-card">
            <div className="card-header">
              <IoMdNotificationsOutline className="header-icon" />
              <h3>الإشعارات</h3>
            </div>
            <div className="card-content">
              <div className="setting-item toggle-item">
                <div className="setting-info">
                  <FiBell className="setting-icon" />
                  <div>
                    <h4>الإشعارات العامة</h4>
                    <p>استقبال الإشعارات المهمة من النظام</p>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.general}
                    onChange={() => handleNotificationChange('general')}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="setting-item toggle-item">
                <div className="setting-info">
                  <FiBookmark className="setting-icon" />
                  <div>
                    <h4>إشعارات الواجبات</h4>
                    <p>تنبيهات بمواعيد تسليم الواجبات</p>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.assignments}
                    onChange={() => handleNotificationChange('assignments')}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="setting-item toggle-item">
                <div className="setting-info">
                  <FiHelpCircle className="setting-icon" />
                  <div>
                    <h4>إشعارات الاختبارات</h4>
                    <p>تنبيهات بمواعيد الاختبارات القادمة</p>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.exams}
                    onChange={() => handleNotificationChange('exams')}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="setting-item toggle-item">
                <div className="setting-info">
                  <FiMail className="setting-icon" />
                  <div>
                    <h4>إشعارات الرسائل</h4>
                    <p>تنبيهات عند استلام رسائل جديدة</p>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.messages}
                    onChange={() => handleNotificationChange('messages')}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* البطاقة الثالثة - المظهر */}
          <div className="settings-card">
            <div className="card-header">
              <BsPalette className="header-icon" />
              <h3>المظهر واللغة</h3>
            </div>
            <div className="card-content">
              <div className="setting-item toggle-item">
                <div className="setting-info">
                  {darkMode ? (
                    <FiMoon className="setting-icon" />
                  ) : (
                    <FiSun className="setting-icon" />
                  )}
                  <div>
                    <h4>الوضع الليلي</h4>
                    <p>تفعيل الوضع المظلم لتجربة قراءة أفضل</p>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <FaLanguage className="setting-icon" />
                  <div>
                    <h4>لغة النظام</h4>
                    <p>اختر اللغة المفضلة لك</p>
                  </div>
                </div>
                <select 
                  className="language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>

          {/* البطاقة الرابعة - المساعدة */}
          <div className="settings-card">
            <div className="card-header">
              <FiHelpCircle className="header-icon" />
              <h3>المساعدة والدعم</h3>
            </div>
            <div className="card-content">
              <div className="setting-item">
                <div className="setting-info">
                  <FiHelpCircle className="setting-icon" />
                  <div>
                    <h4>الأسئلة الشائعة</h4>
                    <p>إجابات على الأسئلة المتكررة</p>
                  </div>
                </div>
                <button className="action-btn">عرض</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <FiGlobe className="setting-icon" />
                  <div>
                    <h4>الدعم الفني</h4>
                    <p>تواصل مع فريق الدعم لحل مشكلتك</p>
                  </div>
                </div>
                <button className="action-btn">اتصال</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <FiBookmark className="setting-icon" />
                  <div>
                    <h4>شروط الخدمة</h4>
                    <p>تعرف على شروط استخدام المنصة</p>
                  </div>
                </div>
                <button className="action-btn">عرض</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;