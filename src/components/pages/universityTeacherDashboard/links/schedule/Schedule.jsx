import React, { useState, useEffect } from 'react';
import { 
  FiCalendar, FiClock, FiBook, FiUser, 
  FiMapPin, FiPlus, FiFilter, FiChevronDown,
  FiBell, FiEdit2, FiTrash2, FiDownload,
  FiAlertCircle, FiCheckCircle, FiSliders
} from 'react-icons/fi';
import "./Schedule.scss";
import { MdQuiz, MdAssignment, MdEvent } from 'react-icons/md';
import { BsGraphUp, BsThreeDotsVertical } from 'react-icons/bs';
import { TbChartPie } from 'react-icons/tb';

const Schedule = () => {
  // حالة التطبيق
  const [activeView, setActiveView] = useState('weekly');
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all',
    importance: 'all',
    course: 'all'
  });

  // بيانات نموذجية
  useEffect(() => {
    const sampleEvents = [
      {
        id: 1,
        title: "محاضرة هندسة البرمجيات",
        type: "lecture",
        course: "CS401",
        date: "2023-11-20",
        time: "10:00-12:00",
        location: "قاعة 302",
        instructor: "د. أحمد محمد",
        color: "#7E57C2",
        importance: "normal"
      },
      {
        id: 2,
        title: "امتحان منتصف الفصل",
        type: "exam",
        course: "CS402",
        date: "2023-11-22",
        time: "09:00-11:00",
        location: "قاعة 401",
        instructor: "د. سامي علي",
        color: "#42A5F5",
        importance: "high"
      },
      {
        id: 3,
        title: "تسليم مشروع التخرج",
        type: "assignment",
        course: "CS403",
        date: "2023-11-25",
        time: "23:59",
        location: "نظام التعلم",
        instructor: "د. نورا أحمد",
        color: "#66BB6A",
        importance: "high"
      }
    ];
    
    setEvents(sampleEvents);
  }, []);

  // معالجة تغيير الأسبوع
  const changeWeek = (direction) => {
    const newDate = new Date(currentWeek);
    direction === 'next' 
      ? newDate.setDate(newDate.getDate() + 7)
      : newDate.setDate(newDate.getDate() - 7);
    setCurrentWeek(newDate);
  };

  // إنشاء الجدول الأسبوعي
  const generateWeekDays = () => {
    const days = [];
    const startOfWeek = new Date(currentWeek);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    
    for (let i = 0; i < 5; i++) {
      const day = new Date(startOfWeek);
      day.setDate(day.getDate() + i);
      
      days.push({
        name: day.toLocaleDateString('ar-SA', { weekday: 'long' }),
        date: day.toISOString().split('T')[0],
        shortDate: day.toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' })
      });
    }
    
    return days;
  };

  // تصفية الأحداث
  const filteredEvents = events.filter(event => {
    return (
      (filters.type === 'all' || event.type === filters.type) &&
      (filters.importance === 'all' || event.importance === filters.importance) &&
      (filters.course === 'all' || event.course === filters.course)
    );
  });

  return (
    <div className="academic-schedule">
      {/* شريط التحكم العلوي */}
      <div className="control-bar">
        <div className="view-switcher">
          <button 
            className={`view-btn ${activeView === 'weekly' ? 'active' : ''}`}
            onClick={() => setActiveView('weekly')}
          >
            <FiCalendar /> الجدول الأسبوعي
          </button>
          <button 
            className={`view-btn ${activeView === 'exams' ? 'active' : ''}`}
            onClick={() => setActiveView('exams')}
          >
            <MdQuiz /> الاختبارات
          </button>
          <button 
            className={`view-btn ${activeView === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveView('tasks')}
          >
            <MdAssignment /> المهام
          </button>
          <button 
            className={`view-btn ${activeView === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveView('analytics')}
          >
            <TbChartPie /> التحليلات
          </button>
        </div>
        
        <div className="actions">
          <button 
            className="primary-btn"
            onClick={() => setShowEventModal(true)}
          >
            <FiPlus /> إضافة حدث
          </button>
          <button className="icon-btn">
            <FiDownload />
          </button>
          <button className="icon-btn">
            <FiSliders />
          </button>
        </div>
      </div>

      {/* شريط الفلاتر */}
      <div className="filter-bar">
        <div className="filter-group">
          <label>النوع:</label>
          <select 
            value={filters.type}
            onChange={(e) => setFilters({...filters, type: e.target.value})}
          >
            <option value="all">الكل</option>
            <option value="lecture">محاضرات</option>
            <option value="exam">اختبارات</option>
            <option value="assignment">مهام</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>الأهمية:</label>
          <select 
            value={filters.importance}
            onChange={(e) => setFilters({...filters, importance: e.target.value})}
          >
            <option value="all">الكل</option>
            <option value="high">عالي</option>
            <option value="normal">عادي</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>المقرر:</label>
          <select 
            value={filters.course}
            onChange={(e) => setFilters({...filters, course: e.target.value})}
          >
            <option value="all">الكل</option>
            <option value="CS401">هندسة البرمجيات</option>
            <option value="CS402">قواعد البيانات</option>
            <option value="CS403">الذكاء الاصطناعي</option>
          </select>
        </div>
        
        <div className="week-navigation">
          <button onClick={() => changeWeek('prev')}>
            الأسبوع السابق
          </button>
          <span className="current-week">
            {currentWeek.toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <button onClick={() => changeWeek('next')}>
            الأسبوع القادم
          </button>
        </div>
      </div>

      {/* محتوى الجدول */}
      <div className="schedule-content">
        {activeView === 'weekly' && (
          <div className="weekly-view">
            <div className="week-header">
              {generateWeekDays().map((day, index) => (
                <div key={index} className="day-header">
                  <div className="day-name">{day.name}</div>
                  <div className="day-date">{day.shortDate}</div>
                </div>
              ))}
            </div>
            
            <div className="week-grid">
              {generateWeekDays().map((day, dayIndex) => (
                <div key={dayIndex} className="day-column">
                  {filteredEvents
                    .filter(event => event.date === day.date)
                    .map((event, eventIndex) => (
                      <div 
                        key={eventIndex} 
                        className={`event-card ${event.type} ${event.importance}`}
                        style={{ borderRight: `3px solid ${event.color}` }}
                      >
                        <div className="event-time">
                          {event.time.split('-')[0]}
                        </div>
                        <div className="event-main">
                          <h4>{event.title}</h4>
                          <div className="event-meta">
                            <span><FiUser /> {event.instructor}</span>
                            <span><FiMapPin /> {event.location}</span>
                          </div>
                        </div>
                        <div className="event-actions">
                          <button className="action-btn">
                            <FiBell size={16} />
                          </button>
                          <button className="action-btn">
                            <BsThreeDotsVertical size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'exams' && (
          <div className="exams-view">
            <div className="cards-grid">
              {filteredEvents
                .filter(event => event.type === 'exam')
                .map((exam, index) => (
                  <div 
                    key={index} 
                    className="exam-card"
                    style={{ borderTop: `4px solid ${exam.color}` }}
                  >
                    <div className="exam-header">
                      <div className="exam-title">
                        <h4>{exam.title}</h4>
                        <span className="exam-course">{exam.course}</span>
                      </div>
                      {exam.importance === 'high' && (
                        <FiAlertCircle className="important-icon" />
                      )}
                    </div>
                    
                    <div className="exam-details">
                      <div className="detail-row">
                        <FiCalendar />
                        <span>
                          {new Date(exam.date).toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </span>
                      </div>
                      <div className="detail-row">
                        <FiClock />
                        <span>{exam.time}</span>
                      </div>
                      <div className="detail-row">
                        <FiMapPin />
                        <span>{exam.location}</span>
                      </div>
                      <div className="detail-row">
                        <FiUser />
                        <span>{exam.instructor}</span>
                      </div>
                    </div>
                    
                    <div className="exam-actions">
                      <button className="action-btn">
                        <FiEdit2 /> تعديل
                      </button>
                      <button className="action-btn">
                        <FiBell /> تنبيه
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeView === 'tasks' && (
          <div className="tasks-view">
            <div className="tasks-list">
              {filteredEvents
                .filter(event => event.type === 'assignment')
                .map((task, index) => (
                  <div key={index} className="task-item">
                    <div className="task-checkbox">
                      <div className="checkbox"></div>
                    </div>
                    <div className="task-main">
                      <div className="task-header">
                        <h4>{task.title}</h4>
                        <span className="task-course" style={{ color: task.color }}>
                          {task.course}
                        </span>
                      </div>
                      <div className="task-details">
                        <span className="task-date">
                          <FiCalendar /> {new Date(task.date).toLocaleDateString('ar-SA')}
                        </span>
                        <span className="task-time">
                          <FiClock /> {task.time}
                        </span>
                      </div>
                    </div>
                    <div className="task-actions">
                      <button className="action-btn">
                        <FiCheckCircle />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeView === 'analytics' && (
          <div className="analytics-view">
            <div className="stats-cards">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(126, 87, 194, 0.1)' }}>
                  <FiCalendar color="#7E57C2" />
                </div>
                <div className="stat-info">
                  <h4>24</h4>
                  <p>محاضرة هذا الأسبوع</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(66, 165, 245, 0.1)' }}>
                  <MdQuiz color="#42A5F5" />
                </div>
                <div className="stat-info">
                  <h4>3</h4>
                  <p>اختبارات قادمة</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(102, 187, 106, 0.1)' }}>
                  <MdAssignment color="#66BB6A" />
                </div>
                <div className="stat-info">
                  <h4>7</h4>
                  <p>مهام للتقييم</p>
                </div>
              </div>
            </div>
            
            <div className="charts-container">
              <div className="chart-card">
                <h4>توزيع المحاضرات</h4>
                <div className="chart-placeholder">
                  [رسم بياني دائري]
                </div>
              </div>
              
              <div className="chart-card">
                <h4>الجدول الزمني</h4>
                <div className="chart-placeholder">
                  [رسم بياني شريطي]
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* نافذة إضافة حدث جديد */}
      {showEventModal && (
        <div className="modal-overlay">
          <div className="event-modal">
            <div className="modal-header">
              <h3>إضافة حدث جديد</h3>
              <button 
                className="close-btn"
                onClick={() => setShowEventModal(false)}
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              <div className="form-group">
                <label>نوع الحدث</label>
                <div className="type-selector">
                  <button className={`type-btn ${filters.type === 'lecture' ? 'active' : ''}`}>
                    <FiCalendar /> محاضرة
                  </button>
                  <button className={`type-btn ${filters.type === 'exam' ? 'active' : ''}`}>
                    <MdQuiz /> اختبار
                  </button>
                  <button className={`type-btn ${filters.type === 'assignment' ? 'active' : ''}`}>
                    <MdAssignment /> مهمة
                  </button>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>عنوان الحدث</label>
                  <input type="text" placeholder="أدخل عنوان الحدث" />
                </div>
                
                <div className="form-group">
                  <label>المقرر الدراسي</label>
                  <select>
                    <option>اختر المقرر</option>
                    <option>هندسة البرمجيات (CS401)</option>
                    <option>قواعد البيانات (CS402)</option>
                    <option>الذكاء الاصطناعي (CS403)</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>التاريخ</label>
                  <input type="date" />
                </div>
                
                <div className="form-group">
                  <label>الوقت</label>
                  <input type="time" />
                </div>
              </div>
              
              <div className="form-group">
                <label>المكان</label>
                <input type="text" placeholder="أدخل مكان الحدث" />
              </div>
              
              <div className="form-group">
                <label>الأهمية</label>
                <div className="importance-selector">
                  <button className="importance-btn low">عادي</button>
                  <button className="importance-btn high">عالي</button>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="cancel-btn">إلغاء</button>
              <button className="save-btn">حفظ الحدث</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;