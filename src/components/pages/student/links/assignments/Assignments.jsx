import React, { useState } from 'react';
import {
  FiBook,
  FiCalendar,
  FiClock,
  FiUpload,
  FiCheckCircle,
  FiAlertCircle,
  FiFileText,
  FiPercent,
  FiAward,
  FiChevronDown,
  FiChevronUp,
  FiDownload,
  FiInfo,FiEdit,FiUser
} from 'react-icons/fi';
import './Assignments.scss';

const Assignments = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [expandedAssignment, setExpandedAssignment] = useState(null);

  // بيانات الواجبات
  const assignmentsData = {
    pending: [
      {
        id: 1,
        title: "حل تمارين الوحدة الثالثة - الرياضيات",
        course: "الرياضيات",
        instructor: "أ. أحمد محمد",
        dueDate: "2023-12-20",
        dueTime: "11:59 م",
        status: "لم يتم التسليم",
        type: "ملف PDF",
        points: 20,
        description: "حل جميع التمارين في الصفحات 45-50 من الكتاب المدرسي. يجب أن يكون الحل بخط اليد وتصويره بصيغة PDF.",
        attachments: ["unit3-exercises.pdf"]
      },
      {
        id: 2,
        title: "تقرير التجربة العملية - الفيزياء",
        course: "الفيزياء",
        instructor: "د. سامي علي",
        dueDate: "2023-12-18",
        dueTime: "09:00 ص",
        status: "لم يتم التسليم",
        type: "مستند Word",
        points: 15,
        description: "كتابة تقرير عن التجربة العملية التي تم إجراؤها الأسبوع الماضي. يجب أن يحتوي على الملاحظات والتحليل والاستنتاجات.",
        attachments: ["lab-guidelines.docx"]
      }
    ],
    submitted: [
      {
        id: 3,
        title: "تحليل القصة القصيرة - اللغة العربية",
        course: "اللغة العربية",
        instructor: "أ. فاطمة خالد",
        dueDate: "2023-12-10",
        submittedDate: "2023-12-09",
        status: "مسلم",
        grade: null,
        type: "مستند Word",
        points: 25,
        feedback: "جاري التصحيح، سيتم الإعلان عن النتيجة قريبًا"
      },
      {
        id: 4,
        title: "بحث عن الثورة الصناعية - التاريخ",
        course: "التاريخ",
        instructor: "أ. محمد حسن",
        dueDate: "2023-12-05",
        submittedDate: "2023-12-04",
        status: "مسلم",
        grade: 18,
        type: "عرض تقديمي",
        points: 30,
        feedback: "عمل ممتاز ولكن ينقصه بعض التفاصيل عن التأثير الاجتماعي"
      }
    ],
    graded: [
      {
        id: 5,
        title: "تحليل البيانات - الإحصاء",
        course: "الإحصاء",
        instructor: "د. نادية أحمد",
        dueDate: "2023-11-28",
        submittedDate: "2023-11-27",
        gradedDate: "2023-11-30",
        status: "مصحح",
        grade: 28,
        type: "ملف Excel",
        points: 30,
        feedback: "تحليل دقيق مع استخدام ممتاز للرسوم البيانية"
      }
    ]
  };

  const toggleAssignmentDetails = (assignmentId) => {
    setExpandedAssignment(expandedAssignment === assignmentId ? null : assignmentId);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'لم يتم التسليم':
        return <span className="status-badge not-submitted"><FiAlertCircle /> لم يتم التسليم</span>;
      case 'مسلم':
        return <span className="status-badge submitted"><FiCheckCircle /> مسلم</span>;
      case 'مصحح':
        return <span className="status-badge graded"><FiAward /> مصحح</span>;
      default:
        return <span className="status-badge">غير معروف</span>;
    }
  };

  const formatDueDateTime = (date, time) => {
    return `${date} - ${time}`;
  };

  return (
    <div className="assignments-container">
      <div className="assignments-header">
        <h1><FiBook /> الواجبات الدراسية</h1>
        <div className="assignments-tabs">
          <button
            className={`tab-btn ${activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            الواجبات المعلقة
          </button>
          <button
            className={`tab-btn ${activeTab === 'submitted' ? 'active' : ''}`}
            onClick={() => setActiveTab('submitted')}
          >
            الواجبات المسلمة
          </button>
          <button
            className={`tab-btn ${activeTab === 'graded' ? 'active' : ''}`}
            onClick={() => setActiveTab('graded')}
          >
            الواجبات المصححة
          </button>
        </div>
      </div>

      <div className="assignments-content">
        {assignmentsData[activeTab].length > 0 ? (
          <div className="assignments-list">
            {assignmentsData[activeTab].map(assignment => (
              <div 
                className={`assignment-card ${expandedAssignment === assignment.id ? 'expanded' : ''}`} 
                key={assignment.id}
              >
                <div className="assignment-main">
                  <div className="assignment-info">
                    <h3>{assignment.title}</h3>
                    <div className="assignment-meta">
                      <span><FiBook /> {assignment.course}</span>
                      <span><FiUser /> {assignment.instructor}</span>
                      <span><FiFileText /> {assignment.type}</span>
                    </div>
                  </div>

                  <div className="assignment-status">
                    <div className="due-date">
                      <FiCalendar />
                      <span>
                        {activeTab === 'pending' ? 
                          `موعد التسليم: ${formatDueDateTime(assignment.dueDate, assignment.dueTime)}` : 
                          `تم التسليم: ${assignment.submittedDate}`}
                      </span>
                    </div>
                    {getStatusBadge(assignment.status)}
                  </div>

                  <button 
                    className="toggle-details-btn"
                    onClick={() => toggleAssignmentDetails(assignment.id)}
                  >
                    {expandedAssignment === assignment.id ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </div>

                {expandedAssignment === assignment.id && (
                  <div className="assignment-details">
                    <div className="details-section">
                      <h4>تفاصيل الواجب:</h4>
                      <p>{assignment.description || "لا توجد تفاصيل إضافية."}</p>
                    </div>

                    {assignment.attachments && (
                      <div className="attachments-section">
                        <h4>المرفقات:</h4>
                        <div className="attachments-list">
                          {assignment.attachments.map((file, index) => (
                            <div className="attachment-item" key={index}>
                              <FiFileText />
                              <span>{file}</span>
                              <button className="download-btn">
                                <FiDownload /> تحميل
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {(assignment.grade !== undefined || assignment.feedback) && (
                      <div className="grading-section">
                        <h4>التقييم:</h4>
                        {assignment.grade !== null ? (
                          <div className="grade-display">
                            <span className="grade">{assignment.grade}</span>
                            <span className="total">/ {assignment.points}</span>
                            <span className="percentage">
                              ({Math.round((assignment.grade / assignment.points) * 100)}%)
                            </span>
                          </div>
                        ) : (
                          <div className="correcting-status">
                            <FiInfo /> {assignment.feedback}
                          </div>
                        )}
                        {assignment.feedback && assignment.grade !== null && (
                          <div className="feedback">
                            <p>{assignment.feedback}</p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="actions-section">
                      {activeTab === 'pending' && (
                        <button className="submit-btn">
                          <FiUpload /> تسليم الواجب
                        </button>
                      )}
                      {activeTab === 'submitted' && assignment.grade === null && (
                        <button className="edit-btn">
                          <FiEdit /> تعديل التسليم
                        </button>
                      )}
                      {assignment.grade !== null && (
                        <button className="download-btn">
                          <FiDownload /> تنزيل الواجب المصحح
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="no-assignments">
            <img src="/images/no-assignments.svg" alt="لا توجد واجبات" />
            <h3>لا توجد واجبات {activeTab === 'pending' ? 'معلقة' : activeTab === 'submitted' ? 'مسلمة' : 'مصححة'}</h3>
            <p>سيتم عرض الواجبات هنا عندما تتوفر</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;