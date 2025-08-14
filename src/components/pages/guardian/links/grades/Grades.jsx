import React, { useState } from 'react';
import { 
  FiBook, FiBarChart2, FiTrendingUp, FiTrendingDown, 
  FiDownload, FiPrinter, FiCalendar, FiAward, 
  FiPieChart, FiFilter, FiChevronRight, FiStar
} from 'react-icons/fi';
import { 
  RadialBarChart, RadialBar, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell, PieChart, Pie 
} from 'recharts';
import { AnimatePresence, motion } from 'framer-motion';
import './Grades.scss';

const Grades = () => {
  const [activeStudent, setActiveStudent] = useState(0);
  const [activeTerm, setActiveTerm] = useState(0);
  const [viewMode, setViewMode] = useState('detailed');
  const [expandedSubject, setExpandedSubject] = useState(null);

  const students = [
    {
      id: 1,
      name: "أحمد محمد",
      school: "مدرسة النخبة الثانوية",
      grade: "الصف العاشر - قسم العلوم",
      avatar: "https://randomuser.me/api/portraits/boy/1.jpg",
      performance: "متفوق",
      terms: [
        {
          name: "الفصل الأول 2023",
          startDate: "01/09/2023",
          endDate: "15/12/2023",
          subjects: [
            { 
              name: "الرياضيات", 
              grade: 98, max: 100, 
              average: 82, rank: 3, 
              trend: "up",
              teacher: "أ. خالد أحمد",
              exams: [
                { name: "امتحان منتصف الفصل", grade: 95, date: "15/10/2023" },
                { name: "امتحان نهاية الفصل", grade: 100, date: "10/12/2023" }
              ],
              assignments: [
                { name: "الواجب الأسبوعي 1", grade: 100, status: "مكتمل" },
                { name: "مشروع العمليات الحسابية", grade: 95, status: "مكتمل" }
              ]
            },
            {
              name: "العلوم",
              grade: 92,
              max: 100,
              average: 85,
              rank: 5,
              trend: "up",
              teacher: "أ. سارة عبدالله",
              exams: [
                { name: "امتحان منتصف الفصل", grade: 90, date: "18/10/2023" },
                { name: "امتحان نهاية الفصل", grade: 94, date: "12/12/2023" }
              ],
              assignments: [
                { name: "تقرير التجارب", grade: 95, status: "مكتمل" },
                { name: "مشروع البحث العلمي", grade: 90, status: "مكتمل" }
              ]
            }
          ],
          overall: {
            average: 96.5,
            classAverage: 85.2,
            rank: 2,
            totalStudents: 35,
            attendance: 98.7,
            behavior: "ممتاز",
            comments: "أداء متميز وحضور منتظم. يستمر في التميز العلمي والأخلاقي."
          }
        }
      ]
    },
    {
      id: 2,
      name: "مريم علي",
      school: "مدرسة الأجيال الدولية",
      grade: "الصف الثاني عشر - قسم الأدبي",
      avatar: "https://randomuser.me/api/portraits/girl/22.jpg",
      performance: "متميز",
      terms: [
        {
          name: "الفصل الأول 2023",
          startDate: "01/09/2023",
          endDate: "15/12/2023",
          subjects: [
            { 
              name: "اللغة العربية", 
              grade: 95, max: 100, 
              average: 78, rank: 2, 
              trend: "up",
              teacher: "أ. فاطمة حسن",
              exams: [
                { name: "امتحان منتصف الفصل", grade: 92, date: "16/10/2023" },
                { name: "امتحان نهاية الفصل", grade: 98, date: "11/12/2023" }
              ],
              assignments: [
                { name: "تحليل النصوص", grade: 95, status: "مكتمل" },
                { name: "بحث الأدب العربي", grade: 100, status: "مكتمل" }
              ]
            },
            {
              name: "التاريخ",
              grade: 88,
              max: 100,
              average: 75,
              rank: 8,
              trend: "up",
              teacher: "أ. محمد عمر",
              exams: [
                { name: "امتحان منتصف الفصل", grade: 85, date: "17/10/2023" },
                { name: "امتحان نهاية الفصل", grade: 91, date: "13/12/2023" }
              ],
              assignments: [
                { name: "تقرير تاريخي", grade: 90, status: "مكتمل" },
                { name: "خطة البحث", grade: 85, status: "مكتمل" }
              ]
            }
          ],
          overall: {
            average: 91.5,
            classAverage: 78.3,
            rank: 5,
            totalStudents: 30,
            attendance: 97.2,
            behavior: "ممتاز",
            comments: "أداء متميز في المواد الأدبية مع التزام ممتاز بالحضور."
          }
        }
      ]
    }
  ];

  const prepareSubjectData = () => {
    return students[activeStudent].terms[activeTerm].subjects.map(subject => ({
      name: subject.name,
      grade: subject.grade,
      average: subject.average,
      max: subject.max
    }));
  };

  const prepareRadialData = () => {
    const overall = students[activeStudent].terms[activeTerm].overall;
    return [
      { name: 'المعدل', value: overall.average, fill: '#1fc675' },
      { name: 'معدل الفصل', value: overall.classAverage, fill: '#8884d8' },
      { name: 'الحد الأقصى', value: 100, fill: '#e6e6e6' }
    ];
  };

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const toggleSubjectExpand = (index) => {
    setExpandedSubject(expandedSubject === index ? null : index);
  };

  return (
    <div className="grades-premium">
      <div className="grades-header">
        <motion.div 
          className="header-content"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>
            <FiAward className="header-icon" />
            <span>التقارير الأكاديمية المتميزة</span>
          </h1>
          <p>نظرة شاملة على أداء الأبناء في جميع المواد</p>
        </motion.div>
        
        <div className="header-actions">
          <button className="action-btn export">
            <FiDownload size={18} />
            <span>تصدير PDF</span>
          </button>
          <button className="action-btn print">
            <FiPrinter size={18} />
            <span>طباعة التقرير</span>
          </button>
        </div>
      </div>

      <motion.div 
        className="student-profile-card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="profile-header">
          <div className="avatar-container">
            <img 
              src={students[activeStudent].avatar} 
              alt={students[activeStudent].name} 
              className="student-avatar"
            />
            <div className="performance-badge">
              <FiStar className="star-icon" />
              <span>{students[activeStudent].performance}</span>
            </div>
          </div>
          
          <div className="profile-info">
            <h2>{students[activeStudent].name}</h2>
            <p className="institution">{students[activeStudent].school}</p>
            <div className="meta-info">
              <span className="grade-level">{students[activeStudent].grade}</span>
              <span className="divider">|</span>
              <span className="term-dates">
                {students[activeStudent].terms[activeTerm].startDate} - {students[activeStudent].terms[activeTerm].endDate}
              </span>
            </div>
          </div>
          
          <div className="quick-stats">
            <div className="stat-item">
              <span className="stat-label">المعدل</span>
              <span className="stat-value highlight">
                {students[activeStudent].terms[activeTerm].overall.average}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">الترتيب</span>
              <span className="stat-value">
                {students[activeStudent].terms[activeTerm].overall.rank} / {' '}
                {students[activeStudent].terms[activeTerm].overall.totalStudents}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">الحضور</span>
              <span className="stat-value">
                {students[activeStudent].terms[activeTerm].overall.attendance}%
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grades-content">
        <div className="view-controls">
          <div className="term-selector">
            {students[activeStudent].terms.map((term, index) => (
              <button
                key={index}
                className={`term-tab ${activeTerm === index ? 'active' : ''}`}
                onClick={() => setActiveTerm(index)}
              >
                {term.name}
              </button>
            ))}
          </div>
          
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'detailed' ? 'active' : ''}`}
              onClick={() => setViewMode('detailed')}
            >
              <FiBook size={16} />
              <span>عرض مفصل</span>
            </button>
            <button 
              className={`view-btn ${viewMode === 'analytics' ? 'active' : ''}`}
              onClick={() => setViewMode('analytics')}
            >
              <FiBarChart2 size={16} />
              <span>التحليلات</span>
            </button>
          </div>
        </div>

        {viewMode === 'detailed' ? (
          <motion.div 
            className="detailed-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="subjects-list">
              {students[activeStudent].terms[activeTerm].subjects.map((subject, index) => (
                <motion.div 
                  key={index}
                  className={`subject-card ${expandedSubject === index ? 'expanded' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div 
                    className="subject-header"
                    onClick={() => toggleSubjectExpand(index)}
                  >
                    <div className="subject-title">
                      <FiBook className="subject-icon" />
                      <h3>{subject.name}</h3>
                      <span className="teacher-name">{subject.teacher}</span>
                    </div>
                    
                    <div className="subject-stats">
                      <div className="grade-display">
                        <span className="current-grade">{subject.grade}</span>
                        <span className="grade-separator">/</span>
                        <span className="max-grade">{subject.max}</span>
                      </div>
                      
                      <div className={`trend-indicator ${subject.trend}`}>
                        {subject.trend === 'up' ? (
                          <FiTrendingUp size={18} />
                        ) : (
                          <FiTrendingDown size={18} />
                        )}
                      </div>
                      
                      <div className="rank-badge">
                        #{subject.rank}
                      </div>
                      
                      <FiChevronRight className={`expand-icon ${expandedSubject === index ? 'expanded' : ''}`} />
                    </div>
                  </div>
                  
                  <AnimatePresence>
                    {expandedSubject === index && (
                      <motion.div 
                        className="subject-details"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="detail-section exams">
                          <h4>الامتحانات</h4>
                          <div className="exams-list">
                            {subject.exams.map((exam, examIndex) => (
                              <div key={examIndex} className="exam-item">
                                <span className="exam-name">{exam.name}</span>
                                <div className="exam-grade">
                                  <span className="grade-value">{exam.grade}</span>
                                  <span className="grade-date">{exam.date}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="detail-section assignments">
                          <h4>الواجبات والمشاريع</h4>
                          <div className="assignments-list">
                            {subject.assignments.map((assignment, assignmentIndex) => (
                              <div key={assignmentIndex} className="assignment-item">
                                <span className="assignment-name">{assignment.name}</span>
                                <div className="assignment-status">
                                  <span className={`status-badge ${assignment.status === 'مكتمل' ? 'completed' : 'pending'}`}>
                                    {assignment.status}
                                  </span>
                                  <span className="assignment-grade">{assignment.grade}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="detail-section comparison">
                          <h4>مقارنة الأداء</h4>
                          <div className="comparison-chart">
                            <ResponsiveContainer width="100%" height={200}>
                              <BarChart data={[subject]}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" hide />
                                <YAxis domain={[0, subject.max]} />
                                <Tooltip />
                                <Bar 
                                  dataKey="grade" 
                                  name="درجة الطالب" 
                                  radius={[4, 4, 0, 0]}
                                >
                                  <Cell fill="#1fc675" />
                                </Bar>
                                <Bar 
                                  dataKey="average" 
                                  name="معدل الفصل" 
                                  radius={[4, 4, 0, 0]}
                                >
                                  <Cell fill="#8884d8" />
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            className="analytics-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="analytics-grid">
              <div className="performance-summary">
                <h3>
                  <FiAward className="section-icon" />
                  ملخص الأداء
                </h3>
                
                <div className="summary-content">
                  <div className="radial-chart">
                    <ResponsiveContainer width="100%" height={300}>
                      <RadialBarChart 
                        innerRadius="20%" 
                        outerRadius="90%" 
                        data={prepareRadialData()}
                        startAngle={180} 
                        endAngle={-180}
                      >
                        <RadialBar
                          minAngle={15}
                          label={renderCustomizedLabel}
                          background
                          clockWise
                          dataKey="value"
                        >
                          {prepareRadialData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </RadialBar>
                        <Tooltip />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="summary-stats">
                    <div className="stat-item">
                      <span className="stat-label">المعدل الحالي</span>
                      <span className="stat-value">
                        {students[activeStudent].terms[activeTerm].overall.average}
                      </span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">معدل الفصل</span>
                      <span className="stat-value">
                        {students[activeStudent].terms[activeTerm].overall.classAverage}
                      </span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">الفرق</span>
                      <span className="stat-value highlight">
                        +{(students[activeStudent].terms[activeTerm].overall.average - students[activeStudent].terms[activeTerm].overall.classAverage).toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="subjects-comparison">
                <h3>
                  <FiBarChart2 className="section-icon" />
                  مقارنة المواد
                </h3>
                <div className="comparison-chart">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={prepareSubjectData()}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Bar 
                        dataKey="grade" 
                        name="درجة الطالب" 
                        radius={[4, 4, 0, 0]}
                      >
                        {prepareSubjectData().map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.grade > entry.average ? '#1fc675' : '#ff6b6b'} 
                          />
                        ))}
                      </Bar>
                      <Bar 
                        dataKey="average" 
                        name="معدل الفصل" 
                        radius={[4, 4, 0, 0]}
                        fill="#8884d8"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              <div className="teacher-comments">
                <h3>
                  <FiBook className="section-icon" />
                  ملاحظات المعلمين
                </h3>
                <div className="comments-content">
                  <p>{students[activeStudent].terms[activeTerm].overall.comments}</p>
                  <div className="behavior-rating">
                    <span className="rating-label">تقييم السلوك:</span>
                    <span className="rating-value">
                      {students[activeStudent].terms[activeTerm].overall.behavior}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="attendance-stats">
                <h3>
                  <FiCalendar className="section-icon" />
                  الحضور والانضباط
                </h3>
                <div className="attendance-content">
                  <div className="attendance-metric">
                    <span className="metric-value">
                      {students[activeStudent].terms[activeTerm].overall.attendance}%
                    </span>
                    <span className="metric-label">نسبة الحضور</span>
                  </div>
                  <div className="attendance-progress">
                    <div 
                      className="progress-bar" 
                      style={{ width: `${students[activeStudent].terms[activeTerm].overall.attendance}%` }}
                    ></div>
                  </div>
                  <div className="attendance-comparison">
                    <span className="comparison-label">أعلى من معدل المدرسة بـ</span>
                    <span className="comparison-value">+12.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Grades;