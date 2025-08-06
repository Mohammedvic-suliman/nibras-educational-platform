import React, { useState, useRef } from 'react';
import logo from '../../../assets/images/nibras.png';
import './Home.scss';
import LoginModal from '../authentication/LoginModal';

const Home = () => {
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const moreInfoRef = useRef(null);

  const toggleMoreInfo = () => {
    setShowMoreInfo(!showMoreInfo);
    
    if (!showMoreInfo && moreInfoRef.current) {
      setTimeout(() => {
        moreInfoRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 50);
    }
  };

  return (
    <div className="home-container">
      {/* شريط التنقل العلوي */}
      <nav className="navbar glass-nav">
        <div className="logo">
          <span className="logo-icon">ن</span>
          <span className="logo-text">نبراس</span>
        </div>
        <div className="nav-links">
          <a href="#beneficiaries">المستفيدين</a>
          <a href="#about">عن نبراس</a>
          <a href="#contact">تواصل معنا</a>
        </div>
        <div className="auth-buttons">
          <button 
            className="login-btn glass-btn"
            onClick={() => setShowLoginModal(true)}
          >
           
          </button>
          <button className="register-btn gradient-btn"
          onClick={() => setShowLoginModal(true)}
          >تسجيل الدخول</button>
        </div>
      </nav>

      {/* قسم البطل الرئيسي */}
      <section className="hero-section gradient-bg">
        <div className="hero-content">
          <h1>منصة نبراس التعليمية الشاملة</h1>
          <p>حلول تعليمية متكاملة تتجاوز تحديات البنية التحتية لتقديم تعليم جيد وشامل لجميع الطلاب السودانيين</p>
          <div className="hero-buttons">
            <button className="primary-btn gradient-btn">إبدأ التعلم الآن</button>
            <button 
              className="secondary-btn glass-btn"
              onClick={toggleMoreInfo}
            >
              {showMoreInfo ? 'إخفاء التفاصيل' : 'تعرف على المزيد'}
              <span className={`arrow ${showMoreInfo ? 'up' : 'down'}`}>
                {showMoreInfo ? '↑' : '↓'}
              </span>
            </button>
          </div>
        </div>
        <div className="hero-image glass-card">
          <img src={logo} alt="منصة نبراس" />
        </div>
      </section>

      {/* قسم "تعرف على المزيد" - يظهر عند الضغط */}
      {showMoreInfo && (
        <section 
          ref={moreInfoRef}
          className="more-info-section" 
          id="more-info"
        >
          <div className="section-header">
            <h2>اكتشف قوة نبراس التعليمية</h2>
            <p>منصة متكاملة مصممة خصيصاً لتلبية احتياجات التعليم السوداني</p>
          </div>

          <div className="features-grid">
            <div className="feature-card glass-card">
              <div className="feature-icon gradient-bg">
                <i className="fas fa-book-open"></i>
              </div>
              <h3>مناهج سودانية</h3>
              <p>محتوى مصمم وفق المناهج السودانية بأمثلة محلية</p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon gradient-bg-reverse">
                <i className="fas fa-wifi-slash"></i>
              </div>
              <h3>عمل دون اتصال</h3>
              <p>استمر في التعلم حتى بدون إنترنت</p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon gradient-bg">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>تصميم خفيف</h3>
              <p>يعمل بسلاسة على جميع الأجهزة</p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon gradient-bg-reverse">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>تتبع التقدم</h3>
              <p>مخططات لمتابعة تطورك الأكاديمي</p>
            </div>
          </div>
        </section>
      )}

      {/* قسم المستفيدين */}
      <section id="beneficiaries" className="beneficiaries-section">
        <h2>من يمكنه الاستفادة من نبراس؟</h2>
        <div className="beneficiaries-grid">
          <div className="beneficiary-card glass-card">
            <div className="icon-circle gradient-bg">
              <i className="fas fa-user-graduate"></i>
            </div>
            <h3>الطلاب</h3>
            <p>الوصول إلى المناهج الدراسية بطرق تفاعلية</p>
          </div>

          <div className="beneficiary-card glass-card">
            <div className="icon-circle gradient-bg-reverse">
              <i className="fas fa-chalkboard-teacher"></i>
            </div>
            <h3>المعلمون</h3>
            <p>أدوات لإدارة الفصول ومتابعة الطلاب</p>
          </div>

          <div className="beneficiary-card glass-card">
            <div className="icon-circle gradient-bg">
              <i className="fas fa-school"></i>
            </div>
            <h3>المدارس</h3>
            <p>نظام متكامل للإدارة المدرسية</p>
          </div>

          <div className="beneficiary-card glass-card">
            <div className="icon-circle gradient-bg-reverse">
              <i className="fas fa-users"></i>
            </div>
            <h3>أولياء الأمور</h3>
            <p>متابعة أداء الأبناء ودفع الرسوم</p>
          </div>
        </div>
      </section>

      {/* قسم عن نبراس */}
      <section id="about" className="about-section">
        <div className="about-image glass-card">
          <img src={logo} alt="عن نبراس" />
        </div>
        <div className="about-content glass-card">
          <h2>عن منصة نبراس</h2>
          <p>
            نبراس هي منصة تعليمية شاملة مصممة خصيصاً لتلبية احتياجات النظام التعليمي السوداني.
            نهدف إلى توفير حلول تعليمية رقمية تتجاوز تحديات البنية التحتية.
          </p>
          <ul className="features-list">
            <li><i className="fas fa-check-circle gradient-text"></i> تشغيل دون اتصال بالإنترنت</li>
            <li><i className="fas fa-check-circle gradient-text"></i> محتوى مخصص للمناهج السودانية</li>
            <li><i className="fas fa-check-circle gradient-text"></i> متابعة التقدم الأكاديمي</li>
          </ul>
        </div>
      </section>

      {/* قسم تواصل معنا */}
      <section id="contact" className="contact-section">
        <div className="contact-container glass-card">
          <h2>تواصل معنا</h2>
          <p>لديك استفسار أو اقتراح؟ نحن هنا لمساعدتك!</p>
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="اسمك" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="بريدك الإلكتروني" required />
            </div>
            <div className="form-group">
              <textarea placeholder="رسالتك" rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn gradient-btn">إرسال الرسالة</button>
          </form>
        </div>
      </section>

      {/* تذييل الصفحة */}
      <footer className="footer gradient-bg">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-icon">ن</span>
            <span className="logo-text">نبراس</span>
          </div>
          <div className="footer-links">
            <a href="#beneficiaries">المستفيدين</a>
            <a href="#about">عن نبراس</a>
            <a href="#contact">تواصل معنا</a>
          </div>
          <div className="social-links">
            <a href="#" className="glass-circle"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="glass-circle"><i className="fab fa-twitter"></i></a>
            <a href="#" className="glass-circle"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        <div className="copyright">
          <p>© {new Date().getFullYear()} منصة نبراس التعليمية. جميع الحقوق محفوظة.</p>
        </div>
      </footer>

      {/* نافذة تسجيل الدخول */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
};

export default Home;