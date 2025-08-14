import React, { useState } from 'react';
import { 
  FaBook, FaCalendarAlt, FaUpload, FaCheckCircle, 
  FaSearch, FaFilter, FaDownload, FaPrint, 
  FaEdit, FaTrash, FaClipboardList, FaUserGraduate
} from 'react-icons/fa';
import './Assignments.scss';

const Assignments = () => {
  
  const [activeTab, setActiveTab] = useState('create');
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    subject: '',
    class: '',
    dueDate: '',
    description: '',
    attachments: []
  });

  // بيانات المثال
  const subjects = ['الرياضيات', 'الفيزياء', 'الكيمياء', 'اللغة العربية'];
  const classes = ['الصف 10 أ', 'الصف 10 ب', 'الصف 11 أ', 'الصف 11 ب'];
  const students = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    name: `الطالب ${i + 1}`,
    submitted: Math.random() > 0.3,
    graded: Math.random() > 0.5,
    grade: Math.floor(Math.random() * 50) + 50
  }));

  // إنشاء واجب جديد
  const createAssignment = () => {
    const assignment = {
      id: Date.now(),
      ...newAssignment,
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    setAssignments([...assignments, assignment]);
    setNewAssignment({
      title: '',
      subject: '',
      class: '',
      dueDate: '',
      description: '',
      attachments: []
    });
  };

  // حذف واجب
  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  // رفع ملف
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setNewAssignment({
      ...newAssignment,
      attachments: [...newAssignment.attachments, ...files]
    });
  };

  // تسليم الواجب
  const gradeSubmission = (studentId, grade) => {
    setSubmissions(submissions.map(s => 
      s.id === studentId ? { ...s, graded: true, grade } : s
    ));
  };

  return (
    <div className="assignments-dashboard">
      {/* شريط التبويبات */}
      <div className="tabs-container">
        <button 
          className={`tab ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          <FaBook /> إنشاء واجب جديد
        </button>
        <button 
          className={`tab ${activeTab === 'submissions' ? 'active' : ''}`}
          onClick={() => setActiveTab('submissions')}
        >
          <FaClipboardList /> تسليمات الطلاب
        </button>
      </div>

      {/* قسم إنشاء الواجبات */}
      {activeTab === 'create' && (
        <div className="create-assignment">
          <div className="assignment-form">
            <h3><FaBook /> إنشاء واجب جديد</h3>
            
            <div className="form-group">
              <label>عنوان الواجب</label>
              <input
                type="text"
                value={newAssignment.title}
                onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
                placeholder="أدخل عنوان الواجب"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>المادة الدراسية</label>
                <select
                  value={newAssignment.subject}
                  onChange={(e) => setNewAssignment({...newAssignment, subject: e.target.value})}
                >
                  <option value="">اختر المادة</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>الصف الدراسي</label>
                <select
                  value={newAssignment.class}
                  onChange={(e) => setNewAssignment({...newAssignment, class: e.target.value})}
                >
                  <option value="">اختر الصف</option>
                  {classes.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>موعد التسليم</label>
              <input
                type="datetime-local"
                value={newAssignment.dueDate}
                onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>تعليمات الواجب</label>
              <textarea
                rows="5"
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})}
                placeholder="أدخل تعليمات الواجب..."
              />
            </div>

            <div className="form-group">
              <label>إرفاق ملفات</label>
              <div className="file-upload">
                <label className="upload-btn">
                  <FaUpload /> اختر ملفات
                  <input 
                    type="file" 
                    multiple 
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                </label>
                {newAssignment.attachments.length > 0 && (
                  <div className="attachments-list">
                    {newAssignment.attachments.map((file, index) => (
                      <div key={index} className="attachment-item">
                        <span>{file.name}</span>
                        <button 
                          className="remove-btn"
                          onClick={() => setNewAssignment({
                            ...newAssignment,
                            attachments: newAssignment.attachments.filter((_, i) => i !== index)
                          })}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button 
              className="submit-btn"
              onClick={createAssignment}
              disabled={!newAssignment.title || !newAssignment.subject || !newAssignment.class}
            >
              <FaCheckCircle /> نشر الواجب
            </button>
          </div>

          <div className="assignments-list">
            <h3><FaClipboardList /> الواجبات المنشورة</h3>
            <div className="search-filter">
              <div className="search-box">
                <FaSearch />
                <input type="text" placeholder="ابحث عن واجب..." />
              </div>
              <div className="filter">
                <FaFilter />
                <select>
                  <option>جميع المواد</option>
                  {subjects.map(subject => (
                    <option key={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>

            {assignments.length > 0 ? (
              <div className="assignments-grid">
                {assignments.map(assignment => (
                  <div key={assignment.id} className="assignment-card">
                    <div className="card-header">
                      <h4>{assignment.title}</h4>
                      <div className="actions">
                        <button className="edit-btn">
                          <FaEdit />
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => deleteAssignment(assignment.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    <div className="card-body">
                      <p className="subject">{assignment.subject} - {assignment.class}</p>
                      <p className="due-date">
                        <FaCalendarAlt /> {new Date(assignment.dueDate).toLocaleString('ar-EG')}
                      </p>
                      <p className="description">{assignment.description}</p>
                      {assignment.attachments.length > 0 && (
                        <div className="attachments">
                          <span>الملفات المرفقة: {assignment.attachments.length}</span>
                        </div>
                      )}
                    </div>
                    <div className="card-footer">
                      <span className="status active">نشط</span>
                      <button className="view-submissions">
                        عرض التسليمات
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-assignments">
                <img src="/images/no-assignments.svg" alt="لا توجد واجبات" />
                <p>لا توجد واجبات منشورة حالياً</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* قسم تسليمات الطلاب */}
      {activeTab === 'submissions' && (
        <div className="submissions-section">
          <div className="section-header">
            <h3><FaUserGraduate /> تسليمات الطلاب</h3>
            <div className="controls">
              <div className="search-filter">
                <div className="search-box">
                  <FaSearch />
                  <input type="text" placeholder="ابحث عن طالب..." />
                </div>
                <div className="filter">
                  <FaFilter />
                  <select>
                    <option>جميع الواجبات</option>
                    {assignments.map(a => (
                      <option key={a.id}>{a.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="export-btn">
                <FaDownload /> تصدير التقرير
              </button>
            </div>
          </div>

          <div className="submissions-table">
            <div className="table-header">
              <div className="col-name">اسم الطالب</div>
              <div className="col-assignment">الواجب</div>
              <div className="col-status">الحالة</div>
              <div className="col-grade">التقدير</div>
              <div className="col-date">تاريخ التسليم</div>
              <div className="col-actions">الإجراءات</div>
            </div>

            {students.map(student => (
              <div key={student.id} className="table-row">
                <div className="col-name">
                  <div className="student-info">
                    <img 
                      src={`https://i.pravatar.cc/40?img=${student.id}`} 
                      alt={student.name} 
                      className="avatar"
                    />
                    <span>{student.name}</span>
                  </div>
                </div>
                <div className="col-assignment">
                  {assignments.length > 0 ? assignments[0].title : 'واجب الرياضيات'}
                </div>
                <div className="col-status">
                  <span className={`status ${student.submitted ? 'submitted' : 'pending'}`}>
                    {student.submitted ? 'تم التسليم' : 'لم يسلم'}
                  </span>
                </div>
                <div className="col-grade">
                  {student.graded ? (
                    <span className="grade">{student.grade}/100</span>
                  ) : (
                    <input 
                      type="number" 
                      min="0" 
                      max="100" 
                      placeholder="أدخل التقدير"
                      onChange={(e) => gradeSubmission(student.id, e.target.value)}
                    />
                  )}
                </div>
                <div className="col-date">
                  {student.submitted ? '2023-06-15' : '--'}
                </div>
                <div className="col-actions">
                  <button className="view-btn">
                    عرض الواجب
                  </button>
                  {!student.graded && student.submitted && (
                    <button 
                      className="grade-btn"
                      onClick={() => gradeSubmission(student.id, 80)}
                    >
                      تصحيح
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;