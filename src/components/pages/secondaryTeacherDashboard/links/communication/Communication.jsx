import React, { useState, useEffect } from 'react';
import './Communication.scss';
import { FiSearch, FiSend, FiBell, FiMail, FiUser, FiClock, FiTrash2, FiArchive, FiStar, FiChevronDown, FiChevronUp , FiFile, FiBarChart2 } from 'react-icons/fi';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { BsCheck2All, BsCheck2 } from 'react-icons/bs';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [messages, setMessages] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [expandedNotifications, setExpandedNotifications] = useState([]);

  // بيانات نموذجية للرسائل
  useEffect(() => {
    const mockMessages = [
      {
        id: 1,
        sender: 'ولي أمر - أحمد محمد',
        avatar: 'AM',
        lastMessage: 'نود معرفة مستوى ابننا في مادة الرياضيات',
        time: 'منذ ساعتين',
        unread: true,
        starred: false,
        messages: [
          {
            id: 1,
            text: 'السلام عليكم، نود معرفة مستوى ابننا في مادة الرياضيات',
            time: '10:30 ص',
            sent: false
          },
          {
            id: 2,
            text: 'وعليكم السلام، أحمد يظهر تحسنًا ملحوظًا في الفصل الأخير',
            time: '10:45 ص',
            sent: true
          }
        ]
      },
      {
        id: 2,
        sender: 'إدارة المدرسة',
        avatar: 'إدارة',
        lastMessage: 'اجتماع المدرسين يوم الخميس القادم',
        time: 'منذ يوم',
        unread: false,
        starred: true,
        messages: [
          {
            id: 1,
            text: 'يرجى حضور اجتماع المدرسين يوم الخميس القادم الساعة 11 صباحًا',
            time: 'الأمس 3:30 م',
            sent: false
          }
        ]
      },
      // يمكن إضافة المزيد من الرسائل
    ];

    const mockNotifications = [
      {
        id: 1,
        title: 'واجب جديد',
        message: 'لديك 5 واجبات تحتاج تصحيح للصف 10A',
        time: 'منذ 10 دقائق',
        read: false,
        type: 'assignment'
      },
      {
        id: 2,
        title: 'اجتماع المدرسين',
        message: 'تذكير: اجتماع المدرسين غدًا الساعة 10 صباحًا',
        time: 'منذ ساعة',
        read: true,
        type: 'meeting'
      },
      {
        id: 3,
        title: 'تقرير الحضور',
        message: 'تم رفع تقرير حضور الطلاب لشهر مايو',
        time: 'منذ 3 أيام',
        read: true,
        type: 'report'
      },
      // يمكن إضافة المزيد من الإشعارات
    ];

    setMessages(mockMessages);
    setNotifications(mockNotifications);
  }, []);

  const filteredMessages = messages.filter(message => 
    message.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredNotifications = notifications.filter(notification => 
    notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notification.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = messages.filter(m => m.unread).length;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedMessage) {
      const updatedMessages = messages.map(msg => {
        if (msg.id === selectedMessage.id) {
          const newMsg = {
            id: msg.messages.length + 1,
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            sent: true
          };
          return {
            ...msg,
            lastMessage: newMessage,
            time: 'الآن',
            messages: [...msg.messages, newMsg]
          };
        }
        return msg;
      });
      setMessages(updatedMessages);
      setNewMessage('');
    }
  };

  const toggleNotificationRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: !notif.read } : notif
    ));
  };

  const toggleStarMessage = (id) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, starred: !msg.starred } : msg
    ));
  };

  const toggleExpandNotification = (id) => {
    if (expandedNotifications.includes(id)) {
      setExpandedNotifications(expandedNotifications.filter(nId => nId !== id));
    } else {
      setExpandedNotifications([...expandedNotifications, id]);
    }
  };

  const recipients = [
    { id: 1, name: 'ولي أمر - أحمد محمد' },
    { id: 2, name: 'ولي أمر - سارة علي' },
    { id: 3, name: 'إدارة المدرسة' },
    { id: 4, name: 'المدرس الأول' },
  ];

  return (
    <div className="communication-container">
      <div className="communication-header">
        <h2>الرسائل والإشعارات</h2>
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            <FiMail /> الرسائل {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </button>
          <button
            className={`tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <IoMdNotificationsOutline /> التنبيهات {unreadNotifications > 0 && <span className="badge">{unreadNotifications}</span>}
          </button>
        </div>
      </div>

      <div className="communication-content">
        {activeTab === 'messages' ? (
          <div className="messages-section">
            <div className="messages-sidebar">
              <div className="search-box">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="ابحث في الرسائل..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="messages-list">
                {filteredMessages.map(message => (
                  <div
                    key={message.id}
                    className={`message-preview ${message.unread ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedMessage(message);
                      // Mark as read when opened
                      setMessages(messages.map(msg => 
                        msg.id === message.id ? { ...msg, unread: false } : msg
                      ));
                    }}
                  >
                    <div className="avatar">{message.avatar}</div>
                    <div className="message-info">
                      <div className="message-header">
                        <span className="sender">{message.sender}</span>
                        <span className="time">{message.time}</span>
                      </div>
                      <p className="preview-text">{message.lastMessage}</p>
                    </div>
                    <div className="message-actions">
                      <button
                        className={`star-btn ${message.starred ? 'starred' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStarMessage(message.id);
                        }}
                      >
                        <FiStar />
                      </button>
                      {message.unread && <span className="unread-dot"></span>}
                    </div>
                  </div>
                ))}
              </div>

              <button className="new-message-btn">
                <FiMail /> رسالة جديدة
              </button>
            </div>

            <div className="message-detail">
              {selectedMessage ? (
                <>
                  <div className="message-header">
                    <div className="recipient-info">
                      <div className="avatar">{selectedMessage.avatar}</div>
                      <span className="name">{selectedMessage.sender}</span>
                    </div>
                    <div className="message-actions">
                      <button className="action-btn">
                        <FiArchive /> أرشفة
                      </button>
                      <button className="action-btn">
                        <FiTrash2 /> حذف
                      </button>
                    </div>
                  </div>

                  <div className="messages-container">
                    {selectedMessage.messages.map(msg => (
                      <div key={msg.id} className={`message ${msg.sent ? 'sent' : 'received'}`}>
                        <div className="message-content">
                          <p>{msg.text}</p>
                          <div className="message-meta">
                            <span className="time">{msg.time}</span>
                            {msg.sent && (
                              <span className="read-status">
                                {msg.id === selectedMessage.messages[selectedMessage.messages.length - 1].id ? (
                                  <BsCheck2All className="read" />
                                ) : (
                                  <BsCheck2 />
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="message-input">
                    <input
                      type="text"
                      placeholder="اكتب رسالتك هنا..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button className="send-btn" onClick={handleSendMessage}>
                      <FiSend />
                    </button>
                  </div>
                </>
              ) : (
                <div className="no-message-selected">
                  <FiMail size={48} />
                  <p>اختر محادثة لعرضها</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="notifications-section">
            <div className="search-box">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="ابحث في التنبيهات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="notifications-list">
              {filteredNotifications.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${notification.read ? '' : 'unread'}`}
                  onClick={() => toggleNotificationRead(notification.id)}
                >
                  <div className="notification-icon">
                    {notification.type === 'assignment' && <FiFile />}
                    {notification.type === 'meeting' && <FiClock />}
                    {notification.type === 'report' && <FiBarChart2 />}
                  </div>
                  <div className="notification-content">
                    <div className="notification-header">
                      <h4>{notification.title}</h4>
                      <span className="time">{notification.time}</span>
                    </div>
                    <p>{notification.message}</p>
                    {expandedNotifications.includes(notification.id) && (
                      <div className="notification-actions">
                        <button className="action-btn">تمييز كمقروء</button>
                        <button className="action-btn">حذف</button>
                        <button className="action-btn">أرشفة</button>
                      </div>
                    )}
                  </div>
                  <button
                    className="expand-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpandNotification(notification.id);
                    }}
                  >
                    {expandedNotifications.includes(notification.id) ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </div>
              ))}
            </div>

            <div className="notifications-actions">
              <button className="mark-all-read">
                تعيين الكل كمقروء
              </button>
              <button className="clear-notifications">
                مسح الكل
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Communication;