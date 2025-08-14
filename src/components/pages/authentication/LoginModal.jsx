import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc } from "firebase/firestore";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { db, auth } from '../../../firebaseConfig';
import './LoginModal.scss';
import logo from '../../../assets/images/nibras.png';

const LoginModal = ({ onClose }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [dataSaverMode, setDataSaverMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [userType, setUserType] = useState('student');
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      let email = '';
      switch(userType) {
        case 'student':
        case 'parent':
          email = `national_${identifier}@nibras.edu`;
          break;
        case 'university':
          email = `uni_${identifier}@nibras.edu`;
          break;
        case 'teacher':
          email = `teacher_${identifier}@nibras.edu`;
          break;
        default:
          email = `${identifier}@nibras.edu`;
      }

      await handleLogin(email, password);
      
      // الحصول على معلومات المستخدم الإضافية
      const user = auth.currentUser;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      
      if (!userDoc.exists()) {
        throw new Error('المستخدم غير موجود في قاعدة البيانات');
      }

      const userData = userDoc.data();

      // توجيه المستخدم بناءً على نوعه
      switch(userData.userType) {
        case 'student_high':
          navigate('/student/dashboard');
          break;
        case 'student_uni':
          navigate('/university-student/dashboard');
          break;
        case 'teacher':
          const teacherDoc = await getDoc(doc(db, "teachers", userData.employeeId));
          if (teacherDoc.exists()) {
            const teacherData = teacherDoc.data();
            if (teacherData.role.includes('school')) {
              navigate('/secondary-teacher/dashboard');
            } else {
              navigate('/university-teacher/dashboard');
            }
          }
          break;
        case 'parent':
          navigate('/guardian/dashboard');
          break;
        default:
          throw new Error('نوع المستخدم غير معروف');
      }

      onClose();
    } catch (error) {
      console.error('خطأ في تسجيل الدخول:', error);
      setError('المعلومات المدخلة غير صحيحة أو المستخدم غير موجود');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!resetEmail) {
      setError('الرجاء إدخال البريد الإلكتروني المسجل');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setResetSuccess(true);
      setError('');
    } catch (error) {
      console.error('خطأ في إرسال بريد الاستعادة:', error);
      setError('حدث خطأ أثناء محاولة إرسال بريد استعادة كلمة المرور');
    }
  };

  const handleGuestLogin = () => {
    navigate('/guest/dashboard');
    onClose();
  };

  const handleUserTypeChange = (type) => {
    setUserType(type);
    setIdentifier('');
    setPassword('');
    setError('');
  };

  return (
    <div className="login-modal-overlay">
      <div className="login-modal-container">
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        
        <div className="login-content">
          {showResetPassword ? (
            <div className="password-reset-form">
              <h2>استعادة كلمة المرور</h2>
              <p>الرجاء إدخال البريد الإلكتروني المسجل لاستعادة كلمة المرور</p>
              
              {resetSuccess ? (
                <div className="success-message">
                  <i className="fas fa-check-circle"></i>
                  <p>تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني</p>
                  <button 
                    className="back-to-login"
                    onClick={() => {
                      setShowResetPassword(false);
                      setResetSuccess(false);
                    }}
                  >
                    العودة لتسجيل الدخول
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="resetEmail">البريد الإلكتروني</label>
                    <input
                      type="email"
                      id="resetEmail"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="أدخل البريد الإلكتروني المسجل"
                      required
                    />
                  </div>
                  
                  {error && <div className="error-message">{error}</div>}
                  
                  <div className="reset-actions">
                    <button 
                      className="reset-btn"
                      onClick={handlePasswordReset}
                      disabled={!resetEmail}
                    >
                      إرسال رابط الاستعادة
                    </button>
                    <button 
                      className="cancel-btn"
                      onClick={() => setShowResetPassword(false)}
                    >
                      إلغاء
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="login-header">
                <div className="logo">
                  <span className="logo-icon">ن</span>
                  <span className="logo-text">نبراس</span>
                </div>
                <h2>تسجيل الدخول</h2>
                <p>مرحباً بعودتك! الرجاء إدخال بياناتك للدخول إلى حسابك</p>
              </div>

              <div className="user-type-selector">
                <button 
                  className={`user-type-btn ${userType === 'student' ? 'active' : ''}`}
                  onClick={() => handleUserTypeChange('student')}
                >
                  طالب ثانوي
                </button>
                <button 
                  className={`user-type-btn ${userType === 'university' ? 'active' : ''}`}
                  onClick={() => handleUserTypeChange('university')}
                >
                  طالب جامعي
                </button>
                <button 
                  className={`user-type-btn ${userType === 'teacher' ? 'active' : ''}`}
                  onClick={() => handleUserTypeChange('teacher')}
                >
                  مدرس
                </button>
                <button 
                  className={`user-type-btn ${userType === 'parent' ? 'active' : ''}`}
                  onClick={() => handleUserTypeChange('parent')}
                >
                  ولي أمر
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="login-form">
                {error && <div className="error-message">{error}</div>}
                
                <div className="form-group">
                  <label htmlFor="identifier">
                    {userType === 'student' && 'الرقم الوطني'}
                    {userType === 'university' && 'الرقم الجامعي'}
                    {userType === 'teacher' && 'الرقم الوظيفي'}
                    {userType === 'parent' && 'الرقم الوطني'}
                  </label>
                  <div className="input-with-icon">
                    <i className="fas fa-id-card"></i>
                    <input
                      type="text"
                      id="identifier"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={
                        userType === 'student' ? 'أدخل الرقم الوطني' :
                        userType === 'university' ? 'أدخل الرقم الجامعي' :
                        userType === 'teacher' ? 'أدخل الرقم الوظيفي' :
                        'أدخل الرقم الوطني'
                      }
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
                    <button 
                      type="button" 
                      onClick={() => setShowResetPassword(true)}
                      className="forgot-password-btn"
                    >
                      نسيت كلمة المرور؟
                    </button>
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
            </>
          )}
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