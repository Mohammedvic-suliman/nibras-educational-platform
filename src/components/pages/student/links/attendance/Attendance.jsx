import React, { useState, useEffect } from 'react';
import { 
  FiCalendar, FiCheckCircle, FiClock, 
  FiUser, FiLogIn, FiLogOut, FiSearch,
  FiFilter, FiDownload, FiBarChart2,
  FiHash, FiChevronDown, FiPrinter
} from 'react-icons/fi';
import { FaFingerprint, FaChalkboardTeacher } from 'react-icons/fa';
import { MdToday, MdDateRange, MdClass } from 'react-icons/md';
import { BiUserPin, BiCalendar } from 'react-icons/bi';
import AttendanceChart from './AttendanceChart';
import './Attendance.scss';

const Attendance = () => {
  // حالات المكون
  const [activeTab, setActiveTab] = useState('today');
  const [authMethod, setAuthMethod] = useState('fingerprint');
  const [studentCode, setStudentCode] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const [selectedClass, setSelectedClass] = useState('الصف الأول الثانوي أ');
  
  // بيانات الفصول
  const classes = [
    'الصف الأول الثانوي أ',
    'الصف الأول الثانوي ب',
    'الصف الثاني الثانوي أ',
    'الصف الثاني الثانوي ب',
    'الصف الثالث الثانوي أ',
    'الصف الثالث الثانوي ب'
  ];

  // بيانات الحضور
  const [attendanceData, setAttendanceData] = useState({
    today: generateTodayData(),
    history: generateHistoryData()
  });

  // إنشاء بيانات اليوم
  function generateTodayData() {
    return [
      {
        id: 1,
        studentId: 'S-2023-001',
        name: 'أحمد محمد',
        class: 'الصف الأول الثانوي أ',
        checkIn: '07:45',
        checkOut: '13:30',
        status: 'present',
        late: false,
        teacher: 'أ. علي حسن'
      },
      // ... بيانات إضافية
    ];
  }

  // إنشاء بيانات تاريخية
  function generateHistoryData() {
    return [
      {
        id: 101,
        studentId: 'S-2023-001',
        name: 'أحمد محمد',
        class: 'الصف الأول الثانوي أ',
        checkIn: '07:50',
        checkOut: '13:25',
        status: 'present',
        date: '2023-10-15',
        teacher: 'أ. علي حسن'
      },
      // ... بيانات إضافية
    ];
  }

  // تسجيل الحضور
  const handleCheckIn = (method) => {
    if (method === 'code' && !studentCode) {
      alert('الرجاء إدخال الرقم الأكاديمي للطالب');
      return;
    }

    const newRecord = {
      id: Date.now(),
      studentId: method === 'code' ? studentCode : 'FP-' + Math.floor(Math.random() * 10000),
      name: 'طالب جديد',
      class: selectedClass,
      checkIn: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      checkOut: '-',
      status: 'present',
      late: false,
      teacher: 'أ. ' + ['علي حسن', 'محمد أحمد', 'سارة خالد'][Math.floor(Math.random() * 3)]
    };

    setAttendanceData(prev => ({
      ...prev,
      today: [newRecord, ...prev.today]
    }));

    setShowScanner(false);
    setStudentCode('');
  };

  // تصدير البيانات
  const exportData = () => {
    const dataStr = JSON.stringify(filteredRecords, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `حضور-طلاب-${selectedClass}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // طباعة البيانات
  const printData = () => {
    window.print();
  };

  // تصفية البيانات
  const filteredRecords = attendanceData[activeTab].filter(record => 
    record.class === selectedClass
  );

  // إحصائيات الحضور
  const attendanceStats = {
    present: filteredRecords.filter(r => r.status === 'present').length,
    absent: filteredRecords.filter(r => r.status === 'absent').length,
    late: filteredRecords.filter(r => r.late).length,
    total: filteredRecords.length
  };

  return (
    <div className="attendance-dashboard">
      {/* شريط العنوان */}
      <div className="dashboard-header">
        <div className="header-title">
          <FaChalkboardTeacher className="header-icon" />
          <h1>نظام الحضور والانصراف - المرحلة الثانوية</h1>
        </div>
        <div className="class-selector">
          <MdClass className="selector-icon" />
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {classes.map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>
      </div>

      {/* شريط التحكم */}
      <div className="control-panel">
        <div className="tabs">
          <button 
            className={`tab-btn ${activeTab === 'today' ? 'active' : ''}`}
            onClick={() => setActiveTab('today')}
          >
            <MdToday /> حضور اليوم
          </button>
          <button 
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <MdDateRange /> السجل التاريخي
          </button>
        </div>

        <div className="actions">
          <button 
            className="action-btn primary"
            onClick={() => setShowScanner(true)}
          >
            <FaFingerprint /> تسجيل حضور
          </button>
          <div className="action-group">
            <button className="action-btn" onClick={exportData}>
              <FiDownload /> تصدير
            </button>
            <button className="action-btn" onClick={printData}>
              <FiPrinter /> طباعة
            </button>
          </div>
        </div>
      </div>

      {/* إحصائيات سريعة */}
      <div className="quick-stats">
        <div className="stat-card">
          <div className="stat-icon total">
            <BiUserPin />
          </div>
          <div className="stat-info">
            <h3>إجمالي الطلاب</h3>
            <p>{attendanceStats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon present">
            <FiCheckCircle />
          </div>
          <div className="stat-info">
            <h3>الحضور</h3>
            <p>{attendanceStats.present} <span>({attendanceStats.total > 0 ? Math.round((attendanceStats.present / attendanceStats.total) * 100) : 0}%)</span></p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon late">
            <FiClock />
          </div>
          <div className="stat-info">
            <h3>المتأخرين</h3>
            <p>{attendanceStats.late}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon absent">
            <FiUser />
          </div>
          <div className="stat-info">
            <h3>الغياب</h3>
            <p>{attendanceStats.absent}</p>
          </div>
        </div>
      </div>

      {/* نافذة تسجيل الحضور */}
      {showScanner && (
        <div className="attendance-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>تسجيل حضور الطالب</h2>
              <button 
                className="close-btn"
                onClick={() => setShowScanner(false)}
              >
                &times;
              </button>
            </div>

            <div className="auth-tabs">
              <button
                className={`auth-tab ${authMethod === 'fingerprint' ? 'active' : ''}`}
                onClick={() => setAuthMethod('fingerprint')}
              >
                <FaFingerprint /> البصمة
              </button>
              <button
                className={`auth-tab ${authMethod === 'code' ? 'active' : ''}`}
                onClick={() => setAuthMethod('code')}
              >
                <FiHash /> الرقم الأكاديمي
              </button>
            </div>

            <div className="auth-content">
              {authMethod === 'code' ? (
                <div className="code-auth">
                  <div className="input-group">
                    <label>الرقم الأكاديمي:</label>
                    <input
                      type="text"
                      value={studentCode}
                      onChange={(e) => setStudentCode(e.target.value)}
                      placeholder="أدخل الرقم الأكاديمي"
                    />
                  </div>
                  <div className="modal-actions">
                    <button 
                      className="submit-btn"
                      onClick={() => handleCheckIn('code')}
                    >
                      <FiLogIn /> تأكيد الحضور
                    </button>
                  </div>
                </div>
              ) : (
                <div className="fingerprint-auth">
                  <div className="scanner-animation">
                    <FaFingerprint className="fingerprint-icon" />
                    <div className="scanning-effect"></div>
                  </div>
                  <p>يرجى وضع الإصبع على قارئ البصمة</p>
                  <button 
                    className="alternative-btn"
                    onClick={() => setAuthMethod('code')}
                  >
                    استخدام الرقم الأكاديمي بدلاً من ذلك
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* محتوى رئيسي */}
      <div className="main-content">
        {/* جدول الحضور */}
        <div className="attendance-table-container">
          <div className="table-header">
            <h2>
              <FiCalendar /> {activeTab === 'today' ? 'حضور اليوم' : 'السجل التاريخي'}
              <span className="class-name">{selectedClass}</span>
            </h2>
            <div className="table-actions">
              <div className="search-box">
                <FiSearch />
                <input type="text" placeholder="ابحث عن طالب..." />
              </div>
            </div>
          </div>

          <div className="responsive-table">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>الرقم الأكاديمي</th>
                  <th>اسم الطالب</th>
                  <th>وقت الدخول</th>
                  <th>وقت الخروج</th>
                  <th>الحالة</th>
                  <th>المعلم</th>
                  {activeTab === 'history' && <th>التاريخ</th>}
                </tr>
              </thead>
              <tbody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record, index) => (
                    <tr key={record.id} className={record.status}>
                      <td>{index + 1}</td>
                      <td>{record.studentId}</td>
                      <td>{record.name}</td>
                      <td>
                        <span className="time-badge">
                          <FiLogIn /> {record.checkIn}
                        </span>
                      </td>
                      <td>
                        {record.checkOut !== '-' ? (
                          <span className="time-badge">
                            <FiLogOut /> {record.checkOut}
                          </span>
                        ) : '-'}
                      </td>
                      <td>
                        <span className={`status-badge ${record.status} ${record.late ? 'late' : ''}`}>
                          {record.status === 'present' ? (
                            record.late ? 'متأخر' : 'حاضر'
                          ) : 'غائب'}
                        </span>
                      </td>
                      <td>{record.teacher}</td>
                      {activeTab === 'history' && <td>{record.date}</td>}
                    </tr>
                  ))
                ) : (
                  <tr className="no-records">
                    <td colSpan={activeTab === 'today' ? 7 : 8}>
                      لا توجد سجلات متاحة للعرض
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* الرسوم البيانية */}
        <div className="charts-section">
          <div className="chart-card">
            <div className="chart-header">
              <h3><FiBarChart2 /> إحصائيات الحضور</h3>
              <div className="time-filter">
                <BiCalendar />
                <select>
                  <option>هذا الأسبوع</option>
                  <option>هذا الشهر</option>
                  <option>هذا الفصل</option>
                </select>
              </div>
            </div>
            <AttendanceChart data={filteredRecords} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;