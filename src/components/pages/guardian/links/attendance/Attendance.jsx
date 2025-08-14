import React, { useState, useEffect } from 'react';
import { 
  FiCalendar, FiClock, FiUser, FiAlertTriangle, 
  FiCheck, FiX, FiFilter, FiChevronDown, 
  FiChevronUp, FiPrinter, FiDownload, 
  FiBarChart2, FiTrendingUp, FiTrendingDown 
} from 'react-icons/fi';
import './Attendance.scss';

const Attendance = () => {
  const [activeTab, setActiveTab] = useState('daily');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [timeRange, setTimeRange] = useState('thisMonth');
  const [expandedDays, setExpandedDays] = useState({});
  const [attendanceData, setAttendanceData] = useState([]);
  const [stats, setStats] = useState({});
  const [alerts, setAlerts] = useState([]);

 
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

 
  useEffect(() => {
    
    const sampleAttendance = [
      {
        id: 1,
        studentId: 1,
        schoolId: 1,
        date: '2023-10-01',
        status: 'present',
        checkIn: '07:45',
        checkOut: '14:00',
        notes: ''
      },
      {
        id: 2,
        studentId: 1,
        schoolId: 1,
        date: '2023-10-02',
        status: 'absent',
        checkIn: '',
        checkOut: '',
        notes: 'غياب بدون إذن'
      },
      {
        id: 3,
        studentId: 1,
        schoolId: 1,
        date: '2023-10-03',
        status: 'late',
        checkIn: '08:30',
        checkOut: '14:00',
        notes: 'تأخير 30 دقيقة'
      },
      {
        id: 4,
        studentId: 2,
        schoolId: 2,
        date: '2023-10-01',
        status: 'present',
        checkIn: '07:50',
        checkOut: '14:30',
        notes: ''
      },
      {
        id: 5,
        studentId: 2,
        schoolId: 2,
        date: '2023-10-02',
        status: 'present',
        checkIn: '07:55',
        checkOut: '14:25',
        notes: ''
      },
      {
        id: 6,
        studentId: 2,
        schoolId: 2,
        date: '2023-10-03',
        status: 'early',
        checkIn: '07:50',
        checkOut: '13:00',
        notes: 'انصراف مبكر - موعد طبيب'
      }
    ];

    
    const sampleStats = {
      totalDays: 20,
      presentDays: 18,
      absentDays: 2,
      lateDays: 3,
      attendanceRate: 90,
      trend: 'up' 
    };

   
    const sampleAlerts = [
      {
        id: 1,
        studentId: 1,
        schoolId: 1,
        type: 'absent',
        date: '2023-10-02',
        message: 'غياب غير مبرر يوم الأحد الموافق 2023-10-02',
        resolved: false
      },
      {
        id: 2,
        studentId: 1,
        schoolId: 1,
        type: 'late',
        date: '2023-10-03',
        message: 'تأخير 30 دقيقة يوم الإثنين الموافق 2023-10-03',
        resolved: true
      },
      {
        id: 3,
        studentId: 2,
        schoolId: 2,
        type: 'early',
        date: '2023-10-03',
        message: 'انصراف مبكر يوم الإثنين الموافق 2023-10-03',
        resolved: false
      }
    ];

    setAttendanceData(sampleAttendance);
    setStats(sampleStats);
    setAlerts(sampleAlerts);
  }, []);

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

  const handleTimeRangeChange = (e) => {
    setTimeRange(e.target.value);
  };

  const markAlertAsResolved = (id) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, resolved: true } : alert
    ));
  };

  const filteredAttendance = attendanceData.filter(record => {
    if (selectedStudent && record.studentId !== parseInt(selectedStudent)) return false;
    if (selectedSchool && record.schoolId !== parseInt(selectedSchool)) return false;
    return true;
  });

  const filteredAlerts = alerts.filter(alert => {
    if (selectedStudent && alert.studentId !== parseInt(selectedStudent)) return false;
    if (selectedSchool && alert.schoolId !== parseInt(selectedSchool)) return false;
    if (timeRange === 'unresolved' && alert.resolved) return false;
    return true;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <FiCheck className="status-icon present" />;
      case 'absent':
        return <FiX className="status-icon absent" />;
      case 'late':
        return <FiClock className="status-icon late" />;
      case 'early':
        return <FiClock className="status-icon early" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'حاضر';
      case 'absent':
        return 'غائب';
      case 'late':
        return 'متأخر';
      case 'early':
        return 'انصراف مبكر';
      default:
        return '';
    }
  };

  return (
    <div className="attendance-container">
      <div className="attendance-header">
        <h2>
          <FiCalendar className="header-icon" />
          الحضور والانضباط
        </h2>
        
        <div className="header-actions">
          <button className="print-btn">
            <FiPrinter /> طباعة التقرير
          </button>
          <button className="download-btn">
            <FiDownload /> تصدير البيانات
          </button>
        </div>
      </div>

      <div className="attendance-filters">
        <div className="filter-group">
          <label htmlFor="student-filter">الطالب:</label>
          <select 
            id="student-filter" 
            value={selectedStudent || ''}
            onChange={handleStudentChange}
          >
            <option value="">جميع الطلاب</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.school}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="school-filter">المدرسة:</label>
          <select 
            id="school-filter" 
            value={selectedSchool || ''}
            onChange={handleSchoolChange}
          >
            <option value="">جميع المدارس</option>
            {schools.map(school => (
              <option key={school.id} value={school.id}>{school.name}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="time-filter">الفترة:</label>
          <select 
            id="time-filter" 
            value={timeRange}
            onChange={handleTimeRangeChange}
          >
            <option value="thisWeek">هذا الأسبوع</option>
            <option value="thisMonth">هذا الشهر</option>
            <option value="lastMonth">الشهر الماضي</option>
            <option value="unresolved">غير محلولة فقط</option>
          </select>
        </div>
      </div>

      <div className="attendance-tabs">
        <button 
          className={`tab-btn ${activeTab === 'daily' ? 'active' : ''}`}
          onClick={() => setActiveTab('daily')}
        >
          <FiCalendar className="tab-icon" />
          السجل اليومي
        </button>
        <button 
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          <FiBarChart2 className="tab-icon" />
          الإحصائيات
        </button>
        <button 
          className={`tab-btn ${activeTab === 'alerts' ? 'active' : ''}`}
          onClick={() => setActiveTab('alerts')}
        >
          <FiAlertTriangle className="tab-icon" />
          التنبيهات
        </button>
      </div>

      <div className="attendance-content">
        {activeTab === 'daily' ? (
          <div className="daily-attendance">
            {filteredAttendance.length === 0 ? (
              <div className="empty-state">
                <FiCalendar className="empty-icon" />
                <p>لا توجد بيانات حضور لعرضها</p>
              </div>
            ) : (
              filteredAttendance.map(record => {
                const student = students.find(s => s.id === record.studentId);
                const school = schools.find(s => s.id === record.schoolId);
                
                return (
                  <div 
                    key={record.id} 
                    className={`attendance-day ${record.status === 'absent' ? 'absent' : ''} ${record.status === 'late' ? 'late' : ''} ${record.status === 'early' ? 'early' : ''}`}
                  >
                    <div 
                      className="day-header"
                      onClick={() => toggleDayExpansion(record.date)}
                    >
                      <div className="day-meta">
                        <div className="status-indicator">
                          {getStatusIcon(record.status)}
                        </div>
                        <div className="day-info">
                          <h4>{formatDate(record.date)}</h4>
                          <div className="day-details">
                            {student && (
                              <span className="student-info">
                                <FiUser size={12} /> {student.name}
                              </span>
                            )}
                            {school && (
                              <span className="school-info">
                                <FiUser size={12} /> {school.name}
                              </span>
                            )}
                            <span className="status-info">
                              {getStatusText(record.status)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="expand-toggle">
                        {expandedDays[record.date] ? <FiChevronUp /> : <FiChevronDown />}
                      </div>
                    </div>
                    
                    {expandedDays[record.date] && (
                      <div className="day-details-expanded">
                        <div className="details-grid">
                          <div className="detail-item">
                            <span className="detail-label">الحالة:</span>
                            <span className={`detail-value status ${record.status}`}>
                              {getStatusText(record.status)}
                            </span>
                          </div>
                          
                          {record.checkIn && (
                            <div className="detail-item">
                              <span className="detail-label">وقت الدخول:</span>
                              <span className="detail-value">{record.checkIn}</span>
                            </div>
                          )}
                          
                          {record.checkOut && (
                            <div className="detail-item">
                              <span className="detail-label">وقت الخروج:</span>
                              <span className="detail-value">{record.checkOut}</span>
                            </div>
                          )}
                          
                          {record.notes && (
                            <div className="detail-item full-width">
                              <span className="detail-label">ملاحظات:</span>
                              <span className="detail-value">{record.notes}</span>
                            </div>
                          )}
                        </div>
                        
                        {record.status === 'absent' && (
                          <div className="absence-actions">
                            <button className="justify-btn">
                              تقديم مبرر غياب
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : activeTab === 'stats' ? (
          <div className="stats-container">
            {selectedStudent ? (
              <>
                <div className="stats-summary">
                  <div className="stat-card">
                    <div className="stat-value">{stats.attendanceRate}%</div>
                    <div className="stat-label">نسبة الحضور</div>
                    <div className={`stat-trend ${stats.trend}`}>
                      {stats.trend === 'up' ? (
                        <FiTrendingUp />
                      ) : stats.trend === 'down' ? (
                        <FiTrendingDown />
                      ) : null}
                    </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-value">{stats.presentDays}</div>
                    <div className="stat-label">أيام حضور</div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-value">{stats.absentDays}</div>
                    <div className="stat-label">أيام غياب</div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-value">{stats.lateDays}</div>
                    <div className="stat-label">أيام تأخير</div>
                  </div>
                </div>
                
                <div className="attendance-chart">
                  <div className="chart-placeholder">
                    <p>رسم بياني يظهر نسبة الحضور على مدار الشهر</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <FiUser className="empty-icon" />
                <p>يرجى اختيار طالب لعرض الإحصائيات</p>
              </div>
            )}
          </div>
        ) : (
          <div className="alerts-container">
            {filteredAlerts.length === 0 ? (
              <div className="empty-state">
                <FiAlertTriangle className="empty-icon" />
                <p>لا توجد تنبيهات لعرضها</p>
              </div>
            ) : (
              filteredAlerts.map(alert => {
                const student = students.find(s => s.id === alert.studentId);
                const school = schools.find(s => s.id === alert.schoolId);
                
                return (
                  <div 
                    key={alert.id} 
                    className={`alert-item ${alert.type} ${alert.resolved ? 'resolved' : ''}`}
                  >
                    <div className="alert-icon">
                      <FiAlertTriangle />
                    </div>
                    <div className="alert-content">
                      <div className="alert-header">
                        <h4>{alert.message}</h4>
                        <span className="alert-date">{formatDate(alert.date)}</span>
                      </div>
                      <div className="alert-details">
                        {student && (
                          <span className="student-info">
                            <FiUser size={12} /> {student.name}
                          </span>
                        )}
                        {school && (
                          <span className="school-info">
                            <FiUser size={12} /> {school.name}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="alert-actions">
                      {!alert.resolved && (
                        <button 
                          className="resolve-btn"
                          onClick={() => markAlertAsResolved(alert.id)}
                        >
                          تم الحل
                        </button>
                      )}
                      {alert.resolved && (
                        <span className="resolved-label">تم الحل</span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendance;