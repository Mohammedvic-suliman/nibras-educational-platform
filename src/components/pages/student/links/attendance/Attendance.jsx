import React, { useState } from 'react';
import './Attendance.scss';
import { FiCalendar, FiClock, FiCheckCircle, FiXCircle, FiAlertCircle, FiDownload, FiSearch } from 'react-icons/fi';
import Barcode from 'react-barcode';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Attendance = () => {
  const [activeTab, setActiveTab] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  // بيانات الحضور الافتراضية
  const [attendanceData] = useState([
    { id: 1, date: '2023-10-01', time: '08:15', status: 'present', class: 'الرياضيات', teacher: 'أ. أحمد علي' },
    { id: 2, date: '2023-10-02', time: '08:30', status: 'late', class: 'الفيزياء', teacher: 'أ. سارة محمد' },
    { id: 3, date: '2023-10-03', time: '--:--', status: 'absent', class: 'الكيمياء', teacher: 'د. خالد عبدالله' },
    { id: 4, date: '2023-10-04', time: '08:10', status: 'present', class: 'اللغة العربية', teacher: 'أ. فاطمة حسن' },
    { id: 5, date: '2023-10-05', time: '09:05', status: 'late', class: 'اللغة الإنجليزية', teacher: 'أ. محمد عمر' },
    { id: 6, date: '2023-10-08', time: '08:20', status: 'present', class: 'التاريخ', teacher: 'أ. علي محمود' },
    { id: 7, date: '2023-10-09', time: '--:--', status: 'absent', class: 'الجغرافيا', teacher: 'أ. إيمان سعيد' },
    { id: 8, date: '2023-10-10', time: '08:00', status: 'present', class: 'الرياضيات', teacher: 'أ. أحمد علي' },
  ]);

  // فلترة البيانات حسب البحث
  const filteredData = attendanceData.filter(item => {
    const searchTermLower = searchTerm.toLowerCase();
    return (
      item.date.includes(searchTermLower) ||
      item.class.toLowerCase().includes(searchTermLower) ||
      item.teacher.toLowerCase().includes(searchTermLower) ||
      item.status.toLowerCase().includes(searchTermLower)
    );
  });

  // فلترة البيانات حسب الشهر والسنة
  const monthlyData = attendanceData.filter(item => {
    const date = new Date(item.date);
    return (
      date.getMonth() + 1 === selectedMonth &&
      date.getFullYear() === selectedYear
    );
  });

  // بيانات إحصائية
  const stats = {
    present: attendanceData.filter(item => item.status === 'present').length,
    absent: attendanceData.filter(item => item.status === 'absent').length,
    late: attendanceData.filter(item => item.status === 'late').length,
    total: attendanceData.length,
  };

  // بيانات الرسم البياني
  const chartData = {
    labels: ['حاضر', 'غائب', 'متأخر'],
    datasets: [
      {
        label: 'إحصائيات الحضور',
        data: [stats.present, stats.absent, stats.late],
        backgroundColor: [
          '#1fc675',
          '#ff4757',
          '#ffa502',
        ],
        borderColor: [
          '#1fc675',
          '#ff4757',
          '#ffa502',
        ],
        borderWidth: 1,
      },
    ],
  };

  // توليد باركود فريد للطالب
  const studentBarcode = `STD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  return (
    <div className="attendance-container">
      <div className="attendance-header">
        <h2>سجل الحضور والغياب</h2>
        <div className="header-actions">
          <button className="download-btn">
            <FiDownload /> تصدير البيانات
          </button>
        </div>
      </div>

      <div className="attendance-tabs">
        <button
          className={`tab-btn ${activeTab === 'today' ? 'active' : ''}`}
          onClick={() => setActiveTab('today')}
        >
          حضور اليوم
        </button>
        <button
          className={`tab-btn ${activeTab === 'monthly' ? 'active' : ''}`}
          onClick={() => setActiveTab('monthly')}
        >
          الحضور الشهري
        </button>
        <button
          className={`tab-btn ${activeTab === 'barcode' ? 'active' : ''}`}
          onClick={() => setActiveTab('barcode')}
        >
          باركود الحضور
        </button>
      </div>

      <div className="attendance-content">
        {activeTab === 'today' && (
          <>
            <div className="stats-cards">
              <div className="stat-card present">
                <h3>حاضر</h3>
                <p>{stats.present} <span>حصة</span></p>
              </div>
              <div className="stat-card absent">
                <h3>غائب</h3>
                <p>{stats.absent} <span>حصة</span></p>
              </div>
              <div className="stat-card late">
                <h3>متأخر</h3>
                <p>{stats.late} <span>حصة</span></p>
              </div>
              <div className="stat-card total">
                <h3>المجموع</h3>
                <p>{stats.total} <span>حصة</span></p>
              </div>
            </div>

            <div className="chart-container">
              <Bar data={chartData} />
            </div>

            <div className="search-bar">
              <div className="search-input">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="ابحث عن حصة، مدرس، تاريخ أو حالة..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="attendance-table">
              <table>
                <thead>
                  <tr>
                    <th>التاريخ</th>
                    <th>الحصة</th>
                    <th>المدرس</th>
                    <th>وقت الحضور</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.date}</td>
                      <td>{item.class}</td>
                      <td>{item.teacher}</td>
                      <td>{item.time}</td>
                      <td>
                        <span className={`status-badge ${item.status}`}>
                          {item.status === 'present' && <><FiCheckCircle /> حاضر</>}
                          {item.status === 'absent' && <><FiXCircle /> غائب</>}
                          {item.status === 'late' && <><FiAlertCircle /> متأخر</>}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'monthly' && (
          <>
            <div className="monthly-filters">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              >
                <option value="1">يناير</option>
                <option value="2">فبراير</option>
                <option value="3">مارس</option>
                <option value="4">أبريل</option>
                <option value="5">مايو</option>
                <option value="6">يونيو</option>
                <option value="7">يوليو</option>
                <option value="8">أغسطس</option>
                <option value="9">سبتمبر</option>
                <option value="10">أكتوبر</option>
                <option value="11">نوفمبر</option>
                <option value="12">ديسمبر</option>
              </select>
              
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              >
                <option value="2023">2023</option>
                <option value="2024">2024</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <div className="monthly-stats">
              <div className="monthly-stat">
                <h4>نسبة الحضور</h4>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${(stats.present / stats.total) * 100}%` }}
                  ></div>
                  <span>{Math.round((stats.present / stats.total) * 100)}%</span>
                </div>
              </div>
              
              <div className="monthly-stat">
                <h4>نسبة الغياب</h4>
                <div className="progress-bar">
                  <div 
                    className="progress-fill absent" 
                    style={{ width: `${(stats.absent / stats.total) * 100}%` }}
                  ></div>
                  <span>{Math.round((stats.absent / stats.total) * 100)}%</span>
                </div>
              </div>
              
              <div className="monthly-stat">
                <h4>نسبة التأخر</h4>
                <div className="progress-bar">
                  <div 
                    className="progress-fill late" 
                    style={{ width: `${(stats.late / stats.total) * 100}%` }}
                  ></div>
                  <span>{Math.round((stats.late / stats.total) * 100)}%</span>
                </div>
              </div>
            </div>

            <div className="attendance-table">
              <table>
                <thead>
                  <tr>
                    <th>التاريخ</th>
                    <th>الحصة</th>
                    <th>المدرس</th>
                    <th>وقت الحضور</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.date}</td>
                      <td>{item.class}</td>
                      <td>{item.teacher}</td>
                      <td>{item.time}</td>
                      <td>
                        <span className={`status-badge ${item.status}`}>
                          {item.status === 'present' && <><FiCheckCircle /> حاضر</>}
                          {item.status === 'absent' && <><FiXCircle /> غائب</>}
                          {item.status === 'late' && <><FiAlertCircle /> متأخر</>}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'barcode' && (
          <div className="barcode-section">
            <div className="barcode-card">
              <h3>باركود الحضور الخاص بك</h3>
              <p>يمكنك استخدام هذا الباركود لتسجيل الحضور في الحصص</p>
              
              <div className="barcode-container">
                <Barcode 
                  value={studentBarcode} 
                  width={2}
                  height={100}
                  displayValue={false}
                />
              </div>
              
              <div className="barcode-number">
                <span>{studentBarcode}</span>
              </div>
              
              <div className="barcode-instructions">
                <h4>تعليمات الاستخدام:</h4>
                <ol>
                  <li>قم بعرض هذا الباركود أمام قارئ الباركود في الفصل</li>
                  <li>انتظر سماع صوت تأكيد الحضور</li>
                  <li>سيتم تسجيل حضورك تلقائياً في النظام</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendance;