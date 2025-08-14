import React, { useState, useEffect } from 'react';
import { 
  FaUserCheck, FaUserTimes, FaClock, FaSearch, 
  FaFilter, FaDownload, FaPrint, FaUsers,
  FaChartBar, FaChartPie, FaChartLine, FaIdCardAlt,FaBarcode
} from 'react-icons/fa';
import {  BsThreeDotsVertical } from 'react-icons/bs';
import './Attendance.scss';

const Attendance = () => {
  // بيانات المثال
  const [activeTab, setActiveTab] = useState('attendance');
  const [selectedSubject, setSelectedSubject] = useState('math');
  const [selectedClass, setSelectedClass] = useState('10A');
  const [attendanceDate, setAttendanceDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [reportRange, setReportRange] = useState('week');

  // بيانات المثال
  const subjects = [
    { id: 'math', name: 'الرياضيات' },
    { id: 'physics', name: 'الفيزياء' },
    { id: 'chemistry', name: 'الكيمياء' }
  ];

  const classes = ['10A', '10B', '11A', '11B'];
  const students = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    name: `الطالب ${i + 1}`,
    number: `STU${1000 + i}`,
    avatar: `https://i.pravatar.cc/150?img=${i + 10}`
  }));

  // توليد سجلات حضور عشوائية للمثال
  useEffect(() => {
    const records = students.map(student => ({
      ...student,
      status: ['present', 'absent', 'late'][Math.floor(Math.random() * 3)],
      time: new Date().toLocaleTimeString(),
      date: new Date().toISOString().split('T')[0]
    }));
    setAttendanceRecords(records);
  }, []);

  // تسجيل الحضور
  const recordAttendance = (studentId, status) => {
    setAttendanceRecords(prev => 
      prev.map(record => 
        record.id === studentId 
          ? { ...record, status, time: new Date().toLocaleTimeString() } 
          : record
      )
    );
  };

  // تصفية الطلاب حسب البحث
  const filteredStudents = students.filter(student =>
    student.name.includes(searchTerm) || 
    student.number.includes(searchTerm)
  );

  // إحصائيات الحضور
  const attendanceStats = {
    total: students.length,
    present: attendanceRecords.filter(r => r.status === 'present').length,
    absent: attendanceRecords.filter(r => r.status === 'absent').length,
    late: attendanceRecords.filter(r => r.status === 'late').length
  };

  // بيانات التقارير
  const generateReportData = () => {
    return {
      labels: ['حاضر', 'غائب', 'متأخر'],
      datasets: [{
        data: [attendanceStats.present, attendanceStats.absent, attendanceStats.late],
        backgroundColor: ['#4CAF50', '#F44336', '#FFC107']
      }]
    };
  };

  return (
    <div className="attendance-dashboard">
      {/* شريط التحكم */}
      <div className="control-panel glassmorphism">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'attendance' ? 'active' : ''}`}
            onClick={() => setActiveTab('attendance')}
          >
            <FaUserCheck /> تسجيل الحضور
          </button>
          <button 
            className={`tab ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <FaChartBar /> تقارير الحضور
          </button>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>المادة:</label>
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              {subjects.map(subject => (
                <option key={subject.id} value={subject.id}>{subject.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>الفصل:</label>
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {classes.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>

          {activeTab === 'reports' && (
            <div className="filter-group">
              <label>الفترة:</label>
              <select 
                value={reportRange}
                onChange={(e) => setReportRange(e.target.value)}
              >
                <option value="day">يومي</option>
                <option value="week">أسبوعي</option>
                <option value="month">شهري</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* قسم تسجيل الحضور */}
      {activeTab === 'attendance' && (
        <div className="attendance-section">
          <div className="attendance-header">
            <h3>
              <FaUsers /> قائمة طلاب الفصل {selectedClass}
              <span className="date">{attendanceDate.toLocaleDateString('ar-EG')}</span>
            </h3>
            
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="ابحث عن طالب..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="attendance-stats">
              <div className="stat-card present">
                <span className="count">{attendanceStats.present}</span>
                <span className="label">حاضر</span>
              </div>
              <div className="stat-card absent">
                <span className="count">{attendanceStats.absent}</span>
                <span className="label">غائب</span>
              </div>
              <div className="stat-card late">
                <span className="count">{attendanceStats.late}</span>
                <span className="label">متأخر</span>
              </div>
            </div>
          </div>

          <div className="attendance-methods">
            <button className="method-btn primary">
              <FaIdCardAlt /> تسجيل بالبصمة
            </button>
            <button className="method-btn primary">
              <FaBarcode /> مسح الباركود
            </button>
            <button className="method-btn secondary">
              <FaDownload /> تصدير البيانات
            </button>
          </div>

          <div className="students-list">
            <div className="list-header">
              <div className="col-photo">الصورة</div>
              <div className="col-name">اسم الطالب</div>
              <div className="col-id">الرقم الأكاديمي</div>
              <div className="col-status">الحالة</div>
              <div className="col-time">الوقت</div>
              <div className="col-actions">الإجراءات</div>
            </div>

            {filteredStudents.map(student => {
              const record = attendanceRecords.find(r => r.id === student.id) || {};
              
              return (
                <div key={student.id} className="student-row">
                  <div className="col-photo">
                    <img src={student.avatar} alt={student.name} className="student-avatar" />
                  </div>
                  <div className="col-name">
                    <span className="name">{student.name}</span>
                  </div>
                  <div className="col-id">
                    <span className="id-badge">{student.number}</span>
                  </div>
                  <div className="col-status">
                    <span className={`status-badge ${record.status || 'pending'}`}>
                      {record.status === 'present' ? 'حاضر' : 
                       record.status === 'absent' ? 'غائب' : 
                       record.status === 'late' ? 'متأخر' : 'لم يسجل'}
                    </span>
                  </div>
                  <div className="col-time">
                    {record.time || '--:--'}
                  </div>
                  <div className="col-actions">
                    <button 
                      className={`action-btn present ${record.status === 'present' ? 'active' : ''}`}
                      onClick={() => recordAttendance(student.id, 'present')}
                    >
                      <FaUserCheck />
                    </button>
                    <button 
                      className={`action-btn absent ${record.status === 'absent' ? 'active' : ''}`}
                      onClick={() => recordAttendance(student.id, 'absent')}
                    >
                      <FaUserTimes />
                    </button>
                    <button 
                      className={`action-btn late ${record.status === 'late' ? 'active' : ''}`}
                      onClick={() => recordAttendance(student.id, 'late')}
                    >
                      <FaClock />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* قسم التقارير */}
      {activeTab === 'reports' && (
        <div className="reports-section">
          <div className="reports-header">
            <h3>
              <FaChartBar /> تقرير الحضور {reportRange === 'day' ? 'اليومي' : 
                reportRange === 'week' ? 'الأسبوعي' : 'الشهري'}
            </h3>
            
            <div className="report-actions">
              <button className="export-btn">
                <FaDownload /> تصدير PDF
              </button>
              <button className="print-btn">
                <FaPrint /> طباعة التقرير
              </button>
            </div>
          </div>

          <div className="report-content">
            <div className="report-cards">
              <div className="report-card total">
                <div className="card-icon">
                  <FaUsers />
                </div>
                <div className="card-content">
                  <span className="value">{attendanceStats.total}</span>
                  <span className="label">إجمالي الطلاب</span>
                </div>
              </div>
              
              <div className="report-card present">
                <div className="card-icon">
                  <FaUserCheck />
                </div>
                <div className="card-content">
                  <span className="value">{attendanceStats.present}</span>
                  <span className="label">حضور</span>
                  <span className="percentage">
                    {Math.round((attendanceStats.present / attendanceStats.total) * 100)}%
                  </span>
                </div>
              </div>
              
              <div className="report-card absent">
                <div className="card-icon">
                  <FaUserTimes />
                </div>
                <div className="card-content">
                  <span className="value">{attendanceStats.absent}</span>
                  <span className="label">غياب</span>
                  <span className="percentage">
                    {Math.round((attendanceStats.absent / attendanceStats.total) * 100)}%
                  </span>
                </div>
              </div>
              
              <div className="report-card late">
                <div className="card-icon">
                  <FaClock />
                </div>
                <div className="card-content">
                  <span className="value">{attendanceStats.late}</span>
                  <span className="label">تأخير</span>
                  <span className="percentage">
                    {Math.round((attendanceStats.late / attendanceStats.total) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="report-charts">
              <div className="chart-container pie-chart">
                <h4>نسبة الحضور</h4>
                {/* هنا يتم وضع مخطط دائري باستخدام مكتبة مثل Chart.js */}
                <div className="chart-placeholder">
                  <FaChartPie size={48} />
                  <p>مخطط نسبة الحضور</p>
                </div>
              </div>
              
              <div className="chart-container bar-chart">
                <h4>تطور الحضور خلال الفترة</h4>
                {/* هنا يتم وضع مخطط عمودي */}
                <div className="chart-placeholder">
                  <FaChartBar size={48} />
                  <p>مخطط تطور الحضور</p>
                </div>
              </div>
            </div>

            <div className="detailed-report">
              <h4>التقرير التفصيلي</h4>
              <div className="report-table">
                <div className="table-header">
                  <div className="col-name">اسم الطالب</div>
                  <div className="col-days">أيام الحضور</div>
                  <div className="col-absent">أيام الغياب</div>
                  <div className="col-late">أيام التأخير</div>
                  <div className="col-percentage">نسبة الحضور</div>
                </div>
                
                {students.slice(0, 10).map(student => {
                  const presentDays = Math.floor(Math.random() * 10);
                  const absentDays = Math.floor(Math.random() * 3);
                  const lateDays = Math.floor(Math.random() * 4);
                  const totalDays = presentDays + absentDays + lateDays;
                  const attendancePercentage = Math.round((presentDays / totalDays) * 100);
                  
                  return (
                    <div key={student.id} className="table-row">
                      <div className="col-name">
                        <img src={student.avatar} alt={student.name} className="avatar" />
                        <span>{student.name}</span>
                      </div>
                      <div className="col-days">{presentDays} يوم</div>
                      <div className="col-absent">{absentDays} يوم</div>
                      <div className="col-late">{lateDays} يوم</div>
                      <div className="col-percentage">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill"
                            style={{ width: `${attendancePercentage}%` }}
                          ></div>
                          <span>{attendancePercentage}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;