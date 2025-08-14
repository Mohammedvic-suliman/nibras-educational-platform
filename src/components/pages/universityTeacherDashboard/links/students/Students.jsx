import React, { useState, useEffect } from 'react';
import { 
  FiUsers, FiMail, FiPhone, FiBook, FiCheckCircle, 
  FiSearch, FiFilter, FiDownload, FiPrinter, 
  FiSend, FiUser, FiClock, FiCalendar 
} from 'react-icons/fi';
import { BsThreeDotsVertical, BsGraphUp } from 'react-icons/bs';
import './Students.scss';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('CS401');
  const [searchTerm, setSearchTerm] = useState('');
  const [attendanceModal, setAttendanceModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [attendanceData, setAttendanceData] = useState({});

  // بيانات نموذجية للطلاب
  useEffect(() => {
    const mockStudents = [
      {
        id: 1,
        name: "أحمد محمد علي",
        studentId: "202010001",
        email: "202010001@university.edu",
        phone: "+966501234567",
        courses: ["CS401", "CS402"],
        attendance: {
          CS401: { present: 12, absent: 2, percentage: 85.7 },
          CS402: { present: 10, absent: 1, percentage: 90.9 }
        }
      },
      {
        id: 2,
        name: "سارة عبدالله سالم",
        studentId: "202010002",
        email: "202010002@university.edu",
        phone: "+966502345678",
        courses: ["CS401", "CS403"],
        attendance: {
          CS401: { present: 11, absent: 3, percentage: 78.6 },
          CS403: { present: 8, absent: 0, percentage: 100 }
        }
      },
      {
        id: 3,
        name: "خالد سعيد أحمد",
        studentId: "202010003",
        email: "202010003@university.edu",
        phone: "+966503456789",
        courses: ["CS401", "CS402", "CS403"],
        attendance: {
          CS401: { present: 14, absent: 0, percentage: 100 },
          CS402: { present: 9, absent: 2, percentage: 81.8 },
          CS403: { present: 7, absent: 1, percentage: 87.5 }
        }
      }
    ];
    
    setStudents(mockStudents);
  }, []);

  // تصفية الطلاب حسب المقرر والبحث
  const filteredStudents = students.filter(student => 
    student.courses.includes(selectedCourse) &&
    (student.name.includes(searchTerm) || 
     student.studentId.includes(searchTerm))
  );

  // تسجيل الحضور
  const recordAttendance = (status) => {
    if (selectedStudent) {
      const updatedStudents = students.map(student => {
        if (student.id === selectedStudent.id) {
          const updatedAttendance = {
            ...student.attendance,
            [selectedCourse]: {
              ...student.attendance[selectedCourse],
              present: status ? 
                student.attendance[selectedCourse].present + 1 :
                student.attendance[selectedCourse].present,
              absent: !status ? 
                student.attendance[selectedCourse].absent + 1 :
                student.attendance[selectedCourse].absent,
              percentage: calculatePercentage(
                status ? 
                  student.attendance[selectedCourse].present + 1 :
                  student.attendance[selectedCourse].present,
                !status ? 
                  student.attendance[selectedCourse].absent + 1 :
                  student.attendance[selectedCourse].absent
              )
            }
          };
          return { ...student, attendance: updatedAttendance };
        }
        return student;
      });
      setStudents(updatedStudents);
      setAttendanceModal(false);
    }
  };

  const calculatePercentage = (present, absent) => {
    const total = present + absent;
    return total > 0 ? Math.round((present / total) * 100) : 0;
  };

  // إرسال تنبيه للطالب
  const sendAlert = (studentId) => {
    console.log(`تم إرسال تنبيه للطالب ${studentId}`);
  };

  return (
    <div className="students-management">
      {/* شريط التحكم */}
      <div className="control-bar">
        <h2><FiUsers /> إدارة الطلاب</h2>
        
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
            
            <select 
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="course-select"
            >
              <option value="CS401">هندسة البرمجيات (CS401)</option>
              <option value="CS402">قواعد البيانات (CS402)</option>
              <option value="CS403">الذكاء الاصطناعي (CS403)</option>
            </select>
            
            <button className="filter-btn">
              <FiFilter /> فلتر
            </button>
          </div>
          
          <div className="actions">
            <button className="action-btn">
              <FiDownload /> تصدير
            </button>
            <button className="action-btn">
              <FiPrinter /> طباعة
            </button>
          </div>
        </div>
      </div>
      
      {/* جدول الطلاب */}
      <div className="students-table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>اسم الطالب</th>
              <th>الرقم الجامعي</th>
              <th>البريد الجامعي</th>
              <th>الحضور</th>
              <th>التواصل</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>
                  <div className="student-info">
                    <div className="avatar">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span>{student.name}</span>
                  </div>
                </td>
                <td>{student.studentId}</td>
                <td>
                  <a href={`mailto:${student.email}`} className="email-link">
                    <FiMail /> {student.email}
                  </a>
                </td>
                <td>
                  <div className="attendance-info">
                    <div className="attendance-bar">
                      <div 
                        className="attendance-progress"
                        style={{ 
                          width: `${student.attendance[selectedCourse]?.percentage || 0}%`,
                          backgroundColor: student.attendance[selectedCourse]?.percentage >= 80 ? 
                            '#4CAF50' : student.attendance[selectedCourse]?.percentage >= 60 ? 
                            '#FFC107' : '#F44336'
                        }}
                      ></div>
                    </div>
                    <span className="attendance-percentage">
                      {student.attendance[selectedCourse]?.percentage || 0}%
                    </span>
                  </div>
                </td>
                <td>
                  <div className="contact-actions">
                    <button className="icon-btn">
                      <FiMail />
                    </button>
                    <button className="icon-btn">
                      <FiPhone />
                    </button>
                  </div>
                </td>
                <td>
                  <div className="student-actions">
                    <button 
                      className="action-btn"
                      onClick={() => {
                        setSelectedStudent(student);
                        setAttendanceModal(true);
                      }}
                    >
                      <FiCheckCircle /> حضور
                    </button>
                    <button className="more-btn">
                      <BsThreeDotsVertical />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* نافذة تسجيل الحضور */}
      {attendanceModal && (
        <div className="modal-overlay">
          <div className="attendance-modal">
            <div className="modal-header">
              <h3>تسجيل الحضور</h3>
              <button 
                className="close-btn"
                onClick={() => setAttendanceModal(false)}
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              <div className="student-info">
                <div className="avatar large">
                  {selectedStudent?.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="details">
                  <h4>{selectedStudent?.name}</h4>
                  <p>{selectedStudent?.studentId}</p>
                  <p>{selectedCourse}</p>
                </div>
              </div>
              
              <div className="attendance-stats">
                <div className="stat-card">
                  <div className="stat-icon present">
                    <FiCheckCircle />
                  </div>
                  <div className="stat-info">
                    <h4>{selectedStudent?.attendance[selectedCourse]?.present || 0}</h4>
                    <p>حضور</p>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon absent">
                    <FiClock />
                  </div>
                  <div className="stat-info">
                    <h4>{selectedStudent?.attendance[selectedCourse]?.absent || 0}</h4>
                    <p>غياب</p>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon percentage">
                    <BsGraphUp />
                  </div>
                  <div className="stat-info">
                    <h4>{selectedStudent?.attendance[selectedCourse]?.percentage || 0}%</h4>
                    <p>نسبة الحضور</p>
                  </div>
                </div>
              </div>
              
              <div className="attendance-actions">
                <button 
                  className="present-btn"
                  onClick={() => recordAttendance(true)}
                >
                  <FiCheckCircle /> تسجيل حضور
                </button>
                <button 
                  className="absent-btn"
                  onClick={() => recordAttendance(false)}
                >
                  <FiClock /> تسجيل غياب
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;