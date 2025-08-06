import React, { useState } from 'react';
import './LoginModal.scss';
import logo from '../../../assets/images/nibras.png';


const LoginModal = ({ onClose }) => {
  const [studentId, setStudentId] = useState(''); // تغيير من email إلى studentId
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [dataSaverMode, setDataSaverMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      if (studentId && password) { // تغيير التحقق من email إلى studentId
        onClose();
      } else {
        setError('الرجاء إدخال الرقم التعريفي وكلمة المرور'); // تحديث رسالة الخطأ
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleGuestLogin = () => {
    alert('تم الدخول كزائر بنجاح!');
    onClose();
  };

  return (
    <div className="login-modal-overlay">
      <div className="login-modal-container">
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        
        <div className="login-content">
          <div className="login-header">
            <div className="logo">
              <span className="logo-icon">ن</span>
              <span className="logo-text">نبراس</span>
            </div>
            <h2>تسجيل الدخول</h2>
            <p>مرحباً بعودتك! الرجاء إدخال بياناتك للدخول إلى حسابك</p>
          </div>
          
          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label htmlFor="studentId">الرقم التعريفي</label> {/* تغيير من email إلى studentId */}
              <div className="input-with-icon">
                <i className="fas fa-id-card"></i> {/* تغيير الأيقونة */}
                <input
                  type="text"
                  id="studentId"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="أدخل الرقم التعريفي"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">كلمة المرور</label>
              <div className="input-with-icon">
                <i className="fas fa-lock"></i>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="أدخل كلمة المرور"
                  required
                />
              </div>
              <div className="forgot-password">
                <a href="#forgot">نسيت كلمة المرور؟</a>
              </div>
            </div>
            
            <div className="remember-me">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="remember">تذكرني</label>
            </div>

            <div className="data-saver-mode">
              <input
                type="checkbox"
                id="dataSaver"
                checked={dataSaverMode}
                onChange={(e) => setDataSaverMode(e.target.checked)}
              />
              <label htmlFor="dataSaver">وضع توفير البيانات</label>
              <span className="tooltip">i
                <span className="tooltiptext">يقلل هذا الوضع من استخدام البيانات عن طريق تحسين الصور والفيديوهات</span>
              </span>
            </div>
            
            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> جاري تسجيل الدخول...
                </>
              ) : (
                'تسجيل الدخول'
              )}
            </button>
            
            <div className="divider">
              <span>أو</span>
            </div>
            
            <div className="social-login">
              <button 
                type="button" 
                className="social-btn guest"
                onClick={handleGuestLogin}
              >
                <i className="fas fa-user"></i> الدخول كزائر
              </button>
              <button type="button" className="social-btn facebook">
                <i className="fab fa-facebook-f"></i> تسجيل الدخول عبر فيسبوك
              </button>
            </div>
            
            <div className="register-link">
              ليس لديك حساب؟ <a href="#register">إنشاء حساب جديد</a>
            </div>
          </form>
        </div>
        
        <div className="login-image">
          <img src={logo} alt="شعار نبراس" className="logo-image" />
          <div className="image-overlay">
            <h3>منصة نبراس التعليمية</h3>
            <p>انضم إلى آلاف الطلاب والمعلمين الذين يستفيدون من منصتنا التعليمية المتكاملة</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;