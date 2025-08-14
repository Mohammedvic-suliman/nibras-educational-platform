import React, { useState } from 'react';
import { 
  FiBarChart2, FiUsers, FiBook, FiAward, FiTrendingUp, 
  FiTrendingDown, FiFilter, FiDownload, FiPrinter 
} from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Reports.scss';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('performance');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('all');

  // بيانات وهمية للطلاب
  const studentsData = [
    { id: 1, name: 'أحمد محمد', course: 'هندسة الحاسوب', batch: '2023', grade: 85, status: 'ناجح' },
    { id: 2, name: 'سارة علي', course: 'هندسة الكهرباء', batch: '2022', grade: 72, status: 'ناجح' },
    { id: 3, name: 'محمد خالد', course: 'هندسة الميكانيك', batch: '2023', grade: 45, status: 'راسب' },
    { id: 4, name: 'نورا عبدالله', course: 'هندسة الحاسوب', batch: '2024', grade: 90, status: 'ناجح' },
    { id: 5, name: 'خالد أحمد', course: 'هندسة الكهرباء', batch: '2022', grade: 38, status: 'راسب' },
  ];

  // بيانات وهمية للإحصائيات
  const statsData = [
    { name: 'هندسة الحاسوب', success: 75, fail: 25 },
    { name: 'هندسة الكهرباء', success: 60, fail: 40 },
    { name: 'هندسة الميكانيك', success: 85, fail: 15 },
  ];

  const pieData = [
    { name: 'ناجح', value: 68 },
    { name: 'راسب', value: 32 },
  ];

  const COLORS = ['#1fc675', '#ff4757'];

  const filteredStudents = studentsData.filter(student => {
    const courseMatch = selectedCourse === 'all' || student.course === selectedCourse;
    const batchMatch = selectedBatch === 'all' || student.batch === selectedBatch;
    return courseMatch && batchMatch;
  });

  const exportToPDF = () => {
    console.log('Exporting to PDF...');
  };

  const printReport = () => {
    console.log('Printing report...');
  };

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h2>التقارير والتحليلات</h2>
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'performance' ? 'active' : ''}`}
            onClick={() => setActiveTab('performance')}
          >
            <FiBarChart2 /> أداء الطلاب
          </button>
          <button
            className={`tab ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            <FiAward /> النسب الإحصائية
          </button>
        </div>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>المقرر الدراسي:</label>
          <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
            <option value="all">الكل</option>
            <option value="هندسة الحاسوب">هندسة الحاسوب</option>
            <option value="هندسة الكهرباء">هندسة الكهرباء</option>
            <option value="هندسة الميكانيك">هندسة الميكانيك</option>
          </select>
        </div>
        <div className="filter-group">
          <label>الدفعة:</label>
          <select value={selectedBatch} onChange={(e) => setSelectedBatch(e.target.value)}>
            <option value="all">الكل</option>
            <option value="2022">2022</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
          </select>
        </div>
        <div className="actions">
          <button className="action-btn" onClick={exportToPDF}>
            <FiDownload /> تصدير PDF
          </button>
          <button className="action-btn" onClick={printReport}>
            <FiPrinter /> طباعة
          </button>
        </div>
      </div>

      {activeTab === 'performance' ? (
        <div className="performance-reports">
          <div className="students-table">
            <div className="table-header">
              <div className="header-cell">#</div>
              <div className="header-cell">اسم الطالب</div>
              <div className="header-cell">المقرر</div>
              <div className="header-cell">الدفعة</div>
              <div className="header-cell">الدرجة</div>
              <div className="header-cell">الحالة</div>
            </div>
            {filteredStudents.map((student, index) => (
              <div key={student.id} className="table-row">
                <div className="table-cell">{index + 1}</div>
                <div className="table-cell">{student.name}</div>
                <div className="table-cell">{student.course}</div>
                <div className="table-cell">{student.batch}</div>
                <div className="table-cell">{student.grade}</div>
                <div className={`table-cell status ${student.status === 'ناجح' ? 'success' : 'fail'}`}>
                  {student.status}
                  {student.status === 'ناجح' ? <FiTrendingUp /> : <FiTrendingDown />}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="stats-reports">
          <div className="charts-container">
            <div className="chart-card">
              <h3>نسب النجاح والرسوب حسب المقرر</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={statsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="success" fill="#1fc675" name="نسبة النجاح %" />
                    <Bar dataKey="fail" fill="#ff4757" name="نسبة الرسوب %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="chart-card">
              <h3>النسبة العامة للنجاح والرسوب</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;