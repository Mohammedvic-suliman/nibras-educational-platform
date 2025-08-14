import React, { useState } from 'react';
import { 
  FiBook, FiCheckCircle, FiClock, FiAlertTriangle, 
  FiFilter, FiDownload, FiPrinter, FiChevronDown,
  FiCalendar, FiUser, FiPaperclip, FiAward, FiBarChart2,
  FiMessageSquare, FiMail, FiPercent, FiEdit3, FiEye,FiTrendingUp
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,CartesianGrid  } from 'recharts';
import './Assignments.scss';

const Assignments = () => {
  const [activeStudent, setActiveStudent] = useState(0);
  const [expandedAssignment, setExpandedAssignment] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'stats'
  const [filter, setFilter] = useState({
    status: 'all',
    priority: 'all',
    subject: 'all'
  });

  const students = [
    {
      id: 1,
      name: "أحمد محمد",
      school: "مدرسة النخبة الثانوية",
      grade: "الصف العاشر - علوم",
      avatar: "https://randomuser.me/api/portraits/boy/1.jpg",
      performance: {
        completionRate: 85,
        averageGrade: 92,
        trend: "up"
      },
      assignments: [
        {
          id: 1,
          subject: "الرياضيات",
          title: "تمارين الجبر المتقدم",
          description: "حل جميع التمارين من الصفحة 45 إلى 50 في كتاب التمارين. يجب توضيح جميع الخطوات الحسابية.",
          dueDate: "2023-11-15",
          status: "completed",
          priority: "high",
          attachments: [
            { name: "تعليمات الواجب.pdf", type: "pdf", size: "2.4MB" },
            { name: "نموذج الحل.docx", type: "doc", size: "1.2MB" }
          ],
          teacher: {
            name: "أ. خالد أحمد",
            email: "k.ahmed@school.edu",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg"
          },
          submission: {
            date: "2023-11-14",
            grade: 95,
            feedback: "عمل ممتاز، لكن هناك بعض الأخطاء في التمارين الأخيرة. يرجى مراجعة الخطوات الحسابية للتمارين 48-50.",
            comments: [
              {
                teacher: "أ. خالد أحمد",
                date: "2023-11-14",
                text: "حاول استخدام طريقة مختلفة لحل التمرين 49"
              }
            ]
          }
        },
        {
          id: 2,
          subject: "العلوم",
          title: "تقرير التجارب العلمية",
          description: "إعداد تقرير مفصل عن تجارب الفصل الأول مع تحليل النتائج والاستنتاجات. يجب أن يشمل التقرير الرسوم البيانية والصور التوضيحية.",
          dueDate: "2023-11-20",
          status: "in-progress",
          priority: "medium",
          progress: 65,
          attachments: [
            { name: "دليل كتابة التقارير.pdf", type: "pdf", size: "3.1MB" },
            { name: "نتائج التجارب.xlsx", type: "xls", size: "1.8MB" }
          ],
          teacher: {
            name: "أ. سارة عبدالله",
            email: "s.abdullah@school.edu",
            avatar: "https://randomuser.me/api/portraits/women/44.jpg"
          }
        }
      ]
    },
    {
      id: 2,
      name: "مريم علي",
      school: "مدرسة الأجيال الدولية",
      grade: "الصف الثاني عشر - أدبي",
      avatar: "https://randomuser.me/api/portraits/girl/22.jpg",
      performance: {
        completionRate: 92,
        averageGrade: 88,
        trend: "up"
      },
      assignments: [
        {
          id: 1,
          subject: "اللغة العربية",
          title: "تحليل النص الأدبي",
          description: "تحليل قصيدة 'أرض السعادة' للشاعر أحمد شوقي مع التركيز على الصور الفنية والأساليب البلاغية المستخدمة.",
          dueDate: "2023-11-18",
          status: "in-progress",
          priority: "high",
          progress: 40,
          attachments: [
            { name: "النص الأدبي.docx", type: "doc", size: "0.8MB" },
            { name: "معايير التقييم.pdf", type: "pdf", size: "1.5MB" }
          ],
          teacher: {
            name: "أ. فاطمة حسن",
            email: "f.hassan@school.edu",
            avatar: "https://randomuser.me/api/portraits/women/63.jpg"
          }
        },
        {
          id: 2,
          subject: "التاريخ",
          title: "بحث عن الحضارة الإسلامية",
          description: "إعداد بحث موسع عن إنجازات الحضارة الإسلامية في مجال العلوم خلال العصر الذهبي. يجب أن يتضمن البحث المراجع والمصادر العلمية.",
          dueDate: "2023-11-25",
          status: "pending",
          priority: "low",
          teacher: {
            name: "أ. محمد عمر",
            email: "m.omar@school.edu",
            avatar: "https://randomuser.me/api/portraits/men/55.jpg"
          }
        }
      ]
    }
  ];

  const COLORS = {
    completed: '#1fc675',
    'in-progress': '#ff9f43',
    pending: '#ff6b6b',
    high: '#ff4757',
    medium: '#ff9f43',
    low: '#1fc675'
  };

  const filteredAssignments = students[activeStudent].assignments.filter(assignment => {
    return (
      (filter.status === 'all' || assignment.status === filter.status) &&
      (filter.priority === 'all' || assignment.priority === filter.priority) &&
      (filter.subject === 'all' || assignment.subject === filter.subject)
    );
  });

  const getStatusData = () => {
    const statusCount = {
      completed: 0,
      'in-progress': 0,
      pending: 0
    };

    students[activeStudent].assignments.forEach(assignment => {
      statusCount[assignment.status]++;
    });

    return [
      { name: 'مكتمل', value: statusCount.completed, color: COLORS.completed },
      { name: 'قيد التنفيذ', value: statusCount['in-progress'], color: COLORS['in-progress'] },
      { name: 'معلق', value: statusCount.pending, color: COLORS.pending }
    ];
  };

  const getSubjectData = () => {
    const subjects = {};
    
    students[activeStudent].assignments.forEach(assignment => {
      if (!subjects[assignment.subject]) {
        subjects[assignment.subject] = 0;
      }
      subjects[assignment.subject]++;
    });

    return Object.entries(subjects).map(([subject, count]) => ({
      subject,
      count
    }));
  };

  const toggleAssignmentExpand = (id) => {
    setExpandedAssignment(expandedAssignment === id ? null : id);
  };

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="assignments-premium">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>
            <FiBook className="header-icon" />
            <span>لوحة المهام والواجبات</span>
          </h1>
          <p>إدارة ومتابعة واجبات الأبناء الدراسية</p>
        </div>
        
        <div className="header-actions">
          <button className="action-btn export">
            <FiDownload size={18} />
            <span>تصدير التقرير</span>
          </button>
          <button className="action-btn print">
            <FiPrinter size={18} />
            <span>طباعة</span>
          </button>
        </div>
      </div>

      <div className="student-profile">
        <div className="profile-card">
          <div className="avatar-container">
            <img 
              src={students[activeStudent].avatar} 
              alt={students[activeStudent].name} 
              className="student-avatar"
            />
            <div className="performance-badge">
              <span>{students[activeStudent].performance.completionRate}%</span>
              <FiTrendingUp className="trend-icon" />
            </div>
          </div>
          
          <div className="profile-info">
            <h2>{students[activeStudent].name}</h2>
            <p className="institution">{students[activeStudent].school}</p>
            <div className="meta-info">
              <span className="grade-level">{students[activeStudent].grade}</span>
              <span className="divider">|</span>
              <span className="average-grade">
                <FiAward size={14} /> {students[activeStudent].performance.averageGrade}/100
              </span>
            </div>
          </div>
        </div>

        <div className="student-switcher">
          {students.map((student, index) => (
            <button
              key={student.id}
              className={`switch-btn ${activeStudent === index ? 'active' : ''}`}
              onClick={() => {
                setActiveStudent(index);
                setExpandedAssignment(null);
              }}
            >
              <img 
                src={student.avatar} 
                alt={student.name} 
                className="mini-avatar"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="view-controls">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <FiBook size={18} />
            <span>عرض القائمة</span>
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'stats' ? 'active' : ''}`}
            onClick={() => setViewMode('stats')}
          >
            <FiBarChart2 size={18} />
            <span>الإحصائيات</span>
          </button>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>حالة الواجب:</label>
            <select 
              value={filter.status}
              onChange={(e) => setFilter({...filter, status: e.target.value})}
            >
              <option value="all">الكل</option>
              <option value="completed">مكتمل</option>
              <option value="in-progress">قيد التنفيذ</option>
              <option value="pending">معلق</option>
            </select>
          </div>

          <div className="filter-group">
            <label>الأولوية:</label>
            <select 
              value={filter.priority}
              onChange={(e) => setFilter({...filter, priority: e.target.value})}
            >
              <option value="all">الكل</option>
              <option value="high">عاجل</option>
              <option value="medium">متوسط</option>
              <option value="low">عادي</option>
            </select>
          </div>

          <div className="filter-group">
            <label>المادة الدراسية:</label>
            <select 
              value={filter.subject}
              onChange={(e) => setFilter({...filter, subject: e.target.value})}
            >
              <option value="all">الكل</option>
              {[...new Set(students[activeStudent].assignments.map(a => a.subject))].map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {viewMode === 'stats' ? (
        <div className="stats-view">
          <div className="stats-grid">
            <div className="stat-card completion-rate">
              <div className="stat-header">
                <h3>معدل الإنجاز</h3>
                <div className="stat-value">
                  {students[activeStudent].performance.completionRate}%
                </div>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={getStatusData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getStatusData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="stat-card subjects-distribution">
              <div className="stat-header">
                <h3>توزيع الواجبات حسب المادة</h3>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={getSubjectData()}
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="stat-card upcoming-deadlines">
              <div className="stat-header">
                <h3>المواعيد القادمة</h3>
              </div>
              <div className="deadlines-list">
                {students[activeStudent].assignments
                  .filter(a => a.status !== 'completed')
                  .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                  .slice(0, 3)
                  .map(assignment => (
                    <div key={assignment.id} className="deadline-item">
                      <div className="subject-badge">{assignment.subject}</div>
                      <div className="assignment-title">{assignment.title}</div>
                      <div className="due-date">
                        <FiCalendar size={14} /> {assignment.dueDate}
                      </div>
                      <div className={`priority-badge ${assignment.priority}`}>
                        {assignment.priority === 'high' ? 'عاجل' : 
                         assignment.priority === 'medium' ? 'متوسط' : 'عادي'}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="assignments-list">
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((assignment) => (
              <motion.div 
                key={assignment.id}
                className={`assignment-card ${assignment.status} ${expandedAssignment === assignment.id ? 'expanded' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className="assignment-header"
                  onClick={() => toggleAssignmentExpand(assignment.id)}
                >
                  <div className="assignment-info">
                    <div className="subject-badge">
                      {assignment.subject}
                    </div>
                    <h3>{assignment.title}</h3>
                    <div className="meta-info">
                      <span className="due-date">
                        <FiCalendar size={14} /> {assignment.dueDate}
                      </span>
                      <span className="teacher">
                        <FiUser size={14} /> {assignment.teacher.name}
                      </span>
                      <span className={`priority-badge ${assignment.priority}`}>
                        {assignment.priority === 'high' ? 'عاجل' : 
                         assignment.priority === 'medium' ? 'متوسط' : 'عادي'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="assignment-status">
                    {assignment.status === 'completed' ? (
                      <div className="status-completed">
                        <FiCheckCircle size={18} />
                        <span>مكتمل</span>
                        {assignment.submission?.grade && (
                          <span className="grade-badge">
                            {assignment.submission.grade}/100
                          </span>
                        )}
                      </div>
                    ) : assignment.status === 'in-progress' ? (
                      <div className="status-in-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${assignment.progress}%` }}
                          ></div>
                          <span className="progress-text">{assignment.progress}%</span>
                        </div>
                        <FiClock size={18} />
                      </div>
                    ) : (
                      <div className="status-pending">
                        <FiAlertTriangle size={18} />
                        <span>معلق</span>
                      </div>
                    )}
                    <FiChevronDown className={`expand-icon ${expandedAssignment === assignment.id ? 'expanded' : ''}`} />
                  </div>
                </div>

                <AnimatePresence>
                  {expandedAssignment === assignment.id && (
                    <motion.div 
                      className="assignment-details"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="details-grid">
                        <div className="description-section">
                          <h4>
                            <FiEdit3 size={16} />
                            <span>تفاصيل الواجب</span>
                          </h4>
                          <p>{assignment.description}</p>
                        </div>

                        {assignment.attachments && assignment.attachments.length > 0 && (
                          <div className="attachments-section">
                            <h4>
                              <FiPaperclip size={16} />
                              <span>المرفقات</span>
                            </h4>
                            <div className="attachments-list">
                              {assignment.attachments.map((file, index) => (
                                <div key={index} className="attachment-item">
                                  <div className="file-info">
                                    <span className={`file-icon ${file.type}`}></span>
                                    <div className="file-meta">
                                      <span className="file-name">{file.name}</span>
                                      <span className="file-size">{file.size}</span>
                                    </div>
                                  </div>
                                  <button className="download-btn">
                                    <FiDownload size={16} />
                                    <span>تحميل</span>
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {assignment.status === 'completed' && assignment.submission && (
                          <div className="submission-section">
                            <h4>
                              <FiAward size={16} />
                              <span>تسليم الواجب</span>
                            </h4>
                            <div className="submission-details">
                              <div className="detail-row">
                                <div className="detail-item">
                                  <span className="label">تاريخ التسليم:</span>
                                  <span className="value">{assignment.submission.date}</span>
                                </div>
                                <div className="detail-item">
                                  <span className="label">التقييم:</span>
                                  <span className="value grade">
                                    <FiPercent size={14} /> {assignment.submission.grade}/100
                                  </span>
                                </div>
                              </div>
                              <div className="detail-item full-width">
                                <span className="label">ملاحظات المعلم:</span>
                                <span className="value feedback">{assignment.submission.feedback}</span>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="teacher-section">
                          <h4>
                            <FiUser size={16} />
                            <span>معلومات المعلم</span>
                          </h4>
                          <div className="teacher-card">
                            <img 
                              src={assignment.teacher.avatar} 
                              alt={assignment.teacher.name} 
                              className="teacher-avatar"
                            />
                            <div className="teacher-info">
                              <h5>{assignment.teacher.name}</h5>
                              <p>{assignment.subject}</p>
                              <a href={`mailto:${assignment.teacher.email}`} className="teacher-email">
                                <FiMail size={14} /> {assignment.teacher.email}
                              </a>
                            </div>
                            <button className="message-btn">
                              <FiMessageSquare size={16} />
                              <span>مراسلة</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          ) : (
            <div className="no-assignments">
              <FiBook size={48} className="empty-icon" />
              <h3>لا توجد واجبات لعرضها</h3>
              <p>لا توجد واجبات تطابق معايير الفلترة المحددة</p>
              <button 
                className="reset-filters"
                onClick={() => setFilter({ status: 'all', priority: 'all', subject: 'all' })}
              >
                إعادة تعيين الفلتر
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Assignments;