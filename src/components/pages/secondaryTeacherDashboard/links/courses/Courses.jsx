import React, { useState } from 'react';
import { FiBook, FiUsers, FiClock, FiCalendar, FiBarChart2, FiSearch, FiFilter, FiDownload, FiPrinter } from 'react-icons/fi';
import './Courses.scss';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('all');

  // بيانات المواد الدراسية
  const coursesData = [
    {
      id: 1,
      name: "الرياضيات",
      code: "MATH-202",
      level: "الصف الثاني الثانوي",
      students: 32,
      hours: 4,
      semester: "الفصل الأول",
      progress: 75,
      upcomingLesson: "يوم الأحد - الحصة الثالثة",
      teacherNote: "يجب مراجعة الفصل الثالث مع الطلاب"
    },
    {
      id: 2,
      name: "الفيزياء",
      code: "PHYS-202",
      level: "الصف الثاني الثانوي",
      students: 28,
      hours: 3,
      semester: "الفصل الأول",
      progress: 60,
      upcomingLesson: "يوم الإثنين - الحصة الأولى",
      teacherNote: "تحضير تجربة المعمل للدرس القادم"
    },
    {
      id: 3,
      name: "اللغة العربية",
      code: "ARAB-202",
      level: "الصف الأول الثانوي",
      students: 35,
      hours: 3,
      semester: "الفصل الثاني",
      progress: 45,
      upcomingLesson: "يوم الثلاثاء - الحصة الثانية",
      teacherNote: "تصحيح الواجبات الكتابية"
    },
    {
      id: 4,
      name: "اللغة الإنجليزية",
      code: "ENG-201",
      level: "الصف الأول الثانوي",
      students: 35,
      hours: 3,
      semester: "الفصل الثاني",
      progress: 30,
      upcomingLesson: "يوم الأربعاء - الحصة الرابعة",
      teacherNote: "تحضير اختبار المفردات"
    },
    {
      id: 5,
      name: "الكيمياء",
      code: "CHEM-203",
      level: "الصف الثالث الثانوي",
      students: 25,
      hours: 4,
      semester: "الفصل الأول",
      progress: 85,
      upcomingLesson: "يوم الخميس - الحصة الثالثة",
      teacherNote: "مراجعة النتائج المخبرية"
    }
  ];

  // تصفية المواد حسب البحث والفصل الدراسي
  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = course.name.includes(searchTerm) || 
                         course.code.includes(searchTerm) || 
                         course.level.includes(searchTerm);
    const matchesSemester = selectedSemester === 'all' || course.semester === selectedSemester;
    return matchesSearch && matchesSemester;
  });

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h2><FiBook /> المواد الدراسية</h2>
        <div className="header-actions">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="ابحث عن مادة..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-dropdown">
            <FiFilter />
            <select 
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
            >
              <option value="all">جميع الفصول</option>
              <option value="الفصل الأول">الفصل الأول</option>
              <option value="الفصل الثاني">الفصل الثاني</option>
            </select>
          </div>
          <button className="export-btn">
            <FiDownload /> تصدير
          </button>
          <button className="print-btn">
            <FiPrinter /> طباعة
          </button>
        </div>
      </div>

      <div className="courses-tabs">
        <button 
          className={activeTab === 'all' ? 'active' : ''}
          onClick={() => setActiveTab('all')}
        >
          جميع المواد ({coursesData.length})
        </button>
        <button 
          className={activeTab === 'current' ? 'active' : ''}
          onClick={() => setActiveTab('current')}
        >
          المواد الحالية ({coursesData.filter(c => c.semester === 'الفصل الأول').length})
        </button>
        <button 
          className={activeTab === 'previous' ? 'active' : ''}
          onClick={() => setActiveTab('previous')}
        >
          المواد السابقة ({coursesData.filter(c => c.semester === 'الفصل الثاني').length})
        </button>
      </div>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <div className="course-card" key={course.id}>
              <div className="course-header">
                <h3>{course.name}</h3>
                <span className="course-code">{course.code}</span>
              </div>
              
              <div className="course-details">
                <div className="detail-item">
                  <FiUsers />
                  <span>عدد الطلاب: <strong>{course.students}</strong></span>
                </div>
                <div className="detail-item">
                  <FiClock />
                  <span>الساعات الأسبوعية: <strong>{course.hours}</strong></span>
                </div>
                <div className="detail-item">
                  <FiCalendar />
                  <span>الفصل الدراسي: <strong>{course.semester}</strong></span>
                </div>
                <div className="detail-item">
                  <FiBarChart2 />
                  <span>مستوى الصف: <strong>{course.level}</strong></span>
                </div>
              </div>
              
              <div className="progress-container">
                <div className="progress-label">
                  <span>إتمام المنهج:</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="upcoming-lesson">
                <h4>الحصة القادمة:</h4>
                <p>{course.upcomingLesson}</p>
              </div>
              
              <div className="teacher-notes">
                <h4>ملاحظات المدرس:</h4>
                <p>{course.teacherNote}</p>
              </div>
              
              <div className="course-actions">
                <button className="btn-primary">تفاصيل المادة</button>
                <button className="btn-secondary">سجل الحضور</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <img src="/images/no-results.svg" alt="لا توجد نتائج" />
            <h3>لا توجد مواد مطابقة للبحث</h3>
            <p>حاول تغيير كلمات البحث أو فلتر الفصل الدراسي</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;