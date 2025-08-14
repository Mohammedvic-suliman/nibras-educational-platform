import React, { useState, useEffect } from 'react';
import { 
  FiMessageSquare, FiMail, FiUser, FiCalendar, 
  FiChevronDown, FiChevronUp, FiPaperclip, 
  FiSend, FiFilter, FiPlus, FiUsers, 
  FiBook, FiClock, FiCheck, FiX 
} from 'react-icons/fi';
import './Communication.scss';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [expandedMessages, setExpandedMessages] = useState({});
  const [messages, setMessages] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [newMessage, setNewMessage] = useState({
    subject: '',
    content: '',
    attachment: null
  });
  const [meetingRequest, setMeetingRequest] = useState({
    date: '',
    time: '',
    purpose: '',
    preferredMethod: 'inPerson'
  });
  const [showNewMessageForm, setShowNewMessageForm] = useState(false);
  const [showMeetingForm, setShowMeetingForm] = useState(false);

  // بيانات افتراضية - يمكن استبدالها ببيانات حقيقية من API
  const students = [
    {
      id: 1,
      name: 'أحمد محمد',
      school: 'مدرسة النور الابتدائية',
      grade: 'الصف الرابع',
      image: 'https://randomuser.me/api/portraits/boys/1.jpg'
    },
    {
      id: 2,
      name: 'سارة محمد',
      school: 'مدرسة الأمل الثانوية',
      grade: 'الصف الأول ثانوي',
      image: 'https://randomuser.me/api/portraits/girls/1.jpg'
    }
  ];

  const schools = [
    { id: 1, name: 'مدرسة النور الابتدائية' },
    { id: 2, name: 'مدرسة الأمل الثانوية' }
  ];

 
  useEffect(() => {
    
    const sampleContacts = [
      { id: 1, name: 'إدارة المدرسة', type: 'administration', schoolId: 1 },
      { id: 2, name: 'المعلم أحمد', type: 'teacher', subject: 'الرياضيات', schoolId: 1 },
      { id: 3, name: 'المعلمة سارة', type: 'teacher', subject: 'اللغة العربية', schoolId: 1 },
      { id: 4, name: 'إدارة المدرسة', type: 'administration', schoolId: 2 },
      { id: 5, name: 'المعلم خالد', type: 'teacher', subject: 'العلوم', schoolId: 2 }
    ];

    
    const sampleMessages = [
      {
        id: 1,
        studentId: 1,
        schoolId: 1,
        recipient: 'إدارة المدرسة',
        subject: 'استفسار عن الرحلة المدرسية',
        content: 'أرغب في الاستفسار عن تفاصيل الرحلة المدرسية المزمع تنظيمها الأسبوع القادم. ما هي الأغراض المسموح بها؟ وهل هناك أي مستلزمات خاصة يحتاجها الطالب؟',
        date: '2023-10-01T14:30:00',
        status: 'read',
        replies: [
          {
            id: 1,
            sender: 'إدارة المدرسة',
            content: 'شكراً لاستفساركم. يُسمح للطالب بحمل حقيبة صغيرة تحتوي على وجبة خفيفة وزجاجة ماء. يرجى عدم إحضار أي أجهزة إلكترونية أو ألعاب.',
            date: '2023-10-02T09:15:00'
          }
        ]
      },
      {
        id: 2,
        studentId: 2,
        schoolId: 2,
        recipient: 'المعلم خالد',
        subject: 'طلب توضيح حول الواجب المنزلي',
        content: 'أود الاستفسار عن التمارين من صفحة 45 في كتاب العلوم. هل يجب حل جميع الأسئلة أم فقط الأسئلة المحددة؟',
        date: '2023-09-28T16:45:00',
        status: 'read',
        replies: []
      },
      {
        id: 3,
        studentId: 1,
        schoolId: 1,
        recipient: 'المعلم أحمد',
        subject: 'مشكلة في فهم الدرس الجديد',
        content: 'يعاني ابني من صعوبة في فهم مفهوم الكسور في الرياضيات. هل هناك أي موارد إضافية يمكن أن تساعدنا في المنزل؟',
        date: '2023-09-25T10:20:00',
        status: 'unread',
        replies: []
      }
    ];

    setContacts(sampleContacts);
    setMessages(sampleMessages);
  }, []);

  const toggleMessageExpansion = (id) => {
    setExpandedMessages(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleStudentChange = (e) => {
    setSelectedStudent(e.target.value);
  };

  const handleSchoolChange = (e) => {
    setSelectedSchool(e.target.value);
    setSelectedRecipient('');
  };

  const handleRecipientChange = (e) => {
    setSelectedRecipient(e.target.value);
  };

  const handleNewMessageChange = (e) => {
    const { name, value } = e.target;
    setNewMessage(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMeetingRequestChange = (e) => {
    const { name, value } = e.target;
    setMeetingRequest(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAttachmentChange = (e) => {
    setNewMessage(prev => ({
      ...prev,
      attachment: e.target.files[0]
    }));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    console.log('Message sent:', newMessage);
    setShowNewMessageForm(false);
    setNewMessage({ subject: '', content: '', attachment: null });
  };

  const handleSendMeetingRequest = (e) => {
    e.preventDefault();
    // هنا يمكن إرسال طلب المقابلة إلى الخادم
    console.log('Meeting request sent:', meetingRequest);
    setShowMeetingForm(false);
    setMeetingRequest({ date: '', time: '', purpose: '', preferredMethod: 'inPerson' });
  };

  const filteredMessages = messages.filter(message => {
    if (selectedStudent && message.studentId !== parseInt(selectedStudent)) return false;
    if (selectedSchool && message.schoolId !== parseInt(selectedSchool)) return false;
    if (selectedRecipient && message.recipient !== selectedRecipient) return false;
    return true;
  });

  const filteredContacts = contacts.filter(contact => {
    if (selectedSchool && contact.schoolId !== parseInt(selectedSchool)) return false;
    return true;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="communication-container">
      <div className="communication-header">
        <h2>
          <FiMessageSquare className="header-icon" />
          التواصل مع المدرسة
        </h2>
        
        <div className="header-actions">
          <button 
            className={`new-message-btn ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setShowNewMessageForm(true)}
          >
            <FiPlus /> رسالة جديدة
          </button>
          <button 
            className={`new-meeting-btn ${activeTab === 'meetings' ? 'active' : ''}`}
            onClick={() => setShowMeetingForm(true)}
          >
            <FiPlus /> طلب مقابلة
          </button>
        </div>
      </div>

      <div className="communication-filters">
        <div className="filter-group">
          <label htmlFor="student-filter">الطالب:</label>
          <select 
            id="student-filter" 
            value={selectedStudent || ''}
            onChange={handleStudentChange}
          >
            <option value="">جميع الطلاب</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.school}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="school-filter">المدرسة:</label>
          <select 
            id="school-filter" 
            value={selectedSchool || ''}
            onChange={handleSchoolChange}
          >
            <option value="">جميع المدارس</option>
            {schools.map(school => (
              <option key={school.id} value={school.id}>{school.name}</option>
            ))}
          </select>
        </div>
        
        {activeTab === 'messages' && (
          <div className="filter-group">
            <label htmlFor="recipient-filter">المرسل إليه:</label>
            <select 
              id="recipient-filter" 
              value={selectedRecipient}
              onChange={handleRecipientChange}
            >
              <option value="">الكل</option>
              {filteredContacts.map(contact => (
                <option key={contact.id} value={contact.name}>
                  {contact.name} {contact.subject ? `(${contact.subject})` : ''}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="communication-tabs">
        <button 
          className={`tab-btn ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          <FiMail className="tab-icon" />
          المراسلات
        </button>
        <button 
          className={`tab-btn ${activeTab === 'meetings' ? 'active' : ''}`}
          onClick={() => setActiveTab('meetings')}
        >
          <FiCalendar className="tab-icon" />
          طلبات المقابلة
        </button>
        <button 
          className={`tab-btn ${activeTab === 'contacts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          <FiUsers className="tab-icon" />
          جهات الاتصال
        </button>
      </div>

      <div className="communication-content">
        {activeTab === 'messages' ? (
          <div className="messages-list">
            {filteredMessages.length === 0 ? (
              <div className="empty-state">
                <FiMail className="empty-icon" />
                <p>لا توجد رسائل لعرضها</p>
              </div>
            ) : (
              filteredMessages.map(message => {
                const student = students.find(s => s.id === message.studentId);
                const school = schools.find(s => s.id === message.schoolId);
                
                return (
                  <div 
                    key={message.id} 
                    className={`message-item ${message.status === 'unread' ? 'unread' : ''}`}
                  >
                    <div 
                      className="message-header"
                      onClick={() => toggleMessageExpansion(message.id)}
                    >
                      <div className="message-meta">
                        <div className="message-icon">
                          <FiMail />
                        </div>
                        <div className="message-info">
                          <h4>{message.subject}</h4>
                          <div className="message-details">
                            {student && (
                              <span className="student-info">
                                <FiUser size={12} /> {student.name}
                              </span>
                            )}
                            {school && (
                              <span className="school-info">
                                <FiUser size={12} /> {school.name}
                              </span>
                            )}
                            <span className="recipient-info">
                              <FiUser size={12} /> إلى: {message.recipient}
                            </span>
                            <span className="date-info">
                              <FiClock size={12} /> {formatDate(message.date)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="expand-toggle">
                        {expandedMessages[message.id] ? <FiChevronUp /> : <FiChevronDown />}
                      </div>
                    </div>
                    
                    {expandedMessages[message.id] && (
                      <div className="message-details-expanded">
                        <div className="message-content">
                          <p>{message.content}</p>
                        </div>
                        
                        {message.replies.length > 0 && (
                          <div className="message-replies">
                            <h5>الردود:</h5>
                            {message.replies.map(reply => (
                              <div key={reply.id} className="reply-item">
                                <div className="reply-header">
                                  <span className="reply-sender">{reply.sender}</span>
                                  <span className="reply-date">{formatDate(reply.date)}</span>
                                </div>
                                <div className="reply-content">
                                  <p>{reply.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        <div className="message-actions">
                          <button className="reply-btn">
                            <FiSend /> رد
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : activeTab === 'meetings' ? (
          <div className="meetings-list">
            <div className="empty-state">
              <FiCalendar className="empty-icon" />
              <p>لا توجد طلبات مقابلة لعرضها</p>
            </div>
          </div>
        ) : (
          <div className="contacts-list">
            {filteredContacts.length === 0 ? (
              <div className="empty-state">
                <FiUsers className="empty-icon" />
                <p>لا توجد جهات اتصال لعرضها</p>
              </div>
            ) : (
              <div className="contacts-grid">
                {filteredContacts.map(contact => {
                  const school = schools.find(s => s.id === contact.schoolId);
                  
                  return (
                    <div key={contact.id} className="contact-card">
                      <div className="contact-icon">
                        {contact.type === 'administration' ? (
                          <FiUsers size={24} />
                        ) : (
                          <FiBook size={24} />
                        )}
                      </div>
                      <div className="contact-info">
                        <h4>{contact.name}</h4>
                        {contact.subject && (
                          <p className="contact-subject">{contact.subject}</p>
                        )}
                        {school && (
                          <p className="contact-school">{school.name}</p>
                        )}
                      </div>
                      <div className="contact-actions">
                        <button className="message-btn">
                          <FiMessageSquare /> مراسلة
                        </button>
                        <button className="meeting-btn">
                          <FiCalendar /> مقابلة
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* نموذج رسالة جديدة */}
      {showNewMessageForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>رسالة جديدة</h3>
              <button 
                className="close-btn"
                onClick={() => setShowNewMessageForm(false)}
              >
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSendMessage}>
              <div className="form-group">
                <label htmlFor="student-select">الطالب:</label>
                <select 
                  id="student-select" 
                  required
                  value={selectedStudent || ''}
                  onChange={handleStudentChange}
                >
                  <option value="">اختر الطالب</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} - {student.school}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="recipient-select">المرسل إليه:</label>
                <select 
                  id="recipient-select" 
                  required
                  value={selectedRecipient}
                  onChange={handleRecipientChange}
                >
                  <option value="">اختر المرسل إليه</option>
                  {filteredContacts.map(contact => (
                    <option key={contact.id} value={contact.name}>
                      {contact.name} {contact.subject ? `(${contact.subject})` : ''}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">الموضوع:</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={newMessage.subject}
                  onChange={handleNewMessageChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="content">المحتوى:</label>
                <textarea
                  id="content"
                  name="content"
                  value={newMessage.content}
                  onChange={handleNewMessageChange}
                  required
                  rows={5}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="attachment">إرفاق ملف:</label>
                <input
                  id="attachment"
                  type="file"
                  onChange={handleAttachmentChange}
                />
              </div>
              
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowNewMessageForm(false)}>
                  إلغاء
                </button>
                <button type="submit" className="send-btn">
                  <FiSend /> إرسال
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* نموذج طلب مقابلة */}
      {showMeetingForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>طلب مقابلة جديدة</h3>
              <button 
                className="close-btn"
                onClick={() => setShowMeetingForm(false)}
              >
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSendMeetingRequest}>
              <div className="form-group">
                <label htmlFor="meeting-student-select">الطالب:</label>
                <select 
                  id="meeting-student-select" 
                  required
                  value={selectedStudent || ''}
                  onChange={handleStudentChange}
                >
                  <option value="">اختر الطالب</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} - {student.school}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="meeting-recipient-select">المقابلة مع:</label>
                <select 
                  id="meeting-recipient-select" 
                  required
                  value={selectedRecipient}
                  onChange={handleRecipientChange}
                >
                  <option value="">اختر المرسل إليه</option>
                  {filteredContacts.map(contact => (
                    <option key={contact.id} value={contact.name}>
                      {contact.name} {contact.subject ? `(${contact.subject})` : ''}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="date">التاريخ:</label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={meetingRequest.date}
                  onChange={handleMeetingRequestChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="time">الوقت:</label>
                <input
                  id="time"
                  type="time"
                  name="time"
                  value={meetingRequest.time}
                  onChange={handleMeetingRequestChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="purpose">الغرض من المقابلة:</label>
                <textarea
                  id="purpose"
                  name="purpose"
                  value={meetingRequest.purpose}
                  onChange={handleMeetingRequestChange}
                  required
                  rows={3}
                />
              </div>
              
              <div className="form-group">
                <label>طريقة المقابلة:</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      name="preferredMethod"
                      value="inPerson"
                      checked={meetingRequest.preferredMethod === 'inPerson'}
                      onChange={handleMeetingRequestChange}
                    />
                    حضور شخصي
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="preferredMethod"
                      value="online"
                      checked={meetingRequest.preferredMethod === 'online'}
                      onChange={handleMeetingRequestChange}
                    />
                    اجتماع عبر الإنترنت
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="preferredMethod"
                      value="phone"
                      checked={meetingRequest.preferredMethod === 'phone'}
                      onChange={handleMeetingRequestChange}
                    />
                    مكالمة هاتفية
                  </label>
                </div>
              </div>
              
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowMeetingForm(false)}>
                  إلغاء
                </button>
                <button type="submit" className="send-btn">
                  <FiSend /> إرسال الطلب
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Communication;