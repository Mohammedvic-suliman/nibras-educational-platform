import React, { useState } from 'react';
import { 
  FiBook, FiPlus, FiSearch, FiFilter, FiCalendar, 
  FiClock, FiEdit2, FiTrash2, FiDownload, FiUpload,
  FiEye, FiBarChart2, FiPrinter, FiChevronDown, FiChevronUp
} from 'react-icons/fi';
import './MangeLessons.scss';

const ManageLessons = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [expandedLesson, setExpandedLesson] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLesson, setNewLesson] = useState({
    title: '',
    subject: '',
    date: '',
    duration: '',
    objectives: '',
    resources: '',
    homework: ''
  });

  // بيانات المواد المتاحة
  const subjects = [
    { id: 'math', name: 'الرياضيات' },
    { id: 'physics', name: 'الفيزياء' },
    { id: 'arabic', name: 'اللغة العربية' },
    { id: 'english', name: 'اللغة الإنجليزية' },
    { id: 'chemistry', name: 'الكيمياء' }
  ];

  // بيانات الدروس
  const lessonsData = [
    {
      id: 1,
      title: 'حل المعادلات التربيعية',
      subject: 'math',
      date: '2023-10-15',
      duration: '45 دقيقة',
      objectives: 'فهم طرق حل المعادلات التربيعية، تطبيق القانون العام',
      resources: 'الكتاب المدرسي - الصفحات 45-50، عرض تقديمي',
      homework: 'حل التمارين 1-5 من الصفحة 51',
      status: 'completed',
      attendance: 28,
      notes: 'يجب مراجعة طريقة إكمال المربع مع الطلاب الضعاف'
    },
    {
      id: 2,
      title: 'قوانين نيوتن للحركة',
      subject: 'physics',
      date: '2023-10-16',
      duration: '60 دقيقة',
      objectives: 'شرح القوانين الثلاثة لنيوتن، تحليل أمثلة عملية',
      resources: 'الفيديو التعليمي رقم 3، تجربة المعمل',
      homework: 'بحث عن تطبيقات قوانين نيوتن في الحياة اليومية',
      status: 'upcoming',
      attendance: null,
      notes: 'تحضير أدوات التجربة مسبقًا'
    },
    {
      id: 3,
      title: 'أسلوب الشرط في اللغة العربية',
      subject: 'arabic',
      date: '2023-10-17',
      duration: '45 دقيقة',
      objectives: 'تمييز أدوات الشرط، تكوين جمل شرطية صحيحة',
      resources: 'البطاقات التعليمية، ورقة العمل رقم 2',
      homework: 'كتابة 5 جمل شرطية',
      status: 'upcoming',
      attendance: null,
      notes: 'التأكيد على الفرق بين إذا وإن'
    },
    {
      id: 4,
      title: 'Present Perfect Tense',
      subject: 'english',
      date: '2023-10-10',
      duration: '50 دقيقة',
      objectives: 'استخدام المضارع التام بشكل صحيح، تمييزه عن المضارع البسيط',
      resources: 'الكتاب المدرسي - الوحدة 3، التسجيل الصوتي',
      homework: 'تمارين الكتاب صفحة 34',
      status: 'completed',
      attendance: 30,
      notes: 'معظم الطلاب يحتاجون مزيدًا من التمارين على since و for'
    },
    {
      id: 5,
      title: 'تفاعلات التأكسد والاختزال',
      subject: 'chemistry',
      date: '2023-10-18',
      duration: '60 دقيقة',
      objectives: 'تمييز تفاعلات الأكسدة والاختزال، موازنة المعادلات',
      resources: 'عرض تقديمي، تجربة عملية رقم 5',
      homework: 'حل المسائل 1-3 صفحة 78',
      status: 'upcoming',
      attendance: null,
      notes: 'تحضير المحاليل الكيميائية مسبقًا'
    }
  ];

  // تصفية الدروس حسب البحث والمواد
  const filteredLessons = lessonsData.filter(lesson => {
    const matchesSearch = lesson.title.includes(searchTerm) || 
                         lesson.objectives.includes(searchTerm);
    const matchesSubject = selectedSubject === 'all' || lesson.subject === selectedSubject;
    const matchesTab = activeTab === 'all' || 
                      (activeTab === 'completed' && lesson.status === 'completed') ||
                      (activeTab === 'upcoming' && lesson.status === 'upcoming');
    return matchesSearch && matchesSubject && matchesTab;
  });

  const handleAddLesson = () => {
    // هنا يتم إضافة المنطق لحفظ الدرس الجديد
    console.log('تم إضافة درس جديد:', newLesson);
    setShowAddModal(false);
    setNewLesson({
      title: '',
      subject: '',
      date: '',
      duration: '',
      objectives: '',
      resources: '',
      homework: ''
    });
  };

  return (
    <div className="manage-lessons-container">
      <div className="lessons-header">
        <h2><FiBook /> إدارة الدروس</h2>
        <div className="header-actions">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="ابحث عن درس..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-dropdown">
            <FiFilter />
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="all">جميع المواد</option>
              {subjects.map(subject => (
                <option key={subject.id} value={subject.id}>{subject.name}</option>
              ))}
            </select>
          </div>
          <button className="add-btn" onClick={() => setShowAddModal(true)}>
            <FiPlus /> إضافة درس جديد
          </button>
        </div>
      </div>

      <div className="lessons-tabs">
        <button 
          className={activeTab === 'all' ? 'active' : ''}
          onClick={() => setActiveTab('all')}
        >
          جميع الدروس ({lessonsData.length})
        </button>
        <button 
          className={activeTab === 'completed' ? 'active' : ''}
          onClick={() => setActiveTab('completed')}
        >
          الدروس المكتملة ({lessonsData.filter(l => l.status === 'completed').length})
        </button>
        <button 
          className={activeTab === 'upcoming' ? 'active' : ''}
          onClick={() => setActiveTab('upcoming')}
        >
          الدروس القادمة ({lessonsData.filter(l => l.status === 'upcoming').length})
        </button>
      </div>

      <div className="lessons-actions">
        <button className="action-btn">
          <FiDownload /> تصدير الجدول
        </button>
        <button className="action-btn">
          <FiUpload /> استيراد الدروس
        </button>
        <button className="action-btn">
          <FiPrinter /> طباعة الجدول
        </button>
        <button className="action-btn">
          <FiBarChart2 /> إحصائيات الحضور
        </button>
      </div>

      <div className="lessons-list">
        {filteredLessons.length > 0 ? (
          filteredLessons.map(lesson => (
            <div 
              className={`lesson-card ${lesson.status} ${expandedLesson === lesson.id ? 'expanded' : ''}`} 
              key={lesson.id}
            >
              <div 
                className="lesson-summary"
                onClick={() => setExpandedLesson(expandedLesson === lesson.id ? null : lesson.id)}
              >
                <div className="lesson-info">
                  <h3>{lesson.title}</h3>
                  <div className="meta-info">
                    <span className="subject-badge" data-subject={lesson.subject}>
                      {subjects.find(s => s.id === lesson.subject)?.name}
                    </span>
                    <span><FiCalendar /> {lesson.date}</span>
                    <span><FiClock /> {lesson.duration}</span>
                  </div>
                </div>
                <div className="lesson-status">
                  {lesson.status === 'completed' ? (
                    <span className="completed-badge">مكتمل</span>
                  ) : (
                    <span className="upcoming-badge">قادم</span>
                  )}
                  {expandedLesson === lesson.id ? <FiChevronUp /> : <FiChevronDown />}
                </div>
              </div>
              
              {expandedLesson === lesson.id && (
                <div className="lesson-details">
                  <div className="detail-section">
                    <h4>الأهداف التعليمية:</h4>
                    <p>{lesson.objectives}</p>
                  </div>
                  <div className="detail-section">
                    <h4>الموارد التعليمية:</h4>
                    <p>{lesson.resources}</p>
                  </div>
                  <div className="detail-section">
                    <h4>الواجب المنزلي:</h4>
                    <p>{lesson.homework}</p>
                  </div>
                  {lesson.status === 'completed' && (
                    <div className="detail-section">
                      <h4>الحضور: <span className="attendance">{lesson.attendance} / 35</span></h4>
                    </div>
                  )}
                  <div className="detail-section">
                    <h4>ملاحظات المدرس:</h4>
                    <p>{lesson.notes}</p>
                  </div>
                  <div className="lesson-buttons">
                    <button className="edit-btn">
                      <FiEdit2 /> تعديل
                    </button>
                    <button className="delete-btn">
                      <FiTrash2 /> حذف
                    </button>
                    {lesson.status === 'upcoming' && (
                      <button className="start-btn">
                        <FiEye /> بدء الدرس
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-lessons">
            <img src="/images/no-lessons.svg" alt="لا توجد دروس" />
            <h3>لا توجد دروس مطابقة للبحث</h3>
            <p>حاول تغيير كلمات البحث أو فلتر المواد</p>
          </div>
        )}
      </div>

      {/* Modal إضافة درس جديد */}
      {showAddModal && (
        <div className="add-lesson-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>إضافة درس جديد</h3>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>عنوان الدرس</label>
                <input 
                  type="text" 
                  value={newLesson.title}
                  onChange={(e) => setNewLesson({...newLesson, title: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>المادة الدراسية</label>
                <select
                  value={newLesson.subject}
                  onChange={(e) => setNewLesson({...newLesson, subject: e.target.value})}
                >
                  <option value="">اختر المادة</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.id}>{subject.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>تاريخ الدرس</label>
                  <input 
                    type="date" 
                    value={newLesson.date}
                    onChange={(e) => setNewLesson({...newLesson, date: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>مدة الدرس</label>
                  <input 
                    type="text" 
                    placeholder="مثال: 45 دقيقة"
                    value={newLesson.duration}
                    onChange={(e) => setNewLesson({...newLesson, duration: e.target.value})}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>الأهداف التعليمية</label>
                <textarea 
                  rows="3"
                  value={newLesson.objectives}
                  onChange={(e) => setNewLesson({...newLesson, objectives: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>الموارد التعليمية</label>
                <textarea 
                  rows="2"
                  placeholder="الكتاب، العروض التقديمية، الفيديوهات..."
                  value={newLesson.resources}
                  onChange={(e) => setNewLesson({...newLesson, resources: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>الواجب المنزلي</label>
                <textarea 
                  rows="2"
                  value={newLesson.homework}
                  onChange={(e) => setNewLesson({...newLesson, homework: e.target.value})}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowAddModal(false)}>
                إلغاء
              </button>
              <button className="confirm-btn" onClick={handleAddLesson}>
                حفظ الدرس
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageLessons;