import React, { useState, useEffect } from 'react';
import './Evaluations.scss';
import { FiSearch, FiFilter, FiPrinter, FiDownload, FiUser, FiBarChart2, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const Evaluations = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [activeTab, setActiveTab] = useState('performance');
  const [selectedClass, setSelectedClass] = useState('all');
  const [isAddingNote, setIsAddingNote] = useState(false);

  // بيانات نموذجية
  useEffect(() => {
    const mockStudents = [
      {
        id: 1,
        name: 'أحمد محمد',
        class: 'الصف 10A',
        attendance: 95,
        assignments: 88,
        exams: 92,
        overall: 90,
        notes: [
          { id: 1, date: '2023-05-15', text: 'أداء ممتاز في الاختبار الأخير', teacher: 'المدرس الأول' },
          { id: 2, date: '2023-04-20', text: 'بحاجة إلى تحسين في الواجبات المنزلية', teacher: 'المدرس الأول' }
        ]
      },
      {
        id: 2,
        name: 'سارة علي',
        class: 'الصف 10B',
        attendance: 98,
        assignments: 95,
        exams: 89,
        overall: 93,
        notes: [
          { id: 1, date: '2023-05-10', text: 'مشاركة فعالة في الصف', teacher: 'المدرس الأول' }
        ]
      },
      // ... يمكن إضافة المزيد من الطلاب
    ];
    setStudents(mockStudents);
  }, []);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const handleAddNote = () => {
    if (newNote.trim() && selectedStudent) {
      const updatedStudents = students.map(student => {
        if (student.id === selectedStudent.id) {
          return {
            ...student,
            notes: [
              ...student.notes,
              {
                id: student.notes.length + 1,
                date: new Date().toISOString().split('T')[0],
                text: newNote,
                teacher: 'المدرس الثانوي'
              }
            ]
          };
        }
        return student;
      });
      setStudents(updatedStudents);
      setNewNote('');
      setIsAddingNote(false);
    }
  };

  const performanceData = selectedStudent ? [
    { name: 'الحضور', value: selectedStudent.attendance },
    { name: 'الواجبات', value: selectedStudent.assignments },
    { name: 'الامتحانات', value: selectedStudent.exams }
  ] : [];

  const classPerformanceData = [
    { name: 'الصف 10A', متوسط: 85 },
    { name: 'الصف 10B', متوسط: 78 },
    { name: 'الصف 11A', متوسط: 92 },
    { name: 'الصف 11B', متوسط: 88 }
  ];

  return (
    <div className="evaluations-container">
      <div className="evaluations-header">
        <h2>تقييمات الطلاب</h2>
        <div className="actions">
          <button className="action-btn print">
            <FiPrinter /> طباعة
          </button>
          <button className="action-btn export">
            <FiDownload /> تصدير
          </button>
        </div>
      </div>

      <div className="controls">
        <div className="search-filter">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="ابحث عن طالب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter">
            <FiFilter />
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
              <option value="all">جميع الصفوف</option>
              <option value="الصف 10A">الصف 10A</option>
              <option value="الصف 10B">الصف 10B</option>
              <option value="الصف 11A">الصف 11A</option>
              <option value="الصف 11B">الصف 11B</option>
            </select>
          </div>
        </div>
      </div>

      <div className="evaluations-content">
        <div className="students-list">
          <div className="list-header">
            <span>الاسم</span>
            <span>الصف</span>
            <span>المعدل</span>
          </div>
          <div className="list-items">
            {filteredStudents.map(student => (
              <div
                key={student.id}
                className={`student-item ${selectedStudent?.id === student.id ? 'active' : ''}`}
                onClick={() => setSelectedStudent(student)}
              >
                <div className="student-info">
                  <div className="avatar">
                    <FiUser />
                  </div>
                  <span className="name">{student.name}</span>
                </div>
                <span className="class">{student.class}</span>
                <div className="overall">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${student.overall}%` }}
                    ></div>
                  </div>
                  <span className="percentage">{student.overall}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedStudent ? (
          <div className="student-details">
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'performance' ? 'active' : ''}`}
                onClick={() => setActiveTab('performance')}
              >
                <FiBarChart2 /> أداء الطالب
              </button>
              <button
                className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
                onClick={() => setActiveTab('notes')}
              >
                <FiEdit2 /> الملاحظات
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'performance' ? (
                <>
                  <div className="performance-summary">
                    <div className="summary-card">
                      <h3>ملخص الأداء</h3>
                      <div className="metrics">
                        <div className="metric">
                          <span className="label">الحضور</span>
                          <span className="value">{selectedStudent.attendance}%</span>
                        </div>
                        <div className="metric">
                          <span className="label">الواجبات</span>
                          <span className="value">{selectedStudent.assignments}%</span>
                        </div>
                        <div className="metric">
                          <span className="label">الامتحانات</span>
                          <span className="value">{selectedStudent.exams}%</span>
                        </div>
                        <div className="metric overall">
                          <span className="label">المعدل العام</span>
                          <span className="value">{selectedStudent.overall}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="charts">
                      <div className="chart-container">
                        <h4>توزيع الدرجات</h4>
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie
                              data={performanceData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            >
                              {performanceData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="chart-container">
                        <h4>مقارنة مع الصف</h4>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={classPerformanceData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="متوسط" fill="#8884d8" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="notes-section">
                  <div className="notes-header">
                    <h3>الملاحظات الفردية</h3>
                    <button
                      className="add-note-btn"
                      onClick={() => setIsAddingNote(true)}
                    >
                      <FiEdit2 /> إضافة ملاحظة
                    </button>
                  </div>

                  {isAddingNote && (
                    <div className="add-note-form">
                      <textarea
                        placeholder="اكتب ملاحظتك هنا..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                      />
                      <div className="form-actions">
                        <button className="cancel" onClick={() => setIsAddingNote(false)}>
                          <FiX /> إلغاء
                        </button>
                        <button className="save" onClick={handleAddNote}>
                          <FiSave /> حفظ
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="notes-list">
                    {selectedStudent.notes.length > 0 ? (
                      selectedStudent.notes.map(note => (
                        <div key={note.id} className="note-item">
                          <div className="note-header">
                            <span className="date">{note.date}</span>
                            <span className="teacher">{note.teacher}</span>
                          </div>
                          <div className="note-content">{note.text}</div>
                        </div>
                      ))
                    ) : (
                      <div className="no-notes">لا توجد ملاحظات مسجلة</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="no-selection">
            <FiUser size={48} />
            <p>الرجاء اختيار طالب لعرض التفاصيل</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Evaluations;