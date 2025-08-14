import React, { useState, useEffect } from 'react';
import { 
  FiUserCheck, FiUserX, FiClock, FiDownload, 
  FiSearch,  FiCreditCard, FiList,
  FiBarChart2, FiPieChart, FiFilter, FiCalendar,
  FiCheckCircle, FiPlus, FiRefreshCw
} from 'react-icons/fi';
import { MdQrCode } from "react-icons/md";
import { BsFingerprint } from 'react-icons/bs';
import { Bar, Pie } from 'react-chartjs-2';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import './Attendance.scss';

const Attendance = ({ selectedCourse }) => {
  const [activeMethod, setActiveMethod] = useState('fingerprint');
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [qrData, setQrData] = useState('');
  const [studentIdInput, setStudentIdInput] = useState('');
  const [attendanceStats, setAttendanceStats] = useState({
    present: 0,
    absent: 0,
    late: 0,
    excused: 0
  });
  const [activeReportTab, setActiveReportTab] = useState('summary');
  const [selectedLecture, setSelectedLecture] = useState(null);

  // بيانات وهمية
  useEffect(() => {
    const mockStudents = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `طالب ${i + 1}`,
      studentId: `2023${String(i + 1).padStart(3, '0')}`,
      attendance: ['present', 'absent', 'late', 'excused'][Math.floor(Math.random() * 4)],
      delay: Math.floor(Math.random() * 30),
      lastAttendance: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000))
    }));
    
    setStudents(mockStudents);
    updateStats(mockStudents);
  }, []);

  const updateStats = (studentsList) => {
    setAttendanceStats({
      present: studentsList.filter(s => s.attendance === 'present').length,
      absent: studentsList.filter(s => s.attendance === 'absent').length,
      late: studentsList.filter(s => s.attendance === 'late').length,
      excused: studentsList.filter(s => s.attendance === 'excused').length,
    });
  };

  const handleAttendanceChange = (studentId, status, delay = 0) => {
    const updatedStudents = students.map(student => 
      student.id === studentId ? { 
        ...student, 
        attendance: status,
        delay: status === 'late' ? delay : 0,
        lastAttendance: new Date()
      } : student
    );
    
    setStudents(updatedStudents);
    updateStats(updatedStudents);
  };

  const handleBulkAttendance = (status) => {
    const updatedStudents = students.map(student => ({
      ...student,
      attendance: status,
      delay: 0,
      lastAttendance: new Date()
    }));
    
    setStudents(updatedStudents);
    updateStats(updatedStudents);
  };

  const handleQrScan = (data) => {
    setQrData(data);
    const student = students.find(s => s.studentId === data);
    if (student) {
      handleAttendanceChange(student.id, 'present');
    }
  };

  const handleManualAttendance = () => {
    const student = students.find(s => s.studentId === studentIdInput);
    if (student) {
      handleAttendanceChange(student.id, 'present');
      setStudentIdInput('');
    }
  };

  const filteredStudents = students.filter(student => 
    student.name.includes(searchTerm) || 
    student.studentId.includes(searchTerm)
  );

  // بيانات الرسوم البيانية
  const chartData = {
    attendance: {
      labels: ['حاضر', 'غائب', 'متأخر', 'بعذر'],
      datasets: [{
        data: Object.values(attendanceStats),
        backgroundColor: ['#4CAF50', '#F44336', '#FFC107', '#9E9E9E']
      }]
    },
    lateStudents: {
      labels: students.filter(s => s.attendance === 'late').map(s => s.name),
      datasets: [{
        label: 'دقائق التأخير',
        data: students.filter(s => s.attendance === 'late').map(s => s.delay),
        backgroundColor: '#FFC107'
      }]
    }
  };

  return (
    <div className="attendance-dashboard">
      <div className="dashboard-header">
        <h2>
          <FiUserCheck /> نظام الحضور والانضباط
          {selectedCourse && <span className="course-name"> / {selectedCourse}</span>}
        </h2>
        <div className="header-actions">
          <button className="export-btn">
            <FiDownload /> تصدير التقرير
          </button>
          <button className="refresh-btn">
            <FiRefreshCw /> تحديث
          </button>
        </div>
      </div>

      <Tabs className="attendance-tabs">
        <TabList>
          <Tab>
            <FiCheckCircle /> تسجيل الحضور
          </Tab>
          <Tab>
            <FiBarChart2 /> التقارير والإحصائيات
          </Tab>
        </TabList>

        <TabPanel>
          <div className="attendance-methods">
            <div className={`method-card ${activeMethod === 'fingerprint' ? 'active' : ''}`}
              onClick={() => setActiveMethod('fingerprint')}>
              <div className="method-icon">
                <BsFingerprint />
              </div>
              <h3>البصمة</h3>
              <p>تسجيل الحضور باستخدام بصمة الطالب</p>
            </div>

            <div className={`method-card ${activeMethod === 'qrcode' ? 'active' : ''}`}
              onClick={() => setActiveMethod('qrcode')}>
              <div className="method-icon">
                <MdQrCode />
              </div>
              <h3>QR Code</h3>
              <p>مسح الباركود من هاتف الطالب</p>
            </div>

            <div className={`method-card ${activeMethod === 'manual' ? 'active' : ''}`}
              onClick={() => setActiveMethod('manual')}>
              <div className="method-icon">
                <FiCreditCard />
              </div>
              <h3>يدوي</h3>
              <p>تسجيل الحضور يدويًا برقم الطالب</p>
            </div>
          </div>

          <div className="attendance-content">
            {activeMethod === 'fingerprint' && (
              <div className="fingerprint-method">
                <div className="scanner-container">
                  <div className="scanner-placeholder">
                    <BsFingerprint size={80} />
                    <p>ضع إصبعك على قارئ البصمة</p>
                    <div className="scanner-animation"></div>
                  </div>
                </div>
                <div className="scanned-result">
                  <h4>آخر عملية تسجيل:</h4>
                  <div className="student-card">
                    <div className="avatar">ط</div>
                    <div className="student-info">
                      <h5>طالب مثال</h5>
                      <p>2023001</p>
                    </div>
                    <span className="status present">حاضر</span>
                  </div>
                </div>
              </div>
            )}

            {activeMethod === 'qrcode' && (
              <div className="qrcode-method">
                <div className="scanner-container">
                  <div className="scanner-placeholder">
                    <MdQrCode size={80} />
                    <p>وجه الكاميرا نحو باركود الطالب</p>
                    <button className="scan-btn">بدء المسح</button>
                  </div>
                </div>
                <div className="scanned-data">
                  <h4>أو أدخل الرقم يدويًا:</h4>
                  <div className="input-group">
                    <input 
                      type="text" 
                      placeholder="ادخل رقم الطالب..." 
                      value={qrData}
                      onChange={(e) => setQrData(e.target.value)}
                    />
                    <button className="confirm-btn">تأكيد</button>
                  </div>
                </div>
              </div>
            )}

            {activeMethod === 'manual' && (
              <div className="manual-method">
                <div className="quick-registration">
                  <h4>تسجيل سريع:</h4>
                  <div className="input-group">
                    <input 
                      type="text" 
                      placeholder="ادخل رقم الطالب..." 
                      value={studentIdInput}
                      onChange={(e) => setStudentIdInput(e.target.value)}
                    />
                    <button className="confirm-btn" onClick={handleManualAttendance}>
                      تسجيل
                    </button>
                  </div>
                </div>

                <div className="students-list-section">
                  <div className="section-header">
                    <h4>قائمة الطلاب</h4>
                    <div className="search-box">
                      <FiSearch />
                      <input 
                        type="text" 
                        placeholder="ابحث عن طالب..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="bulk-actions">
                    <button className="bulk-btn present" onClick={() => handleBulkAttendance('present')}>
                      تعيين الكل كحاضر
                    </button>
                    <button className="bulk-btn absent" onClick={() => handleBulkAttendance('absent')}>
                      تعيين الكل كغائب
                    </button>
                  </div>

                  <div className="students-list">
                    {filteredStudents.slice(0, 10).map(student => (
                      <div key={student.id} className="student-card">
                        <div className="avatar">{student.name.charAt(0)}</div>
                        <div className="student-info">
                          <h5>{student.name}</h5>
                          <p>{student.studentId}</p>
                        </div>
                        <select
                          value={student.attendance}
                          onChange={(e) => handleAttendanceChange(student.id, e.target.value, student.delay)}
                          className={`status-select ${student.attendance}`}
                        >
                          <option value="present">حاضر</option>
                          <option value="absent">غائب</option>
                          <option value="late">متأخر</option>
                          <option value="excused">بعذر</option>
                        </select>
                        {student.attendance === 'late' && (
                          <input
                            type="number"
                            value={student.delay}
                            onChange={(e) => handleAttendanceChange(
                              student.id, 
                              'late', 
                              parseInt(e.target.value) || 0
                            )}
                            min="0"
                            className="delay-input"
                            placeholder="دقائق"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </TabPanel>

        <TabPanel>
          <Tabs className="report-tabs">
            <TabList>
              <Tab onClick={() => setActiveReportTab('summary')}>
                <FiPieChart /> نظرة عامة
              </Tab>
              <Tab onClick={() => setActiveReportTab('detailed')}>
                <FiList /> التفاصيل
              </Tab>
              <Tab onClick={() => setActiveReportTab('lectures')}>
                <FiCalendar /> المحاضرات
              </Tab>
            </TabList>

            <TabPanel>
              <div className="stats-summary">
                <div className="stat-cards">
                  <div className="stat-card present">
                    <h3>{attendanceStats.present}</h3>
                    <p>حاضر</p>
                    <div className="card-icon">
                      <FiUserCheck />
                    </div>
                  </div>
                  <div className="stat-card absent">
                    <h3>{attendanceStats.absent}</h3>
                    <p>غائب</p>
                    <div className="card-icon">
                      <FiUserX />
                    </div>
                  </div>
                  <div className="stat-card late">
                    <h3>{attendanceStats.late}</h3>
                    <p>متأخر</p>
                    <div className="card-icon">
                      <FiClock />
                    </div>
                  </div>
                  <div className="stat-card excused">
                    <h3>{attendanceStats.excused}</h3>
                    <p>بعذر</p>
                    <div className="card-icon">
                      <FiUserCheck />
                    </div>
                  </div>
                </div>

                <div className="charts-container">
                  <div className="chart-box">
                    <h4>نسبة الحضور</h4>
                    <Pie data={chartData.attendance} />
                  </div>
                  <div className="chart-box">
                    <h4>الطلاب المتأخرين</h4>
                    <Bar 
                      data={chartData.lateStudents} 
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            title: {
                              display: true,
                              text: 'دقائق التأخير'
                            }
                          }
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </TabPanel>

            <TabPanel>
              <div className="detailed-report">
                <div className="report-filters">
                  <div className="filter-group">
                    <label>من تاريخ:</label>
                    <input type="date" />
                  </div>
                  <div className="filter-group">
                    <label>إلى تاريخ:</label>
                    <input type="date" />
                  </div>
                  <div className="filter-group">
                    <label>الحالة:</label>
                    <select>
                      <option>الكل</option>
                      <option>حاضر</option>
                      <option>غائب</option>
                      <option>متأخر</option>
                      <option>بعذر</option>
                    </select>
                  </div>
                  <button className="filter-btn">
                    <FiFilter /> تطبيق الفلاتر
                  </button>
                </div>

                <div className="report-table">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>اسم الطالب</th>
                        <th>الرقم الجامعي</th>
                        <th>المحاضرة</th>
                        <th>التاريخ</th>
                        <th>الحالة</th>
                        <th>التأخير</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.slice(0, 10).map((student, index) => (
                        <tr key={student.id}>
                          <td>{index + 1}</td>
                          <td>{student.name}</td>
                          <td>{student.studentId}</td>
                          <td>محاضرة {index % 3 + 1}</td>
                          <td>{student.lastAttendance.toLocaleDateString()}</td>
                          <td>
                            <span className={`status-badge ${student.attendance}`}>
                              {student.attendance === 'present' && 'حاضر'}
                              {student.attendance === 'absent' && 'غائب'}
                              {student.attendance === 'late' && 'متأخر'}
                              {student.attendance === 'excused' && 'بعذر'}
                            </span>
                          </td>
                          <td>
                            {student.attendance === 'late' ? `${student.delay} دقيقة` : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabPanel>

            <TabPanel>
              <div className="lectures-report">
                <div className="lectures-list">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="lecture-card">
                      <div className="lecture-info">
                        <h4>المحاضرة {i + 1}</h4>
                        <p>12/05/2023 - 10:00 صباحًا</p>
                      </div>
                      <div className="lecture-stats">
                        <span className="stat present">
                          <FiUserCheck /> 35 حاضر
                        </span>
                        <span className="stat absent">
                          <FiUserX /> 5 غائب
                        </span>
                        <span className="stat late">
                          <FiClock /> 3 متأخر
                        </span>
                      </div>
                      <button className="details-btn">
                        التفاصيل <FiPlus />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </TabPanel>
          </Tabs>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Attendance;