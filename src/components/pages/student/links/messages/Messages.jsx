import React, { useState, useEffect, useRef } from 'react';
import './Messages.scss';

// الأيقونات
import {
  FiChevronLeft,
  FiMoreVertical,
  FiPaperclip,
  FiMic,
  FiSend,
  FiSearch,
  FiCheck
} from 'react-icons/fi';
import {
  IoCheckmarkDone,
  IoSend
} from 'react-icons/io5';
import {
  RiUserUnfollowLine,
  RiUserFollowLine
} from 'react-icons/ri';
import {
  BsExclamationCircle,
  BsEmojiSmile,
  BsThreeDotsVertical
} from 'react-icons/bs';
import {
  MdOutlineMarkChatUnread,
  MdOutlineContactSupport
} from 'react-icons/md';

/**
 * مكون رئيسي لإدارة نظام الرسائل
 * يتضمن قائمة المحادثات ونافذة المحادثة مع إمكانية الإبلاغ والحظر
 */
const Messages = () => {
  // حالة الدردشات
  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'أحمد محمد',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      lastMessage: 'هل فهمت الواجب؟',
      time: '10:30 ص',
      unread: 2,
      role: 'classmate',
      grade: 'الصف العاشر',
      online: true,
      lastSeen: 'آخر ظهور قبل 5 دقائق'
    },
    {
      id: 2,
      name: 'الأستاذ خالد',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      lastMessage: 'الامتحان سيكون الأسبوع القادم',
      time: 'أمس',
      unread: 0,
      role: 'teacher',
      subject: 'الرياضيات',
      online: false,
      lastSeen: 'آخر ظهور أمس'
    }
  ]);

  // الحالات العامة
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [showUserInfo, setShowUserInfo] = useState(false);
  const messagesEndRef = useRef(null);

  // تصفية الدردشات حسب البحث
  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // تحميل الرسائل عند تغيير المحادثة
  useEffect(() => {
    if (currentChat) {
      // في تطبيق حقيقي، هنا سيتم جلب الرسائل من API
      const demoMessages = generateDemoMessages(currentChat);
      setMessages(demoMessages);
    }
  }, [currentChat]);

  // التمرير لآخر رسالة عند تغيير المحادثة أو إضافة رسالة جديدة
  useEffect(() => {
    scrollToBottom();
  }, [messages, currentChat]);

  /**
   * توليد رسائل وهمية للعرض
   * @param {Object} chat - بيانات المحادثة
   * @returns {Array} - مصفوفة من الرسائل
   */
  const generateDemoMessages = (chat) => {
    return [
      {
        id: 1,
        sender: chat.id,
        text: chat.lastMessage,
        time: chat.time,
        read: true,
        type: 'text'
      },
      {
        id: 2,
        sender: 'me',
        text: 'نعم، شكرًا لك على التوضيح',
        time: '10:25 ص',
        read: true,
        type: 'text'
      },
      {
        id: 3,
        sender: chat.id,
        text: 'هل تحتاج إلى أي مساعدة إضافية؟',
        time: '10:20 ص',
        read: true,
        type: 'text'
      },
      {
        id: 4,
        sender: 'me',
        text: 'لا شكرًا، كل شيء واضح الآن',
        time: '10:15 ص',
        read: true,
        type: 'text'
      }
    ];
  };

  /**
   * التمرير لآخر رسالة
   */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  /**
   * إرسال رسالة جديدة
   */
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg = {
      id: messages.length + 1,
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'text'
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
    updateLastMessage(newMessage);
  };

  /**
   * تحديث آخر رسالة في قائمة الدردشات
   * @param {String} message - نص الرسالة
   */
  const updateLastMessage = (message) => {
    if (!currentChat) return;

    setChats(chats.map(chat => 
      chat.id === currentChat.id ? { 
        ...chat, 
        lastMessage: message,
        time: 'الآن',
        unread: 0
      } : chat
    ));
  };

  /**
   * حظر مستخدم
   * @param {Number} userId - معرف المستخدم
   */
  const handleBlockUser = (userId) => {
    setBlockedUsers([...blockedUsers, userId]);
    setChats(chats.filter(chat => chat.id !== userId));
    setCurrentChat(null);
    setShowOptions(false);
  };

  /**
   * إلغاء حظر مستخدم
   * @param {Number} userId - معرف المستخدم
   */
  const handleUnblockUser = (userId) => {
    setBlockedUsers(blockedUsers.filter(id => id !== userId));
    // في تطبيق حقيقي، هنا سيتم إعادة جلب المحادثة
  };

  /**
   * الإبلاغ عن محادثة
   */
  const handleReport = () => {
    if (!reportReason.trim()) return;
    
    // في تطبيق حقيقي، هنا سيتم إرسال التقرير للخادم
    console.log('تم الإبلاغ:', {
      userId: currentChat.id,
      reason: reportReason
    });
    
    setShowReportDialog(false);
    setReportReason('');
  };

  return (
    <div className="messages-app">
      {/* قائمة المحادثات */}
      <div className={`conversations-panel ${currentChat ? 'hidden' : ''}`}>
        <header className="panel-header">
          <h1 className="panel-title">
            <MdOutlineMarkChatUnread className="title-icon" />
            الرسائل
          </h1>
          
          <div className="search-container">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="ابحث في الرسائل..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </header>

        <div className="conversations-list">
          {filteredChats.map(chat => (
            <div 
              key={chat.id}
              className={`conversation-item ${chat.unread ? 'unread' : ''}`}
              onClick={() => {
                setCurrentChat(chat);
                markAsRead(chat.id);
              }}
            >
              <div className="avatar-wrapper">
                <img 
                  src={chat.avatar} 
                  alt={chat.name}
                  className="user-avatar"
                  onError={handleAvatarError}
                />
                <div className="avatar-fallback">
                  {getInitials(chat.name)}
                </div>
                {chat.online && <span className="online-indicator"></span>}
              </div>
              
              <div className="conversation-details">
                <div className="conversation-header">
                  <h3 className="user-name">{chat.name}</h3>
                  <span className="message-time">{chat.time}</span>
                </div>
                
                <p className="message-preview">{chat.lastMessage}</p>
                
                <div className="conversation-meta">
                  {chat.role === 'teacher' && (
                    <span className="role-badge teacher">{chat.subject}</span>
                  )}
                  {chat.role === 'classmate' && (
                    <span className="role-badge classmate">{chat.grade}</span>
                  )}
                </div>
              </div>
              
              {chat.unread > 0 && (
                <span className="unread-badge">{chat.unread}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* نافذة المحادثة */}
      {currentChat && (
        <div className="chat-panel">
          {/* شريط عنوان المحادثة */}
          <header className="chat-header">
            <button 
              className="back-button"
              onClick={() => {
                setCurrentChat(null);
                setShowOptions(false);
                setShowUserInfo(false);
              }}
            >
              <FiChevronLeft className="back-icon" />
              <span>الرسائل</span>
            </button>
            
            <div 
              className="user-profile"
              onClick={() => setShowUserInfo(!showUserInfo)}
            >
              <div className="avatar-wrapper">
                <img 
                  src={currentChat.avatar} 
                  alt={currentChat.name}
                  className="user-avatar"
                  onError={handleAvatarError}
                />
                <div className="avatar-fallback">
                  {getInitials(currentChat.name)}
                </div>
                {currentChat.online && <span className="online-indicator"></span>}
              </div>
              
              <div className="user-info">
                <h3 className="user-name">{currentChat.name}</h3>
                <p className="user-status">
                  {currentChat.online ? 'متصل الآن' : currentChat.lastSeen}
                </p>
              </div>
            </div>
            
            <div className="chat-actions">
              <button 
                className="action-button more-options"
                onClick={() => setShowOptions(!showOptions)}
              >
                <BsThreeDotsVertical />
              </button>
              
              {/* قائمة الخيارات */}
              {showOptions && (
                <div className="options-dropdown">
                  <button 
                    className="dropdown-item"
                    onClick={() => {
                      setShowUserInfo(true);
                      setShowOptions(false);
                    }}
                  >
                    <MdOutlineContactSupport />
                    <span>معلومات المستخدم</span>
                  </button>
                  
                  {blockedUsers.includes(currentChat.id) ? (
                    <button 
                      className="dropdown-item"
                      onClick={() => handleUnblockUser(currentChat.id)}
                    >
                      <RiUserFollowLine />
                      <span>إلغاء الحظر</span>
                    </button>
                  ) : (
                    <button 
                      className="dropdown-item"
                      onClick={() => handleBlockUser(currentChat.id)}
                    >
                      <RiUserUnfollowLine />
                      <span>حظر المستخدم</span>
                    </button>
                  )}
                  
                  <button 
                    className="dropdown-item report"
                    onClick={() => {
                      setShowReportDialog(true);
                      setShowOptions(false);
                    }}
                  >
                    <BsExclamationCircle />
                    <span>الإبلاغ</span>
                  </button>
                </div>
              )}
            </div>
          </header>

          {/* منطقة الرسائل */}
          <div className="messages-container">
            {messages.map(message => (
              <div 
                key={message.id}
                className={`message-bubble ${message.sender === 'me' ? 'sent' : 'received'}`}
              >
                <div className="message-content">
                  {message.type === 'text' && (
                    <p className="message-text">{message.text}</p>
                  )}
                  
                  <div className="message-footer">
                    <span className="message-time">{message.time}</span>
                    {message.sender === 'me' && (
                      message.read ? (
                        <IoCheckmarkDone className="read-status read" />
                      ) : (
                        <FiCheck className="read-status unread" />
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} className="scroll-anchor" />
          </div>

          {/* إدخال الرسالة */}
          <div className="message-input-container">
            <button className="attachment-button">
              <FiPaperclip />
            </button>
            
            <button className="emoji-button">
              <BsEmojiSmile />
            </button>
            
            <input
              type="text"
              placeholder="اكتب رسالة..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="message-input"
            />
            
            <button className="voice-button">
              <FiMic />
            </button>
            
            <button 
              className="send-button"
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
            >
              {newMessage.trim() ? (
                <IoSend className="send-icon active" />
              ) : (
                <FiSend className="send-icon" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* معلومات المستخدم */}
      {showUserInfo && currentChat && (
        <div className="user-info-panel">
          <div className="panel-content">
            <div className="user-header">
              <div className="avatar-wrapper large">
                <img 
                  src={currentChat.avatar} 
                  alt={currentChat.name}
                  className="user-avatar"
                  onError={handleAvatarError}
                />
                <div className="avatar-fallback">
                  {getInitials(currentChat.name)}
                </div>
                {currentChat.online && <span className="online-indicator"></span>}
              </div>
              
              <h2 className="user-name">{currentChat.name}</h2>
              
              <p className="user-role">
                {currentChat.role === 'teacher' && `مدرس ${currentChat.subject}`}
                {currentChat.role === 'classmate' && `زميل في ${currentChat.grade}`}
              </p>
              
              <p className="user-status">
                {currentChat.online ? 'متصل الآن' : currentChat.lastSeen}
              </p>
            </div>
            
            <div className="user-details">
              <h3 className="details-title">معلومات التواصل</h3>
              
              <div className="detail-item">
                <span className="detail-label">البريد الإلكتروني:</span>
                <span className="detail-value">user{currentChat.id}@school.edu</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">تاريخ الانضمام:</span>
                <span className="detail-value">يناير 2023</span>
              </div>
            </div>
            
            <div className="action-buttons">
              <button 
                className="action-button block"
                onClick={() => {
                  handleBlockUser(currentChat.id);
                  setShowUserInfo(false);
                }}
              >
                <RiUserUnfollowLine />
                <span>حظر المستخدم</span>
              </button>
              
              <button 
                className="action-button report"
                onClick={() => {
                  setShowReportDialog(true);
                  setShowUserInfo(false);
                }}
              >
                <BsExclamationCircle />
                <span>الإبلاغ</span>
              </button>
            </div>
          </div>
          
          <button 
            className="close-button"
            onClick={() => setShowUserInfo(false)}
          >
            &times;
          </button>
        </div>
      )}

      {/* نافذة الإبلاغ */}
      {showReportDialog && (
        <div className="report-dialog">
          <div className="dialog-container">
            <h3 className="dialog-title">
              <BsExclamationCircle className="title-icon" />
              الإبلاغ عن محادثة
            </h3>
            
            <p className="dialog-description">
              أنت على وشك الإبلاغ عن المحادثة مع {currentChat?.name}. الرجاء تحديد سبب الإبلاغ:
            </p>
            
            <div className="report-reasons">
              <button 
                className={`reason-button ${reportReason === 'محتوى غير لائق' ? 'active' : ''}`}
                onClick={() => setReportReason('محتوى غير لائق')}
              >
                محتوى غير لائق
              </button>
              
              <button 
                className={`reason-button ${reportReason === 'تحرش أو إساءة' ? 'active' : ''}`}
                onClick={() => setReportReason('تحرش أو إساءة')}
              >
                تحرش أو إساءة
              </button>
              
              <button 
                className={`reason-button ${reportReason === 'مخالفة للقوانين' ? 'active' : ''}`}
                onClick={() => setReportReason('مخالفة للقوانين')}
              >
                مخالفة للقوانين
              </button>
              
              <button 
                className={`reason-button ${reportReason === 'انتحال شخصية' ? 'active' : ''}`}
                onClick={() => setReportReason('انتحال شخصية')}
              >
                انتحال شخصية
              </button>
            </div>
            
            <textarea
              placeholder="الرجاء وصف المشكلة بالتفصيل..."
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="report-description"
            />
            
            <div className="dialog-actions">
              <button 
                className="cancel-button"
                onClick={() => {
                  setShowReportDialog(false);
                  setReportReason('');
                }}
              >
                إلغاء
              </button>
              
              <button 
                className="submit-button"
                onClick={handleReport}
                disabled={!reportReason.trim()}
              >
                تأكيد الإبلاغ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // ===== الدوال المساعدة =====
  
  /**
   * معالجة خطأ تحميل صورة المستخدم
   */
  function handleAvatarError(e) {
    e.target.onerror = null;
    e.target.style.display = 'none';
    e.target.nextSibling.style.display = 'flex';
  }
  
  /**
   * الحصول على الأحرف الأولى من الاسم
   * @param {String} name - الاسم الكامل
   * @returns {String} - الأحرف الأولى
   */
  function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('');
  }
  
  /**
   * تعيين الرسائل كمقروءة
   * @param {Number} chatId - معرف المحادثة
   */
  function markAsRead(chatId) {
    setChats(chats.map(chat => 
      chat.id === chatId ? { ...chat, unread: 0 } : chat
    ));
  }
};

export default Messages;