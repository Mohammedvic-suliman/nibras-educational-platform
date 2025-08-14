import React, { useState } from 'react';
import { 
  FiBook, FiUpload, FiVideo, FiFile, FiFolder, 
  FiPlus, FiSearch, FiTrash2, FiEdit2, 
  FiDownload, FiExternalLink, FiBarChart2,
  FiCalendar, FiUser, FiClock, FiAward
} from 'react-icons/fi';
import { RiLiveLine, RiVideoUploadLine } from 'react-icons/ri';
import { BsFileEarmarkPdf, BsFileWord } from 'react-icons/bs';
import { MdOutlineOndemandVideo } from 'react-icons/md';
import './Courses.scss';

const Courses = ({ selectedCollege, selectedCourse }) => {
  const [activeTab, setActiveTab] = useState('courses');
  const [showAddContent, setShowAddContent] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  
  // بيانات المقررات مع تفاصيل إضافية
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "هندسة البرمجيات المتقدمة",
      code: "CS401",
      students: 45,
      semester: "ربيع 2024",
      lectures: 12,
      files: 8,
      progress: 75,
      color: "#6C5CE7",
      thumbnail: "https://source.unsplash.com/random/300x200/?software"
    },
    {
      id: 2,
      title: "تعلم الآلة والذكاء الاصطناعي",
      code: "CS502",
      students: 38,
      semester: "ربيع 2024",
      lectures: 10,
      files: 5,
      progress: 60,
      color: "#00B894",
      thumbnail: "https://source.unsplash.com/random/300x200/?ai"
    },
    {
      id: 3,
      title: "أمن المعلومات السيبراني",
      code: "CS403",
      students: 42,
      semester: "خريف 2024",
      lectures: 8,
      files: 6,
      progress: 85,
      color: "#FD79A8",
      thumbnail: "https://source.unsplash.com/random/300x200/?cybersecurity"
    }
  ]);

  // بيانات الملفات مع أنواع أكثر
  const [courseMaterials, setCourseMaterials] = useState([
    { 
      id: 1, 
      name: "المحاضرة الأولى - مقدمة في الخوارزميات", 
      type: "pdf", 
      size: "2.4 MB", 
      date: "2024-03-15",
      views: 124,
      downloads: 87
    },
    { 
      id: 2, 
      name: "ملخص الدروس الأسبوعية", 
      type: "doc", 
      size: "1.2 MB", 
      date: "2024-03-18",
      views: 89,
      downloads: 45
    },
    { 
      id: 3, 
      name: "المحاضرة الثالثة - هياكل البيانات", 
      type: "video", 
      size: "245 MB", 
      date: "2024-03-22",
      views: 210,
      downloads: 132,
      duration: "1:22:45"
    },
    { 
      id: 4, 
      name: "الواجب الأول - تحليل الخوارزميات", 
      type: "pdf", 
      size: "350 KB", 
      date: "2024-03-25",
      views: 76,
      downloads: 65
    }
  ]);

  // محاكاة رفع الملف
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);
      
      // محاكاة عملية الرفع
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }
  };

  return (
    <div className="premium-courses">
      {/* شريط العنوان المتميز */}
      <div className="premium-header">
        <div className="header-content">
          <h1>
            <span className="highlight">{selectedCourse || "إدارة المقررات"}</span>
            <span className="subtitle">{selectedCollege}</span>
          </h1>
          <p>قم بإدارة وتنظيم المحتوى التعليمي بكل سهولة واحترافية</p>
        </div>
        <div className="header-illustration">
          <div className="gradient-circle"></div>
          <FiBook className="header-icon" />
        </div>
      </div>

      {/* تبويبات متميزة */}
      <div className="premium-tabs">
        <button 
          className={`tab ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          <FiBook /> المقررات الدراسية
          <span className="tab-badge">{courses.length}</span>
        </button>
        <button 
          className={`tab ${activeTab === 'materials' ? 'active' : ''}`}
          onClick={() => setActiveTab('materials')}
        >
          <FiFolder /> المحتوى التعليمي
          <span className="tab-badge">{courseMaterials.length}</span>
        </button>
        <button 
          className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <FiBarChart2 /> التحليلات
        </button>
      </div>

      {/* محتوى التبويبات */}
      <div className="premium-content">
        {activeTab === 'courses' ? (
          <div className="courses-grid">
            {courses.map(course => (
              <div 
                key={course.id} 
                className="course-card"
                style={{ '--course-color': course.color }}
              >
                <div 
                  className="course-thumbnail"
                  style={{ backgroundImage: `url(${course.thumbnail})` }}
                >
                  <div className="course-progress">
                    <div 
                      className="progress-bar"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                    <span>{course.progress}% مكتمل</span>
                  </div>
                </div>
                <div className="course-details">
                  <div className="course-meta">
                    <span className="course-code">{course.code}</span>
                    <span className="course-semester">{course.semester}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <div className="course-stats">
                    <div className="stat">
                      <FiUser />
                      <span>{course.students} طالب</span>
                    </div>
                    <div className="stat">
                      <FiCalendar />
                      <span>{course.lectures} محاضرة</span>
                    </div>
                    <div className="stat">
                      <FiFile />
                      <span>{course.files} ملف</span>
                    </div>
                  </div>
                </div>
                <div className="course-actions">
                  <button className="action-btn view-btn">
                    <FiExternalLink /> إدارة المحتوى
                  </button>
                  <button className="action-btn analytics-btn">
                    <FiBarChart2 /> التحليلات
                  </button>
                </div>
              </div>
            ))}
            <div className="add-course-card">
              <button className="add-course-btn">
                <FiPlus /> إضافة مقرر جديد
              </button>
            </div>
          </div>
        ) : activeTab === 'materials' ? (
          <div className="materials-section">
            <div className="materials-toolbar">
              <div className="search-box">
                <FiSearch />
                <input type="text" placeholder="ابحث عن محاضرة، ملف، أو واجب..." />
              </div>
              <div className="toolbar-actions">
                <button className="toolbar-btn live-btn">
                  <RiLiveLine /> بث مباشر جديد
                </button>
                <button 
                  className="toolbar-btn upload-btn"
                  onClick={() => setShowAddContent(true)}
                >
                  <RiVideoUploadLine /> رفع محتوى
                </button>
              </div>
            </div>

            <div className="materials-container">
              <div className="materials-filters">
                <div className="filter-group">
                  <label>نوع المحتوى:</label>
                  <select>
                    <option value="all">الكل</option>
                    <option value="video">فيديو</option>
                    <option value="pdf">PDF</option>
                    <option value="doc">ملفات Word</option>
                    <option value="assignment">الواجبات</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>ترتيب حسب:</label>
                  <select>
                    <option value="newest">الأحدث</option>
                    <option value="oldest">الأقدم</option>
                    <option value="popular">الأكثر مشاهدة</option>
                  </select>
                </div>
              </div>

              <div className="materials-grid">
                {courseMaterials.map(material => (
                  <div 
                    key={material.id} 
                    className={`material-card ${material.type}`}
                  >
                    <div className="material-thumbnail">
                      {material.type === 'pdf' && <BsFileEarmarkPdf />}
                      {material.type === 'doc' && <BsFileWord />}
                      {material.type === 'video' && <MdOutlineOndemandVideo />}
                      {material.type === 'video' && (
                        <div className="video-duration">
                          <FiClock /> {material.duration}
                        </div>
                      )}
                    </div>
                    <div className="material-details">
                      <h4>{material.name}</h4>
                      <div className="material-meta">
                        <span className="file-size">{material.size}</span>
                        <span className="upload-date">{material.date}</span>
                      </div>
                      <div className="material-stats">
                        <div className="stat">
                          <FiUser /> {material.views} مشاهدة
                        </div>
                        <div className="stat">
                          <FiDownload /> {material.downloads} تحميل
                        </div>
                      </div>
                    </div>
                    <div className="material-actions">
                      <button className="action-btn download-btn">
                        <FiDownload />
                      </button>
                      <button className="action-btn edit-btn">
                        <FiEdit2 />
                      </button>
                      <button className="action-btn delete-btn">
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="analytics-section">
            <div className="analytics-header">
              <h2>تحليلات المقررات الدراسية</h2>
              <p>إحصائيات وأداء المحتوى التعليمي</p>
            </div>
            <div className="analytics-grid">
              <div className="analytics-card engagement">
                <h3>معدل التفاعل</h3>
                <div className="stat-value">78%</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '78%' }}></div>
                </div>
                <div className="comparison">
                  <span className="up">+12% عن الشهر الماضي</span>
                </div>
              </div>
              <div className="analytics-card completion">
                <h3>معدل الإكمال</h3>
                <div className="stat-value">64%</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '64%' }}></div>
                </div>
                <div className="comparison">
                  <span className="up">+8% عن الشهر الماضي</span>
                </div>
              </div>
              <div className="analytics-card top-materials">
                <h3>أعلى المحتويات مشاهدة</h3>
                <ul className="top-list">
                  {courseMaterials
                    .sort((a, b) => b.views - a.views)
                    .slice(0, 3)
                    .map(material => (
                      <li key={material.id}>
                        <span className="material-name">{material.name}</span>
                        <span className="views-count">{material.views} مشاهدة</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* نافذة رفع المحتوى المتميزة */}
      {showAddContent && (
        <div className="premium-modal">
          <div className="modal-overlay" onClick={() => setShowAddContent(false)}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h2>رفع محتوى جديد</h2>
              <button 
                className="close-btn"
                onClick={() => setShowAddContent(false)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="upload-steps">
                <div className={`step ${!isUploading ? 'active' : ''}`}>
                  <div className="step-number">1</div>
                  <div className="step-info">
                    <h4>تحديد نوع المحتوى</h4>
                    <p>اختر بين محاضرة مباشرة، مسجلة، أو ملف تعليمي</p>
                  </div>
                </div>
                <div className={`step ${isUploading ? 'active' : ''}`}>
                  <div className="step-number">2</div>
                  <div className="step-info">
                    <h4>رفع المحتوى</h4>
                    <p>اختر الملف أو ابدأ البث المباشر</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-info">
                    <h4>إضافة التفاصيل</h4>
                    <p>أدخل المعلومات والوصف اللازم</p>
                  </div>
                </div>
              </div>

              <div className="upload-content">
                {!isUploading ? (
                  <div className="content-types">
                    <div className="type-card">
                      <div className="type-icon live">
                        <RiLiveLine />
                      </div>
                      <h3>بث مباشر</h3>
                      <p>ابدأ محاضرة مباشرة مع الطلاب</p>
                      <button className="select-btn">اختيار</button>
                    </div>
                    <div className="type-card">
                      <div className="type-icon video">
                        <MdOutlineOndemandVideo />
                      </div>
                      <h3>محاضرة مسجلة</h3>
                      <p>رفع فيديو محاضرة مسجلة مسبقًا</p>
                      <button className="select-btn">اختيار</button>
                    </div>
                    <div className="type-card">
                      <div className="type-icon file">
                        <FiFile />
                      </div>
                      <h3>ملف تعليمي</h3>
                      <p>رفع ملف PDF، Word أو عرض تقديمي</p>
                      <button className="select-btn">اختيار</button>
                    </div>
                  </div>
                ) : (
                  <div className="uploading-content">
                    <div className="upload-progress">
                      <div className="progress-circle">
                        <svg viewBox="0 0 36 36">
                          <path
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#eee"
                            strokeWidth="3"
                          />
                          <path
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#6C5CE7"
                            strokeWidth="3"
                            strokeDasharray={`${uploadProgress}, 100`}
                          />
                        </svg>
                        <div className="progress-text">{uploadProgress}%</div>
                      </div>
                      <h3>جاري رفع الملف...</h3>
                      <p>الرجاء عدم إغلاق النافذة</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;