import React, { useState, useEffect } from 'react';
import { FiSend, FiSearch, FiFilter, FiAlertCircle, FiUser, FiUsers, FiMessageSquare, FiMail, FiChevronDown } from 'react-icons/fi';
import './Communication.scss';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [messages, setMessages] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    target: 'all',
    department: '',
    batch: ''
  });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // بيانات وهمية للطلاب
  const students = [
    { id: 1, name: 'أحمد محمد', department: 'هندسة الحاسوب', batch: '2023', unread: true },
    { id: 2, name: 'سارة علي', department: 'هندسة الكهرباء', batch: '2022', unread: false },
    { id: 3, name: 'محمد خالد', department: 'هندسة الميكانيك', batch: '2023', unread: true },
    { id: 4, name: 'نورا عبدالله', department: 'هندسة الحاسوب', batch: '2024', unread: false },
  ];

  // بيانات وهمية للرسائل
  const demoMessages = [
    { id: 1, studentId: 1, text: 'هل يمكن توضيح نقطة في المحاضرة الأخيرة؟', time: '10:30 ص', sent: false },
    { id: 2, studentId: 1, text: 'بالطبع، أي نقطة تحتاج توضيح؟', time: '10:35 ص', sent: true },
    { id: 3, studentId: 3, text: 'متى موعد تسليم المشروع؟', time: 'أمس', sent: false },
  ];

  // بيانات وهمية للتنبيهات
  const demoAnnouncements = [
    { id: 1, title: 'تأجيل المحاضرة', content: 'تم تأجيل محاضرة الغد إلى يوم الأحد', target: 'هندسة الحاسوب', batch: '2023', date: '2023-05-15' },
    { id: 2, title: 'موعد الامتحان', content: 'سيتم عقد امتحان منتصف الفصل يوم الثلاثاء القادم', target: 'الكل', batch: 'الكل', date: '2023-05-10' },
  ];

  useEffect(() => {
    setMessages(demoMessages);
    setAnnouncements(demoAnnouncements);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedStudent) {
      const newMsg = {
        id: messages.length + 1,
        studentId: selectedStudent.id,
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sent: true
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');
    }
  };

  const handleSendAnnouncement = () => {
    if (newAnnouncement.title.trim() && newAnnouncement.content.trim()) {
      const newAnn = {
        id: announcements.length + 1,
        ...newAnnouncement,
        date: new Date().toLocaleDateString()
      };
      setAnnouncements([...announcements, newAnn]);
      setNewAnnouncement({
        title: '',
        content: '',
        target: 'all',
        department: '',
        batch: ''
      });
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.batch.includes(searchTerm)
  );

  return (
    <div className="communication-container">
      <div className="communication-header">
        <h2>التواصل الأكاديمي</h2>
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            <FiMessageSquare /> الرسائل
          </button>
          <button
            className={`tab ${activeTab === 'announcements' ? 'active' : ''}`}
            onClick={() => setActiveTab('announcements')}
          >
            <FiAlertCircle /> التنبيهات
          </button>
        </div>
      </div>

      <div className="communication-content">
        {activeTab === 'messages' ? (
          <div className="messages-section">
            <div className="students-list">
              <div className="search-bar">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="ابحث عن طالب..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FiFilter className="filter-icon" />
              </div>
              <div className="students">
                {filteredStudents.map(student => (
                  <div
                    key={student.id}
                    className={`student-card ${selectedStudent?.id === student.id ? 'active' : ''} ${student.unread ? 'unread' : ''}`}
                    onClick={() => setSelectedStudent(student)}
                  >
                    <div className="avatar">
                      <FiUser />
                    </div>
                    <div className="info">
                      <h4>{student.name}</h4>
                      <p>{student.department} - دفعة {student.batch}</p>
                    </div>
                    {student.unread && <div className="unread-badge"></div>}
                  </div>
                ))}
              </div>
            </div>
            <div className="chat-area">
              {selectedStudent ? (
                <>
                  <div className="chat-header">
                    <div className="student-info">
                      <div className="avatar">
                        <FiUser />
                      </div>
                      <div>
                        <h3>{selectedStudent.name}</h3>
                        <p>{selectedStudent.department} - دفعة {selectedStudent.batch}</p>
                      </div>
                    </div>
                  </div>
                  <div className="messages">
                    {messages
                      .filter(msg => msg.studentId === selectedStudent.id)
                      .map(msg => (
                        <div key={msg.id} className={`message ${msg.sent ? 'sent' : 'received'}`}>
                          <p>{msg.text}</p>
                          <span className="time">{msg.time}</span>
                        </div>
                      ))}
                  </div>
                  <div className="message-input">
                    <input
                      type="text"
                      placeholder="اكتب رسالة..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button onClick={handleSendMessage}>
                      <FiSend />
                    </button>
                  </div>
                </>
              ) : (
                <div className="no-selection">
                  <FiMail size={48} />
                  <p>اختر طالباً لبدء المحادثة</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="announcements-section">
            <div className="new-announcement">
              <h3>إنشاء تنبيه جديد</h3>
              <div className="form-group">
                <label>عنوان التنبيه</label>
                <input
                  type="text"
                  placeholder="أدخل عنوان التنبيه"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>محتوى التنبيه</label>
                <textarea
                  placeholder="أدخل محتوى التنبيه"
                  value={newAnnouncement.content}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                ></textarea>
              </div>
              <div className="target-options">
                <div className="form-group">
                  <label>الهدف</label>
                  <select
                    value={newAnnouncement.target}
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, target: e.target.value})}
                  >
                    <option value="all">الكل</option>
                    <option value="department">قسم معين</option>
                    <option value="batch">دفعة معينة</option>
                  </select>
                </div>
                {newAnnouncement.target === 'department' && (
                  <div className="form-group">
                    <label>القسم</label>
                    <select
                      value={newAnnouncement.department}
                      onChange={(e) => setNewAnnouncement({...newAnnouncement, department: e.target.value})}
                    >
                      <option value="">اختر القسم</option>
                      <option value="هندسة الحاسوب">هندسة الحاسوب</option>
                      <option value="هندسة الكهرباء">هندسة الكهرباء</option>
                      <option value="هندسة الميكانيك">هندسة الميكانيك</option>
                    </select>
                  </div>
                )}
                {newAnnouncement.target === 'batch' && (
                  <div className="form-group">
                    <label>الدفعة</label>
                    <select
                      value={newAnnouncement.batch}
                      onChange={(e) => setNewAnnouncement({...newAnnouncement, batch: e.target.value})}
                    >
                      <option value="">اختر الدفعة</option>
                      <option value="2022">2022</option>
                      <option value="2023">2023</option>
                      <option value="2024">2024</option>
                    </select>
                  </div>
                )}
              </div>
              <button className="send-button" onClick={handleSendAnnouncement}>
                <FiSend /> إرسال التنبيه
              </button>
            </div>
            <div className="announcements-list">
              <h3>التنبيهات السابقة</h3>
              {announcements.map(ann => (
                <div key={ann.id} className="announcement-card">
                  <div className="announcement-header">
                    <h4>{ann.title}</h4>
                    <span className="date">{ann.date}</span>
                  </div>
                  <p className="content">{ann.content}</p>
                  <div className="announcement-footer">
                    <span className="target">
                      {ann.target === 'all' ? 'للكل' : 
                       ann.target === 'department' ? `لقسم ${ann.department}` : 
                       `لدفعة ${ann.batch}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Communication;