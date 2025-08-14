import React, { useState, useEffect } from 'react';
import { FiCalendar, FiClock, FiBook, FiBookOpen, FiChevronDown, FiChevronUp, FiFilter, FiPrinter } from 'react-icons/fi';
import './Schedule.scss';

const Schedule = () => {
  const [activeTab, setActiveTab] = useState('classes');
  const [expandedDays, setExpandedDays] = useState({});
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [selectedWeek, setSelectedWeek] = useState(0);
  const [viewMode, setViewMode] = useState('daily'); // daily, weekly, monthly


  const students = [
    {
      id: 1,
      name: 'أحمد محمد',
      school: 'مدرسة النور الابتدائية',
      grade: 'الصف الرابع',
      image: 'https://randomuser.me/api/portraits/boys/1.jpg'
    },
    {
      id: 2,
      name: 'سارة محمد',
      school: 'مدرسة الأمل الثانوية',
      grade: 'الصف الأول ثانوي',
      image: 'https://randomuser.me/api/portraits/girls/1.jpg'
    }
  ];

  const schools = [
    { id: 1, name: 'مدرسة النور الابتدائية' },
    { id: 2, name: 'مدرسة الأمل الثانوية' }
  ];

  const classSchedule = [
    {
      day: 'الأحد',
      date: '2023-10-01',
      classes: [
        { time: '08:00 - 09:30', subject: 'الرياضيات', teacher: 'أ. علي', room: 'A12', type: 'حضوري' },
        { time: '10:00 - 11:30', subject: 'اللغة العربية', teacher: 'أ. محمد', room: 'B05', type: 'حضوري' },
        { time: '12:00 - 13:30', subject: 'العلوم', teacher: 'أ. سامي', room: 'المعمل 1', type: 'عملي' }
      ]
    },
    {
      day: 'الاثنين',
      date: '2023-10-02',
      classes: [
        { time: '08:00 - 09:30', subject: 'اللغة الإنجليزية', teacher: 'أ. جون', room: 'A10', type: 'حضوري' },
        { time: '10:00 - 11:30', subject: 'التربية الإسلامية', teacher: 'أ. خالد', room: 'B02', type: 'حضوري' }
      ]
    },
    {
      day: 'الثلاثاء',
      date: '2023-10-03',
      classes: [
        { time: '08:00 - 09:30', subject: 'الاجتماعيات', teacher: 'أ. ناصر', room: 'A15', type: 'حضوري' },
        { time: '10:00 - 11:30', subject: 'الحاسوب', teacher: 'أ. رامي', room: 'معمل الحاسوب', type: 'عملي' }
      ]
    }
  ];

  const examSchedule = [
    {
      date: '2023-10-10',
      subject: 'الرياضيات',
      time: '09:00 - 11:00',
      type: 'نصفي',
      room: 'القاعة الكبرى',
      importantNotes: 'يجب إحضار الآلة الحاسبة'
    },
    {
      date: '2023-10-15',
      subject: 'اللغة العربية',
      time: '09:00 - 11:00',
      type: 'نصفي',
      room: 'القاعة الكبرى',
      importantNotes: ''
    },
    {
      date: '2023-10-20',
      subject: 'العلوم',
      time: '09:00 - 11:00',
      type: 'نصفي',
      room: 'القاعة الكبرى',
      importantNotes: 'الجزء العملي سيكون يوم 2023-10-21'
    }
  ];

  const toggleDayExpansion = (day) => {
    setExpandedDays(prev => ({
      ...prev,
      [day]: !prev[day]
    }));
  };

  const handleStudentChange = (e) => {
    setSelectedStudent(e.target.value);
  };

  const handleSchoolChange = (e) => {
    setSelectedSchool(e.target.value);
  };

  const handleWeekChange = (direction) => {
    setSelectedWeek(prev => direction === 'next' ? prev + 1 : prev - 1);
  };

  useEffect(() => {
    
    if (students.length > 0 && !selectedStudent) {
      setSelectedStudent(students[0].id);
    }
  }, [students, selectedStudent]);

  return (
    <div className="schedule-container">
      <div className="schedule-header">
        <h2>
          <FiCalendar className="header-icon" />
          الجدول الدراسي
        </h2>
        
        <div className="controls">
          <div className="view-mode">
            <button 
              className={`view-btn ${viewMode === 'daily' ? 'active' : ''}`}
              onClick={() => setViewMode('daily')}
            >
              يومي
            </button>
            <button 
              className={`view-btn ${viewMode === 'weekly' ? 'active' : ''}`}
              onClick={() => setViewMode('weekly')}
            >
              أسبوعي
            </button>
            <button 
              className={`view-btn ${viewMode === 'monthly' ? 'active' : ''}`}
              onClick={() => setViewMode('monthly')}
            >
              شهري
            </button>
          </div>
          
          <div className="week-navigation">
            <button 
              className="nav-btn"
              onClick={() => handleWeekChange('prev')}
            >
              الأسبوع السابق
            </button>
            <span className="week-label">الأسبوع {selectedWeek + 1}</span>
            <button 
              className="nav-btn"
              onClick={() => handleWeekChange('next')}
            >
              الأسبوع التالي
            </button>
          </div>
          
          <button className="print-btn">
            <FiPrinter /> طباعة
          </button>
        </div>
      </div>

      <div className="student-selector">
        <div className="selector-group">
          <label htmlFor="student-select">اختر الطالب:</label>
          <select 
            id="student-select" 
            value={selectedStudent || ''}
            onChange={handleStudentChange}
          >
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.school}
              </option>
            ))}
          </select>
        </div>
        
        <div className="selector-group">
          <label htmlFor="school-select">اختر المدرسة:</label>
          <select 
            id="school-select" 
            value={selectedSchool || ''}
            onChange={handleSchoolChange}
          >
            <option value="">جميع المدارس</option>
            {schools.map(school => (
              <option key={school.id} value={school.id}>{school.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="schedule-tabs">
        <button 
          className={`tab-btn ${activeTab === 'classes' ? 'active' : ''}`}
          onClick={() => setActiveTab('classes')}
        >
          <FiBook className="tab-icon" />
          جدول الحصص
        </button>
        <button 
          className={`tab-btn ${activeTab === 'exams' ? 'active' : ''}`}
          onClick={() => setActiveTab('exams')}
        >
          <FiBookOpen className="tab-icon" />
          جدول الامتحانات
        </button>
      </div>

      <div className="schedule-content">
        {activeTab === 'classes' ? (
          <div className="classes-schedule">
            {classSchedule.map((daySchedule) => (
              <div key={daySchedule.day} className="day-schedule">
                <div 
                  className="day-header"
                  onClick={() => toggleDayExpansion(daySchedule.day)}
                >
                  <div className="day-title">
                    <h3>{daySchedule.day}</h3>
                    <span className="date">{daySchedule.date}</span>
                  </div>
                  <div className="day-toggle">
                    {expandedDays[daySchedule.day] ? <FiChevronUp /> : <FiChevronDown />}
                  </div>
                </div>
                
                {expandedDays[daySchedule.day] && (
                  <div className="classes-list">
                    {daySchedule.classes.map((cls, index) => (
                      <div key={index} className="class-item">
                        <div className="class-time">
                          <FiClock className="time-icon" />
                          {cls.time}
                        </div>
                        <div className="class-details">
                          <h4 className="subject">{cls.subject}</h4>
                          <div className="meta">
                            <span className="teacher">{cls.teacher}</span>
                            <span className="room">{cls.room}</span>
                            <span className={`type ${cls.type === 'عملي' ? 'lab' : ''}`}>
                              {cls.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="exams-schedule">
            <div className="exams-list">
              {examSchedule.map((exam, index) => (
                <div key={index} className="exam-item">
                  <div className="exam-date">
                    <div className="date-day">{new Date(exam.date).toLocaleDateString('ar-SA', { weekday: 'long' })}</div>
                    <div className="date-num">{new Date(exam.date).getDate()}</div>
                    <div className="date-month">{new Date(exam.date).toLocaleDateString('ar-SA', { month: 'long' })}</div>
                  </div>
                  <div className="exam-details">
                    <h4 className="subject">{exam.subject}</h4>
                    <div className="exam-meta">
                      <div className="meta-item">
                        <span className="meta-label">الوقت:</span>
                        <span className="meta-value">{exam.time}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">نوع الامتحان:</span>
                        <span className="meta-value">{exam.type}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">القاعة:</span>
                        <span className="meta-value">{exam.room}</span>
                      </div>
                    </div>
                    {exam.importantNotes && (
                      <div className="important-notes">
                        <span className="notes-label">ملاحظات هامة:</span>
                        <p>{exam.importantNotes}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Schedule;