import React, { useState, useEffect } from 'react';
import { FaBook, FaChalkboardTeacher, FaUsers, FaChartLine, FaLock, FaRegBell, FaSignInAlt } from 'react-icons/fa';
import { MdOutlineSchool, MdOutlineQuiz, MdOutlineContactSupport } from 'react-icons/md';
import logo from "../../../assets/images/nibras.png";
import './Guest.scss';

const Guest = () => {
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoginPopup(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleFeatureClick = (feature) => {
    alert(`يجب تسجيل الدخول للوصول إلى ${feature}`);
  };

  return (
    <div className="guest-container">
      <div className="guest-alert gradient-bg">
        <FaRegBell className="alert-icon" />
        <span>أنت الآن في وضع الزائر - يرجى تسجيل الدخول للوصول الكامل</span>
      </div>

      <header className="guest-header">
        <div className="logo-container">
          <img src={logo} alt="نبراس" className="logo" />
          <h1>نبراس</h1>
        </div>
        <nav className="guest-nav">
          <a href="#home">الصفحة الرئيسية</a>
          <a href="#about">عن المنصة</a>
          <a href="#contact">تواصل معنا</a>
          <button className="login-btn" onClick={() => setShowLoginPopup(true)}>
            <FaSignInAlt /> تسجيل الدخول
          </button>
        </nav>
      </header>

      <section className="hero-banner gradient-bg">
        <div className="hero-content">
          <h2>اكتشف عالم نبراس التعليمي</h2>
          <p>استكشف محتوى منصة نبراس التعليمية بعد تسجيل الدخول</p>
          <button className="cta-btn" onClick={() => setShowLoginPopup(true)}>
            تسجيل الدخول للوصول الكامل
          </button>
        </div>
        <div className="hero-image">
          <div className="image-placeholder"></div>
        </div>
      </section>

      <section className="sample-content">
        <h3 className="section-title gradient-text">عينة من محتوى المنصة</h3>
        
        <div className="content-tabs">
          <button className="tab-btn active">الدروس</button>
          <button className="tab-btn">الأنشطة</button>
          <button className="tab-btn">الامتحانات</button>
        </div>

        <div className="lessons-grid">
          <div className="lesson-card">
            <div className="lesson-preview">
              <div className="video-placeholder"></div>
              <FaLock className="lock-icon" />
            </div>
            <h4>الرياضيات - الجبر</h4>
            <p>شرح مفاهيم الجبر الأساسية</p>
            <button onClick={() => handleFeatureClick("هذا الدرس")}>عرض جزء من المحتوى</button>
          </div>

          <div className="lesson-card">
            <div className="lesson-preview">
              <div className="video-placeholder"></div>
              <FaLock className="lock-icon" />
            </div>
            <h4>اللغة العربية - النحو</h4>
            <p>أساسيات التحليل النحوي</p>
            <button onClick={() => handleFeatureClick("هذا الدرس")}>عرض جزء من المحتوى</button>
          </div>

          <div className="lesson-card">
            <div className="lesson-preview">
              <div className="video-placeholder"></div>
              <FaLock className="lock-icon" />
            </div>
            <h4>العلوم - الفيزياء</h4>
            <p>قوانين الحركة</p>
            <button onClick={() => handleFeatureClick("هذا الدرس")}>عرض جزء من المحتوى</button>
          </div>
        </div>

        <div className="activities-table">
          <h4 className="gradient-text">الأنشطة القادمة</h4>
          <table>
            <thead>
              <tr>
                <th>النشاط</th>
                <th>التاريخ</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>امتحان تجريبي - الرياضيات</td>
                <td>15/10/2023</td>
                <td>يتطلب تسجيل دخول</td>
              </tr>
              <tr>
                <td>ورشة الكتابة الإبداعية</td>
                <td>20/10/2023</td>
                <td>يتطلب تسجيل دخول</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="platform-features">
        <h3 className="section-title gradient-text">ميزات كاملة بعد تسجيل الدخول</h3>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon gradient-bg">
              <FaBook />
            </div>
            <h4>الوصول الكامل للدروس</h4>
            <p>جميع الدروس والمواد التعليمية متاحة لك</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-bg">
              <MdOutlineQuiz />
            </div>
            <h4>الامتحانات الفعلية</h4>
            <p>اختبر معلوماتك واحصل على تقييم فوري</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-bg">
              <FaChartLine />
            </div>
            <h4>متابعة التقدم</h4>
            <p>تقارير مفصلة عن أدائك وتطورك التعليمي</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-bg">
              <FaUsers />
            </div>
            <h4>مجتمع تعليمي</h4>
            <p>تواصل مع المعلمين والزملاء</p>
          </div>
        </div>

        <div className="login-cta">
          <h4>لديك حساب بالفعل؟</h4>
          <button className="cta-btn gradient-bg" onClick={() => setShowLoginPopup(true)}>
            تسجيل الدخول الآن
          </button>
        </div>
      </section>

      <footer className="guest-footer gradient-bg">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={logo} alt="نبراس" className="logo" />
            <h3>نبراس</h3>
          </div>

          <div className="footer-links">
            <div className="links-column">
              <h5>روابط سريعة</h5>
              <a href="#home">الصفحة الرئيسية</a>
              <a href="#about">عن المنصة</a>
              <a href="#contact">تواصل معنا</a>
            </div>

            <div className="links-column">
              <h5>المساعدة</h5>
              <a href="#support">الدعم الفني</a>
              <a href="#faq">الأسئلة الشائعة</a>
              <a href="#tutorials">الشروحات</a>
            </div>

            <div className="links-column">
              <h5>القوانين</h5>
              <a href="#terms">شروط الاستخدام</a>
              <a href="#privacy">سياسة الخصوصية</a>
              <a href="#cookies">إعدادات الكوكيز</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} منصة نبراس التعليمية. جميع الحقوق محفوظة.</p>
        </div>
      </footer>

      {showLoginPopup && (
        <div className="login-popup">
          <div className="popup-content">
            <button className="close-btn" onClick={() => setShowLoginPopup(false)}>×</button>
            <div className="popup-header">
              <h4>تسجيل الدخول إلى نبراس</h4>
              <p>أدخل بياناتك للوصول إلى حسابك</p>
            </div>
            <form className="login-form">
              <div className="form-group">
                <label>اسم المستخدم</label>
                <input type="text" placeholder="أدخل اسم المستخدم" required />
              </div>
              <div className="form-group">
                <label>كلمة المرور</label>
                <input type="password" placeholder="أدخل كلمة المرور" required />
              </div>
              <button type="submit" className="submit-btn gradient-bg">تسجيل الدخول</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Guest;