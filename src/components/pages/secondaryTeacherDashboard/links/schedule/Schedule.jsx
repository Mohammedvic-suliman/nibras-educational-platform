import React, { useState } from 'react';
import {
  FiCalendar, FiClock, FiPlus, FiEdit2, FiTrash2,
  FiSearch, FiFilter, FiPrinter, FiDownload, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import './Schedule.scss';

const Schedule = () => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [newClass, setNewClass] = useState({
    subject: '',
    class: '',
    day: '',
    time: '',
    duration: '45',
    room: '',
    type: 'normal'
  });

  // بيانات المواد المتاحة
  const subjects = [
    { id: 'math', name: 'الرياضيات', color: '#4e79a7' },
    { id: 'physics', name: 'الفيزياء', color: '#e15759' },
    { id: 'arabic', name: 'اللغة العربية', color: '#59a14f' },
    { id: 'english', name: 'اللغة الإنجليزية', color: '#edc948' },
    { id: 'chemistry', name: 'الكيمياء', color: '#76b7b2' }
  ];

  // بيانات الفصول
  const classes = ['1A', '1B', '2A', '2B', '3A', '3B'];

  // أيام الأسبوع
  const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

  // أوقات الحصص
  const times = [
    '8:00 - 8:45',
    '8:45 - 9:30',
    '9:30 - 10:15',
    '10:15 - 11:00',
    '11:15 - 12:00',
    '12:00 - 12:45',
    '12:45 - 13:30'
  ];

  // بيانات الحصص (بيانات وهمية)
  const [scheduleData, setScheduleData] = useState([
    {
      id: 1,
      subject: 'math',
      class: '2A',
      day: 'الأحد',
      time: '8:00 - 8:45',
      duration: '45',
      room: 'B203',
      type: 'normal'
    },
    {
      id: 2,
      subject: 'physics',
      class: '3B',
      day: 'الأحد',
      time: '9:30 - 10:15',
      duration: '45',
      room: 'Lab1',
      type: 'lab'
    },
    {
      id: 3,
      subject: 'arabic',
      class: '1A',
      day: 'الإثنين',
      time: '8:45 - 9:30',
      duration: '45',
      room: 'A101',
      type: 'normal'
    },
    {
      id: 4,
      subject: 'english',
      class: '2B',
      day: 'الثلاثاء',
      time: '11:15 - 12:00',
      duration: '45',
      room: 'A205',
      type: 'normal'
    },
    {
      id: 5,
      subject: 'chemistry',
      class: '3A',
      day: 'الأربعاء',
      time: '10:15 - 11:00',
      duration: '45',
      room: 'Lab2',
      type: 'lab'
    },
    {
      id: 6,
      subject: 'math',
      class: '1B',
      day: 'الخميس',
      time: '8:00 - 8:45',
      duration: '45',
      room: 'B102',
      type: 'normal'
    }
  ]);

  // تغيير الأسبوع
  const changeWeek = (direction) => {
    const newDate = new Date(currentWeek);
    direction === 'next' 
      ? newDate.setDate(newDate.getDate() + 7)
      : newDate.setDate(newDate.getDate() - 7);
    setCurrentWeek(newDate);
  };

  // تصفية الحصص حسب البحث والمواد
  const filteredClasses = scheduleData.filter(cls => {
    const matchesSearch = subjects.find(s => s.id === cls.subject)?.name.includes(searchTerm) || 
                         cls.class.includes(searchTerm) || 
                         cls.room.includes(searchTerm);
    const matchesSubject = selectedSubject === 'all' || cls.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  // إضافة حصة جديدة
  const handleAddClass = () => {
    if (selectedClass) {
      // تعديل الحصة المحددة
      setScheduleData(scheduleData.map(cls => 
        cls.id === selectedClass.id ? { ...newClass, id: selectedClass.id } : cls
      ));
    } else {
      // إضافة حصة جديدة
      setScheduleData([...scheduleData, { ...newClass, id: Date.now() }]);
    }
    setShowAddModal(false);
    setSelectedClass(null);
    setNewClass({
      subject: '',
      class: '',
      day: '',
      time: '',
      duration: '45',
      room: '',
      type: 'normal'
    });
  };

  // حذف حصة
  const handleDeleteClass = (id) => {
    setScheduleData(scheduleData.filter(cls => cls.id !== id));
  };

  // بداية الأسبوع الحالي
  const getWeekStartDate = (date) => {
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff));
  };

  // نهاية الأسبوع الحالي
  const getWeekEndDate = (date) => {
    const start = getWeekStartDate(new Date(date));
    const end = new Date(start);
    end.setDate(start.getDate() + 4);
    return end;
  };

  // تنسيق التاريخ
  const formatDate = (date) => {
    return date.toLocaleDateString('ar-EG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // حساب تواريخ الأسبوع الحالي
  const startDate = getWeekStartDate(new Date(currentWeek));
  const endDate = getWeekEndDate(new Date(currentWeek));

  return (
    <div className="schedule-container">
      <div className="schedule-header">
        <h2><FiCalendar /> جدول الحصص الأسبوعي</h2>
        <div className="header-actions">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="ابحث عن حصة..." 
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
          <button 
            className="add-btn"
            onClick={() => setShowAddModal(true)}
          >
            <FiPlus /> إضافة حصة
          </button>
        </div>
      </div>

      <div className="week-navigation">
        <button className="nav-btn" onClick={() => changeWeek('prev')}>
          <FiChevronLeft /> الأسبوع السابق
        </button>
        <div className="week-range">
          {formatDate(startDate)} - {formatDate(endDate)}
        </div>
        <button className="nav-btn" onClick={() => changeWeek('next')}>
          الأسبوع القادم <FiChevronRight />
        </button>
      </div>

      <div className="schedule-actions">
        <button className="action-btn">
          <FiDownload /> تصدير الجدول
        </button>
        <button className="action-btn">
          <FiPrinter /> طباعة الجدول
        </button>
      </div>

      <div className="schedule-grid">
        <div className="grid-header">
          <div className="time-column">الوقت</div>
          {days.map(day => (
            <div key={day} className="day-header">{day}</div>
          ))}
        </div>

        <div className="grid-body">
          {times.map(time => (
            <div key={time} className="time-row">
              <div className="time-cell">{time}</div>
              {days.map(day => {
                const classItem = filteredClasses.find(cls => cls.day === day && cls.time === time);
                const subject = subjects.find(s => s.id === classItem?.subject);
                
                return (
                  <div 
                    key={`${day}-${time}`} 
                    className={`class-cell ${classItem ? 'occupied' : ''} ${classItem?.type}`}
                    onClick={() => {
                      if (classItem) {
                        setSelectedClass(classItem);
                        setNewClass(classItem);
                        setShowAddModal(true);
                      }
                    }}
                  >
                    {classItem && (
                      <div 
                        className="class-item" 
                        style={{ 
                          backgroundColor: subject?.color ? `${subject.color}20` : '', 
                          borderColor: subject?.color 
                        }}
                      >
                        <div className="class-subject">{subject?.name}</div>
                        <div className="class-details">
                          <span>{classItem.class}</span>
                          <span>{classItem.room}</span>
                        </div>
                        {classItem.type === 'lab' && <div className="class-type">عملي</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Modal إضافة/تعديل حصة */}
      {showAddModal && (
        <div className="add-class-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{selectedClass ? 'تعديل الحصة' : 'إضافة حصة جديدة'}</h3>
              <button className="close-btn" onClick={() => {
                setShowAddModal(false);
                setSelectedClass(null);
                setNewClass({
                  subject: '',
                  class: '',
                  day: '',
                  time: '',
                  duration: '45',
                  room: '',
                  type: 'normal'
                });
              }}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>المادة الدراسية</label>
                  <select
                    value={newClass.subject}
                    onChange={(e) => setNewClass({...newClass, subject: e.target.value})}
                  >
                    <option value="">اختر المادة</option>
                    {subjects.map(subject => (
                      <option key={subject.id} value={subject.id}>{subject.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>الفصل</label>
                  <select
                    value={newClass.class}
                    onChange={(e) => setNewClass({...newClass, class: e.target.value})}
                  >
                    <option value="">اختر الفصل</option>
                    {classes.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>اليوم</label>
                  <select
                    value={newClass.day}
                    onChange={(e) => setNewClass({...newClass, day: e.target.value})}
                  >
                    <option value="">اختر اليوم</option>
                    {days.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>الوقت</label>
                  <select
                    value={newClass.time}
                    onChange={(e) => setNewClass({...newClass, time: e.target.value})}
                  >
                    <option value="">اختر الوقت</option>
                    {times.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>مدة الحصة (دقيقة)</label>
                  <input
                    type="number"
                    value={newClass.duration}
                    onChange={(e) => setNewClass({...newClass, duration: e.target.value})}
                    min="30"
                    max="120"
                  />
                </div>
                <div className="form-group">
                  <label>القاعة</label>
                  <input
                    type="text"
                    value={newClass.room}
                    onChange={(e) => setNewClass({...newClass, room: e.target.value})}
                    placeholder="مثال: A101"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>نوع الحصة</label>
                <div className="type-options">
                  <label className={`type-option ${newClass.type === 'normal' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="classType"
                      value="normal"
                      checked={newClass.type === 'normal'}
                      onChange={() => setNewClass({...newClass, type: 'normal'})}
                    />
                    <span>عادية</span>
                  </label>
                  <label className={`type-option ${newClass.type === 'lab' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="classType"
                      value="lab"
                      checked={newClass.type === 'lab'}
                      onChange={() => setNewClass({...newClass, type: 'lab'})}
                    />
                    <span>عملية</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              {selectedClass && (
                <button 
                  className="delete-btn"
                  onClick={() => {
                    handleDeleteClass(selectedClass.id);
                    setShowAddModal(false);
                    setSelectedClass(null);
                  }}
                >
                  <FiTrash2 /> حذف الحصة
                </button>
              )}
              <button 
                className="cancel-btn"
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedClass(null);
                  setNewClass({
                    subject: '',
                    class: '',
                    day: '',
                    time: '',
                    duration: '45',
                    room: '',
                    type: 'normal'
                  });
                }}
              >
                إلغاء
              </button>
              <button 
                className="confirm-btn"
                onClick={handleAddClass}
                disabled={!newClass.subject || !newClass.class || !newClass.day || !newClass.time}
              >
                {selectedClass ? 'حفظ التعديلات' : 'إضافة الحصة'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;