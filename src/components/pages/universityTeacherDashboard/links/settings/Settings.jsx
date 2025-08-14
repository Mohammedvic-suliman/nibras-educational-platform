import React, { useState } from 'react';
import { 
  FiUser, FiMail, FiPhone, FiLock, FiBell, 
  FiEye, FiEyeOff, FiSave, FiUpload, FiCalendar 
} from 'react-icons/fi';
import './Settings.scss';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: 'د. أحمد محمد',
    email: 'a.mohamed@university.edu',
    phone: '+966501234567',
    department: 'هندسة الحاسوب',
    joinDate: '2020-09-15',
    bio: 'أستاذ مساعد في قسم هندسة الحاسوب، متخصص في الذكاء الاصطناعي وتعلم الآلة'
  });
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    assignmentAlerts: true,
    announcementAlerts: true,
    gradeAlerts: false
  });
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('https://randomuser.me/api/portraits/men/32.jpg');

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotifications(prev => ({ ...prev, [name]: checked }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Profile updated:', profileData);
    console.log('Notifications updated:', notifications);
    if (newPassword && newPassword === confirmPassword) {
      console.log('Password changed');
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h2>الإعدادات الشخصية</h2>
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <FiUser /> الملف الشخصي
          </button>
          <button
            className={`tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <FiBell /> الإشعارات
          </button>
          <button
            className={`tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <FiLock /> الأمان
          </button>
        </div>
      </div>

      <div className="settings-content">
        {activeTab === 'profile' && (
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="avatar-section">
              <div className="avatar-preview">
                <img src={avatarPreview} alt="صورة الأستاذ" />
                <label className="upload-btn">
                  <FiUpload /> تغيير الصورة
                  <input type="file" accept="image/*" onChange={handleAvatarChange} hidden />
                </label>
              </div>
            </div>
            
            <div className="form-group">
              <label>
                <FiUser /> الاسم الكامل
              </label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FiMail /> البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                />
              </div>
              <div className="form-group">
                <label>
                  <FiPhone /> رقم الجوال
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleProfileChange}
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FiUser /> القسم
                </label>
                <select
                  name="department"
                  value={profileData.department}
                  onChange={handleProfileChange}
                >
                  <option value="هندسة الحاسوب">هندسة الحاسوب</option>
                  <option value="هندسة الكهرباء">هندسة الكهرباء</option>
                  <option value="هندسة الميكانيك">هندسة الميكانيك</option>
                  <option value="هندسة الصناعية">هندسة الصناعية</option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  <FiCalendar /> تاريخ الانضمام
                </label>
                <input
                  type="date"
                  name="joinDate"
                  value={profileData.joinDate}
                  onChange={handleProfileChange}
                  disabled
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>السيرة الذاتية</label>
              <textarea
                name="bio"
                value={profileData.bio}
                onChange={handleProfileChange}
                rows="4"
              />
            </div>
            
            <button type="submit" className="save-btn">
              <FiSave /> حفظ التغييرات
            </button>
          </form>
        )}

        {activeTab === 'notifications' && (
          <form className="notifications-form" onSubmit={handleSubmit}>
            <div className="notification-section">
              <h3>إعدادات الإشعارات</h3>
              
              <div className="notification-item">
                <div className="notification-info">
                  <h4>الإشعارات عبر البريد الإلكتروني</h4>
                  <p>تلقي إشعارات مهمة على بريدك الإلكتروني</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    name="emailNotifications"
                    checked={notifications.emailNotifications}
                    onChange={handleNotificationChange}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="notification-item">
                <div className="notification-info">
                  <h4>الإشعارات الفورية</h4>
                  <p>تلقي إشعارات فورية على جهازك</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    name="pushNotifications"
                    checked={notifications.pushNotifications}
                    onChange={handleNotificationChange}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="notification-item">
                <div className="notification-info">
                  <h4>إشعارات الواجبات</h4>
                  <p>إشعارات عند إنشاء واجبات جديدة</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    name="assignmentAlerts"
                    checked={notifications.assignmentAlerts}
                    onChange={handleNotificationChange}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="notification-item">
                <div className="notification-info">
                  <h4>إشعارات الإعلانات</h4>
                  <p>إشعارات عند نشر إعلانات جديدة</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    name="announcementAlerts"
                    checked={notifications.announcementAlerts}
                    onChange={handleNotificationChange}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="notification-item">
                <div className="notification-info">
                  <h4>إشعارات الدرجات</h4>
                  <p>إشعارات عند تسجيل درجات الطلاب</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    name="gradeAlerts"
                    checked={notifications.gradeAlerts}
                    onChange={handleNotificationChange}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
            
            <button type="submit" className="save-btn">
              <FiSave /> حفظ التغييرات
            </button>
          </form>
        )}

        {activeTab === 'security' && (
          <form className="security-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>
                <FiLock /> كلمة المرور الحالية
              </label>
              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>
            
            <div className="form-group">
              <label>
                <FiLock /> كلمة المرور الجديدة
              </label>
              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>
                <FiLock /> تأكيد كلمة المرور الجديدة
              </label>
              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
            
            <div className="password-strength">
              <div className={`strength-bar ${newPassword.length > 0 ? 'active' : ''} ${
                newPassword.length < 6 ? 'weak' : 
                newPassword.length < 10 ? 'medium' : 'strong'
              }`}></div>
              <span>
                {newPassword.length === 0 ? 'قوة كلمة المرور' : 
                 newPassword.length < 6 ? 'ضعيفة' : 
                 newPassword.length < 10 ? 'متوسطة' : 'قوية'}
              </span>
            </div>
            
            <button 
              type="submit" 
              className="save-btn"
              disabled={!currentPassword || !newPassword || newPassword !== confirmPassword}
            >
              <FiSave /> تغيير كلمة المرور
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Settings;