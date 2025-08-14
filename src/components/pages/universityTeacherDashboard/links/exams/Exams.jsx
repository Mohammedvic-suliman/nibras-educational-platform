import React, { useState, useEffect } from 'react';
import { 
  FiEdit, FiFileText, FiCheckCircle, FiUpload, 
  FiDownload, FiPlus, FiTrash2, FiSearch,
  FiBarChart2, FiPieChart, FiFilter, FiClock,
  FiUser, FiBook, FiCalendar, FiPrinter, FiArrowRight
} from 'react-icons/fi';
import { Bar, Pie } from 'react-chartjs-2';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import './Exams.scss';

const Exams = ({ selectedCourse }) => {
  const [activeTab, setActiveTab] = useState('exams');
  const [exams, setExams] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [grades, setGrades] = useState([]);
  const [newExam, setNewExam] = useState({
    title: '',
    type: 'quiz',
    date: '',
    duration: 60,
    totalMarks: 20,
    questions: []
  });
  const [newQuestion, setNewQuestion] = useState({
    text: '',
    type: 'mcq',
    options: ['', '', '', ''],
    correctAnswer: 0,
    marks: 2
  });
  const [showExamForm, setShowExamForm] = useState(false);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [gradingAssignment, setGradingAssignment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // بيانات وهمية
  useEffect(() => {
    const mockExams = [
      {
        id: 1,
        title: 'امتحان منتصف الفصل - الخوارزميات',
        type: 'midterm',
        date: '2023-06-15',
        duration: 90,
        totalMarks: 30,
        status: 'upcoming',
        questions: 15
      },
      {
        id: 2,
        title: 'اختبار قصير 1 - هياكل البيانات',
        type: 'quiz',
        date: '2023-05-20',
        duration: 45,
        totalMarks: 15,
        status: 'completed',
        questions: 10
      }
    ];

    const mockAssignments = [
      {
        id: 1,
        title: 'الواجب الأول - تحليل الخوارزميات',
        dueDate: '2023-05-25',
        totalMarks: 20,
        submitted: 35,
        graded: 28,
        status: 'grading'
      },
      {
        id: 2,
        title: 'مشروع التخرج - المرحلة الأولى',
        dueDate: '2023-06-10',
        totalMarks: 50,
        submitted: 40,
        graded: 12,
        status: 'submitting'
      }
    ];

    const mockGrades = Array.from({ length: 30 }, (_, i) => ({
      id: i + 1,
      studentId: `2023${String(i + 1).padStart(3, '0')}`,
      studentName: `طالب ${i + 1}`,
      exam1: Math.floor(Math.random() * 30),
      exam2: Math.floor(Math.random() * 15),
      assignment1: Math.floor(Math.random() * 20),
      assignment2: Math.floor(Math.random() * 50),
      total: 0,
      grade: ''
    })).map(grade => ({
      ...grade,
      total: grade.exam1 + grade.exam2 + grade.assignment1 + grade.assignment2,
      grade: calculateGrade(grade.exam1 + grade.exam2 + grade.assignment1 + grade.assignment2)
    }));

    setExams(mockExams);
    setAssignments(mockAssignments);
    setGrades(mockGrades);
  }, []);

  function calculateGrade(total) {
    if (total >= 90) return 'A+';
    if (total >= 85) return 'A';
    if (total >= 80) return 'B+';
    if (total >= 75) return 'B';
    if (total >= 70) return 'C+';
    if (total >= 65) return 'C';
    if (total >= 60) return 'D+';
    if (total >= 50) return 'D';
    return 'F';
  }

  const handleAddExam = () => {
    setExams([...exams, {
      ...newExam,
      id: exams.length + 1,
      status: 'upcoming',
      questions: []
    }]);
    setNewExam({
      title: '',
      type: 'quiz',
      date: '',
      duration: 60,
      totalMarks: 20,
      questions: []
    });
    setShowExamForm(false);
  };

  const handleAddQuestion = () => {
    setNewExam({
      ...newExam,
      questions: [...newExam.questions, newQuestion]
    });
    setNewQuestion({
      text: '',
      type: 'mcq',
      options: ['', '', '', ''],
      correctAnswer: 0,
      marks: 2
    });
    setShowQuestionForm(false);
  };

  const handleGradeChange = (studentId, field, value) => {
    setGrades(grades.map(grade => 
      grade.studentId === studentId ? { 
        ...grade, 
        [field]: parseInt(value) || 0,
        total: calculateTotal(grade, field, value),
        grade: calculateGrade(calculateTotal(grade, field, value))
      } : grade
    ));
  };

  const calculateTotal = (grade, field, value) => {
    const updatedGrade = { ...grade, [field]: parseInt(value) || 0 };
    return updatedGrade.exam1 + updatedGrade.exam2 + updatedGrade.assignment1 + updatedGrade.assignment2;
  };

  const filteredGrades = grades.filter(grade => 
    grade.studentName.includes(searchTerm) || 
    grade.studentId.includes(searchTerm)
  );

  const stats = {
    average: grades.reduce((sum, grade) => sum + grade.total, 0) / grades.length,
    max: Math.max(...grades.map(grade => grade.total)),
    min: Math.min(...grades.map(grade => grade.total)),
    distribution: {
      'A+': grades.filter(g => g.grade === 'A+').length,
      'A': grades.filter(g => g.grade === 'A').length,
      'B+': grades.filter(g => g.grade === 'B+').length,
      'B': grades.filter(g => g.grade === 'B').length,
      'C+': grades.filter(g => g.grade === 'C+').length,
      'C': grades.filter(g => g.grade === 'C').length,
      'D+': grades.filter(g => g.grade === 'D+').length,
      'D': grades.filter(g => g.grade === 'D').length,
      'F': grades.filter(g => g.grade === 'F').length
    }
  };

  const gradeChartData = {
    labels: Object.keys(stats.distribution),
    datasets: [{
      data: Object.values(stats.distribution),
      backgroundColor: [
        '#4CAF50', '#66BB6A', '#81C784', '#A5D6A7',
        '#FFF176', '#FFD54F', '#FFB74D', '#FF8A65', '#EF5350'
      ]
    }]
  };

  const examPerformanceData = {
    labels: ['امتحان 1', 'امتحان 2', 'الواجب 1', 'الواجب 2'],
    datasets: [{
      label: 'أعلى درجة',
      data: [
        Math.max(...grades.map(g => g.exam1)),
        Math.max(...grades.map(g => g.exam2)),
        Math.max(...grades.map(g => g.assignment1)),
        Math.max(...grades.map(g => g.assignment2))
      ],
      backgroundColor: '#4CAF50'
    }, {
      label: 'المتوسط',
      data: [
        grades.reduce((sum, g) => sum + g.exam1, 0) / grades.length,
        grades.reduce((sum, g) => sum + g.exam2, 0) / grades.length,
        grades.reduce((sum, g) => sum + g.assignment1, 0) / grades.length,
        grades.reduce((sum, g) => sum + g.assignment2, 0) / grades.length
      ],
      backgroundColor: '#2196F3'
    }, {
      label: 'أقل درجة',
      data: [
        Math.min(...grades.map(g => g.exam1)),
        Math.min(...grades.map(g => g.exam2)),
        Math.min(...grades.map(g => g.assignment1)),
        Math.min(...grades.map(g => g.assignment2))
      ],
      backgroundColor: '#F44336'
    }]
  };

  return (
    <div className="exams-dashboard">
      <div className="dashboard-header">
        <h2>
          <FiFileText /> التقييمات والامتحانات
          {selectedCourse && <span className="course-name"> / {selectedCourse}</span>}
        </h2>
        <div className="header-actions">
          <button className="print-btn">
            <FiPrinter /> طباعة
          </button>
          <button className="export-btn">
            <FiDownload /> تصدير
          </button>
        </div>
      </div>

      <Tabs className="exams-tabs" selectedIndex={activeTab === 'exams' ? 0 : activeTab === 'assignments' ? 1 : 2} onSelect={index => setActiveTab(index === 0 ? 'exams' : index === 1 ? 'assignments' : 'grades')}>
        <TabList>
          <Tab>
            <FiFileText /> الامتحانات
          </Tab>
          <Tab>
            <FiCheckCircle /> الواجبات
          </Tab>
          <Tab>
            <FiUpload /> رفع الدرجات
          </Tab>
        </TabList>

        <TabPanel>
          <div className="exams-section">
            <div className="section-header">
              <h3>جدول الامتحانات</h3>
              <button className="add-btn" onClick={() => setShowExamForm(true)}>
                <FiPlus /> إضافة امتحان
              </button>
            </div>

            <div className="exams-grid">
              {exams.map(exam => (
                <div key={exam.id} className={`exam-card ${exam.status}`}>
                  <div className="exam-header">
                    <span className={`exam-type ${exam.type}`}>
                      {exam.type === 'quiz' ? 'اختبار قصير' : exam.type === 'midterm' ? 'منتصف الفصل' : 'نهاية الفصل'}
                    </span>
                    <span className="exam-status">{exam.status === 'upcoming' ? 'قادم' : 'منتهي'}</span>
                  </div>
                  <div className="exam-body">
                    <h4>{exam.title}</h4>
                    <div className="exam-meta">
                      <span><FiCalendar /> {exam.date}</span>
                      <span><FiClock /> {exam.duration} دقيقة</span>
                      <span><FiFileText /> {exam.questions} أسئلة</span>
                    </div>
                    <div className="exam-marks">
                      <span>الدرجة الكلية: {exam.totalMarks}</span>
                    </div>
                  </div>
                  <div className="exam-actions">
                    <button className="edit-btn">
                      <FiEdit /> تعديل
                    </button>
                    {exam.status === 'completed' && (
                      <button className="results-btn">
                        <FiBarChart2 /> النتائج
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabPanel>

        <TabPanel>
          <div className="assignments-section">
            <div className="section-header">
              <h3>الواجبات المكلفة</h3>
              <button className="add-btn">
                <FiPlus /> إضافة واجب
              </button>
            </div>

            <div className="assignments-table">
              <table>
                <thead>
                  <tr>
                    <th>عنوان الواجب</th>
                    <th>تاريخ التسليم</th>
                    <th>تم التقديم</th>
                    <th>تم التصحيح</th>
                    <th>الحالة</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map(assignment => (
                    <tr key={assignment.id}>
                      <td>{assignment.title}</td>
                      <td>{assignment.dueDate}</td>
                      <td>{assignment.submitted}/{grades.length}</td>
                      <td>{assignment.graded}/{assignment.submitted}</td>
                      <td>
                        <span className={`status-badge ${assignment.status}`}>
                          {assignment.status === 'grading' ? 'قيد التصحيح' : 'قيد التقديم'}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="grade-btn"
                          onClick={() => setGradingAssignment(assignment)}
                        >
                          <FiCheckCircle /> تصحيح
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabPanel>

        <TabPanel>
          <div className="grades-section">
            <div className="section-header">
              <h3>سجل الدرجات</h3>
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

            <div className="grades-content">
              <div className="grades-stats">
                <div className="stats-cards">
                  <div className="stat-card">
                    <h4>المتوسط العام</h4>
                    <h3>{stats.average.toFixed(1)}</h3>
                    <p>من 115 درجة</p>
                  </div>
                  <div className="stat-card">
                    <h4>أعلى درجة</h4>
                    <h3>{stats.max}</h3>
                    <p>من 115 درجة</p>
                  </div>
                  <div className="stat-card">
                    <h4>أقل درجة</h4>
                    <h3>{stats.min}</h3>
                    <p>من 115 درجة</p>
                  </div>
                </div>

                <div className="grades-charts">
                  <div className="chart-container">
                    <h4>توزيع الدرجات</h4>
                    <Pie data={gradeChartData} />
                  </div>
                  <div className="chart-container">
                    <h4>أداء الطلاب</h4>
                    <Bar 
                      data={examPerformanceData} 
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            max: 50
                          }
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grades-table">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>اسم الطالب</th>
                      <th>الرقم الجامعي</th>
                      <th>امتحان 1 (30)</th>
                      <th>امتحان 2 (15)</th>
                      <th>واجب 1 (20)</th>
                      <th>واجب 2 (50)</th>
                      <th>المجموع (115)</th>
                      <th>التقدير</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredGrades.map((grade, index) => (
                      <tr key={grade.studentId}>
                        <td>{index + 1}</td>
                        <td>{grade.studentName}</td>
                        <td>{grade.studentId}</td>
                        <td>
                          <input 
                            type="number" 
                            value={grade.exam1} 
                            onChange={(e) => handleGradeChange(grade.studentId, 'exam1', e.target.value)}
                            min="0"
                            max="30"
                          />
                        </td>
                        <td>
                          <input 
                            type="number" 
                            value={grade.exam2} 
                            onChange={(e) => handleGradeChange(grade.studentId, 'exam2', e.target.value)}
                            min="0"
                            max="15"
                          />
                        </td>
                        <td>
                          <input 
                            type="number" 
                            value={grade.assignment1} 
                            onChange={(e) => handleGradeChange(grade.studentId, 'assignment1', e.target.value)}
                            min="0"
                            max="20"
                          />
                        </td>
                        <td>
                          <input 
                            type="number" 
                            value={grade.assignment2} 
                            onChange={(e) => handleGradeChange(grade.studentId, 'assignment2', e.target.value)}
                            min="0"
                            max="50"
                          />
                        </td>
                        <td>{grade.total}</td>
                        <td>
                          <span className={`grade-badge ${grade.grade}`}>
                            {grade.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </TabPanel>
      </Tabs>

      {/* نماذج الإضافة */}
      {showExamForm && (
        <div className="modal-overlay">
          <div className="exam-form">
            <h3>إضافة امتحان جديد</h3>
            
            <div className="form-group">
              <label>عنوان الامتحان</label>
              <input 
                type="text" 
                value={newExam.title}
                onChange={(e) => setNewExam({...newExam, title: e.target.value})}
                placeholder="أدخل عنوان الامتحان"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>نوع الامتحان</label>
                <select
                  value={newExam.type}
                  onChange={(e) => setNewExam({...newExam, type: e.target.value})}
                >
                  <option value="quiz">اختبار قصير</option>
                  <option value="midterm">امتحان منتصف الفصل</option>
                  <option value="final">امتحان نهاية الفصل</option>
                </select>
              </div>

              <div className="form-group">
                <label>تاريخ الامتحان</label>
                <input 
                  type="date" 
                  value={newExam.date}
                  onChange={(e) => setNewExam({...newExam, date: e.target.value})}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>المدة (دقيقة)</label>
                <input 
                  type="number" 
                  value={newExam.duration}
                  onChange={(e) => setNewExam({...newExam, duration: e.target.value})}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>الدرجة الكلية</label>
                <input 
                  type="number" 
                  value={newExam.totalMarks}
                  onChange={(e) => setNewExam({...newExam, totalMarks: e.target.value})}
                  min="1"
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="cancel-btn" onClick={() => setShowExamForm(false)}>
                إلغاء
              </button>
              <button className="save-btn" onClick={handleAddExam}>
                حفظ الامتحان
              </button>
              <button 
                className="add-question-btn"
                onClick={() => setShowQuestionForm(true)}
              >
                <FiPlus /> إضافة سؤال
              </button>
            </div>
          </div>
        </div>
      )}

      {showQuestionForm && (
        <div className="modal-overlay">
          <div className="question-form">
            <h3>إضافة سؤال جديد</h3>
            
            <div className="form-group">
              <label>نص السؤال</label>
              <textarea 
                value={newQuestion.text}
                onChange={(e) => setNewQuestion({...newQuestion, text: e.target.value})}
                placeholder="أدخل نص السؤال"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>نوع السؤال</label>
                <select
                  value={newQuestion.type}
                  onChange={(e) => setNewQuestion({...newQuestion, type: e.target.value})}
                >
                  <option value="mcq">اختيار من متعدد</option>
                  <option value="truefalse">صح أو خطأ</option>
                  <option value="shortanswer">إجابة قصيرة</option>
                  <option value="essay">مقالي</option>
                </select>
              </div>

              <div className="form-group">
                <label>الدرجة</label>
                <input 
                  type="number" 
                  value={newQuestion.marks}
                  onChange={(e) => setNewQuestion({...newQuestion, marks: e.target.value})}
                  min="1"
                />
              </div>
            </div>

            {newQuestion.type === 'mcq' && (
              <div className="options-group">
                <label>خيارات الإجابة</label>
                {newQuestion.options.map((option, index) => (
                  <div key={index} className="option-item">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={newQuestion.correctAnswer === index}
                      onChange={() => setNewQuestion({...newQuestion, correctAnswer: index})}
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...newQuestion.options];
                        newOptions[index] = e.target.value;
                        setNewQuestion({...newQuestion, options: newOptions});
                      }}
                      placeholder={`الخيار ${index + 1}`}
                    />
                    {newQuestion.options.length > 2 && (
                      <button 
                        className="remove-option"
                        onClick={() => {
                          const newOptions = [...newQuestion.options];
                          newOptions.splice(index, 1);
                          setNewQuestion({
                            ...newQuestion, 
                            options: newOptions,
                            correctAnswer: Math.min(newQuestion.correctAnswer, newOptions.length - 1)
                          });
                        }}
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                ))}
                {newQuestion.options.length < 6 && (
                  <button 
                    className="add-option"
                    onClick={() => setNewQuestion({
                      ...newQuestion, 
                      options: [...newQuestion.options, '']
                    })}
                  >
                    <FiPlus /> إضافة خيار
                  </button>
                )}
              </div>
            )}

            <div className="form-actions">
              <button className="cancel-btn" onClick={() => setShowQuestionForm(false)}>
                إلغاء
              </button>
              <button className="save-btn" onClick={handleAddQuestion}>
                حفظ السؤال
              </button>
            </div>
          </div>
        </div>
      )}

      {gradingAssignment && (
        <div className="modal-overlay">
          <div className="grading-modal">
            <h3>تصحيح الواجب: {gradingAssignment.title}</h3>
            
            <div className="grading-header">
              <div className="submission-info">
                <span>الطالب: أحمد محمد</span>
                <span>الرقم الجامعي: 2023001</span>
                <span>تاريخ التقديم: 2023-05-20</span>
              </div>
              <div className="marks-input">
                <label>الدرجة (من {gradingAssignment.totalMarks})</label>
                <input type="number" min="0" max={gradingAssignment.totalMarks} />
              </div>
            </div>

            <div className="submission-content">
              <h4>إجابة الطالب:</h4>
              <div className="answer-text">
                <p>هذا نموذج لإجابة الطالب على الواجب المكلف. يمكن للمدرس هنا رؤية ما كتبه الطالب وتقييم الإجابة ومنح الدرجة المناسبة.</p>
              </div>

              <h4>ملاحظات التصحيح:</h4>
              <textarea 
                placeholder="أدخل ملاحظاتك على إجابة الطالب..."
                rows="4"
              ></textarea>
            </div>

            <div className="grading-actions">
              <button className="cancel-btn" onClick={() => setGradingAssignment(null)}>
                إلغاء
              </button>
              <button className="save-btn">
                حفظ التصحيح
              </button>
              <button className="next-btn">
                التالي <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exams;