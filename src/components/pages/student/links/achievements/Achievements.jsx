import React, { useState } from 'react';
import './Achievements.scss';
import { FaTrophy, FaMedal, FaAward, FaStar, FaGraduationCap } from 'react-icons/fa';
import { FiFilter, FiDownload } from 'react-icons/fi';

const Achievements = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  // بيانات الإنجازات الافتراضية
  const achievementsData = [
    {
      id: 1,
      title: "المركز الأول في مسابقة الرياضيات",
      description: "حصلت على المركز الأول في المسابقة السنوية للرياضيات على مستوى المدرسة",
      date: "2023-05-15",
      type: "academic",
      level: "gold",
      year: "2023",
      badge: "🥇"
    },
    {
      id: 2,
      title: "طالب الشهر",
      description: "تم اختياري كطالب الشهر لتفوقي الأكاديمي وسلوكي المثالي",
      date: "2023-03-10",
      type: "behavioral",
      level: "silver",
      year: "2023",
      badge: "🏅"
    },
    {
      id: 3,
      title: "مشاركة في الأولمبياد العلمي",
      description: "مشاركة مميزة في الأولمبياد العلمي الوطني ووصول إلى المرحلة النهائية",
      date: "2023-04-22",
      type: "academic",
      level: "bronze",
      year: "2023",
      badge: "🎖️"
    },
    {
      id: 4,
      title: "أفضل مشروع علمي",
      description: "فوز مشروعي العلمي حول الطاقة المتجددة كأفضل مشروع في المعرض المدرسي",
      date: "2022-11-05",
      type: "scientific",
      level: "gold",
      year: "2022",
      badge: "🏆"
    },
    {
      id: 5,
      title: "التفوق في اللغة الإنجليزية",
      description: "حصولي على أعلى درجة في اختبارات اللغة الإنجليزية على مستوى الصف",
      date: "2022-12-18",
      type: "academic",
      level: "silver",
      year: "2022",
      badge: "📚"
    },
    {
      id: 6,
      title: "قائد فريق النقاش",
      description: "قيادة فريق النقاش المدرسي والفوز بمسابقة المناظرات بين المدارس",
      date: "2023-02-28",
      type: "extracurricular",
      level: "gold",
      year: "2023",
      badge: "💬"
    }
  ];

  // فلترة الإنجازات حسب النوع والسنة
  const filteredAchievements = achievementsData.filter(achievement => {
    const typeMatch = activeFilter === 'all' || achievement.type === activeFilter;
    const yearMatch = selectedYear === 'all' || achievement.year === selectedYear;
    return typeMatch && yearMatch;
  });

  // إحصائيات الإنجازات
  const stats = {
    total: achievementsData.length,
    academic: achievementsData.filter(a => a.type === 'academic').length,
    behavioral: achievementsData.filter(a => a.type === 'behavioral').length,
    scientific: achievementsData.filter(a => a.type === 'scientific').length,
    extracurricular: achievementsData.filter(a => a.type === 'extracurricular').length,
  };

  // الألوان حسب مستوى الإنجاز
  const getLevelColor = (level) => {
    switch (level) {
      case 'gold': return '#FFD700';
      case 'silver': return '#C0C0C0';
      case 'bronze': return '#CD7F32';
      default: return '#1fc675';
    }
  };

  // الأيقونة حسب نوع الإنجاز
  const getAchievementIcon = (type) => {
    switch (type) {
      case 'academic': return <FaGraduationCap />;
      case 'behavioral': return <FaStar />;
      case 'scientific': return <FaAward />;
      case 'extracurricular': return <FaMedal />;
      default: return <FaTrophy />;
    }
  };

  return (
    <div className="achievements-container">
      <div className="achievements-header">
        <h2>سجل الإنجازات</h2>
        <div className="header-actions">
          <button className="download-btn">
            <FiDownload /> تصدير السجل
          </button>
        </div>
      </div>

      <div className="achievements-stats">
        <div className="stat-card total">
          <div className="stat-icon">
            <FaTrophy />
          </div>
          <div className="stat-content">
            <h3>المجموع</h3>
            <p>{stats.total} إنجاز</p>
          </div>
        </div>
        <div className="stat-card academic">
          <div className="stat-icon">
            <FaGraduationCap />
          </div>
          <div className="stat-content">
            <h3>أكاديمية</h3>
            <p>{stats.academic} إنجاز</p>
          </div>
        </div>
        <div className="stat-card behavioral">
          <div className="stat-icon">
            <FaStar />
          </div>
          <div className="stat-content">
            <h3>سلوكية</h3>
            <p>{stats.behavioral} إنجاز</p>
          </div>
        </div>
        <div className="stat-card scientific">
          <div className="stat-icon">
            <FaAward />
          </div>
          <div className="stat-content">
            <h3>علمية</h3>
            <p>{stats.scientific} إنجاز</p>
          </div>
        </div>
        <div className="stat-card extracurricular">
          <div className="stat-icon">
            <FaMedal />
          </div>
          <div className="stat-content">
            <h3>لا صفية</h3>
            <p>{stats.extracurricular} إنجاز</p>
          </div>
        </div>
      </div>

      <div className="achievements-filters">
        <div className="filter-group">
          <div className="filter-icon">
            <FiFilter />
          </div>
          <select 
            value={activeFilter} 
            onChange={(e) => setActiveFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">جميع الأنواع</option>
            <option value="academic">أكاديمية</option>
            <option value="behavioral">سلوكية</option>
            <option value="scientific">علمية</option>
            <option value="extracurricular">لا صفية</option>
          </select>
        </div>

        <div className="filter-group">
          <div className="filter-icon">
            <FiFilter />
          </div>
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(e.target.value)}
            className="filter-select"
          >
            <option value="all">جميع السنوات</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
          </select>
        </div>
      </div>

      <div className="achievements-grid">
        {filteredAchievements.length > 0 ? (
          filteredAchievements.map(achievement => (
            <div 
              key={achievement.id} 
              className="achievement-card"
              style={{ borderTopColor: getLevelColor(achievement.level) }}
            >
              <div className="achievement-badge">
                <span className="badge-icon">{achievement.badge}</span>
              </div>
              <div className="achievement-content">
                <div className="achievement-header">
                  <h3>{achievement.title}</h3>
                  <div className="achievement-type">
                    {getAchievementIcon(achievement.type)}
                    <span>{achievement.type === 'academic' ? 'أكاديمي' : 
                          achievement.type === 'behavioral' ? 'سلوكي' : 
                          achievement.type === 'scientific' ? 'علمي' : 'لا صفي'}</span>
                  </div>
                </div>
                <p className="achievement-description">{achievement.description}</p>
                <div className="achievement-footer">
                  <span className="achievement-date">{achievement.date}</span>
                  <span 
                    className="achievement-level"
                    style={{ backgroundColor: getLevelColor(achievement.level) }}
                  >
                    {achievement.level === 'gold' ? 'ذهبي' : 
                     achievement.level === 'silver' ? 'فضي' : 'برونزي'}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <img src="/images/no-achievements.svg" alt="لا توجد نتائج" />
            <h3>لا توجد إنجازات مطابقة للبحث</h3>
            <p>حاول تغيير معايير البحث الخاصة بك</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Achievements;