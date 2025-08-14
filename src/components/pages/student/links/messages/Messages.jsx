import React, { useState, useRef, useEffect } from 'react';
import {
  FiSend, FiSearch, FiMoreVertical, FiPaperclip,
  FiMic, FiUserX, FiAlertTriangle, FiCheck,
  FiX, FiChevronDown, FiClock, FiCheckCircle
} from 'react-icons/fi';
import { RiEmojiStickerLine } from 'react-icons/ri';
import WaveSurfer from 'wavesurfer.js';
import './Messages.scss';

const Messages = () => {
  // States
  const [activeChat, setActiveChat] = useState(null);
  const [inputMessage, setInputMessage] = useState('');
  const [showChatMenu, setShowChatMenu] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [replyMessage, setReplyMessage] = useState(null);
  const [reportReason, setReportReason] = useState('');
  
  // Refs
  const messagesEndRef = useRef(null);
  const waveformRef = useRef(null);
  const inputRef = useRef(null);

  // بيانات الدردشات
  const chats = [
    {
      id: 1,
      type: 'teacher',
      name: 'أستاذ الرياضيات',
      avatar: 'ر',
      lastMessage: 'الواجب يحتاج مراجعة',
      time: '10:30 ص',
      unread: 2,
      online: true,
      course: 'الرياضيات'
    },
    {
      id: 2,
      type: 'classmate',
      name: 'محمد أحمد',
      avatar: 'م',
      lastMessage: 'هل فهمت الدرس؟',
      time: 'أمس',
      unread: 0,
      online: false
    }
  ];

  // بيانات الرسائل
  const messages = {
    1: [
      {
        id: 1,
        text: 'السلام عليكم، هل يمكن مساعدتي في السؤال رقم 5؟',
        time: '10:00 ص',
        sender: 'me',
        status: 'read'
      },
      {
        id: 2,
        text: 'وعليكم السلام، نعم تفضل',
        time: '10:05 ص',
        sender: 'them',
        status: 'read'
      },
      {
        id: 3,
        text: 'الواجب يحتاج مراجعة قبل التسليم',
        time: '10:30 ص',
        sender: 'them',
        status: 'unread'
      }
    ],
    2: [
      {
        id: 1,
        text: 'هل فهمت الدرس اليوم؟',
        time: '9:00 ص',
        sender: 'them',
        status: 'read'
      }
    ]
  };

  // تأثيرات الصوت
  useEffect(() => {
    if (waveformRef.current && isRecording) {
      const wavesurfer = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#3E7BFA',
        progressColor: '#2D5BBE',
        height: 30,
        barWidth: 2,
        barRadius: 3
      });
      // هنا سيتم ربط المايكروفون
    }
  }, [isRecording]);

  // التمرير للأسفل عند تغيير الدردشة
  useEffect(() => {
    scrollToBottom();
  }, [activeChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    // إرسال الرسالة
    setInputMessage('');
    setTimeout(scrollToBottom, 100);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const handleBlockUser = () => {
    setIsBlocked(!isBlocked);
    setShowBlockDialog(false);
  };

  const handleReport = () => {
    setShowReportDialog(false);
    setReportReason('');
    // إرسال التقرير
  };

  const formatTime = (timeStr) => {
    return timeStr; // يمكن تحسين تنسيق الوقت هنا
  };

  return (
    <div className="telegram-style-container">
      {/* الشريط الجانبي */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>المحادثات</h2>
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="ابحث في المحادثات..." />
          </div>
        </div>

        <div className="chats-list">
          {chats.map(chat => (
            <div 
              key={chat.id}
              className={`chat-item ${activeChat?.id === chat.id ? 'active' : ''}`}
              onClick={() => setActiveChat(chat)}
            >
              <div className={`avatar ${chat.online ? 'online' : ''}`}>
                {chat.avatar}
                {chat.online && <span className="online-dot"></span>}
              </div>
              <div className="chat-info">
                <div className="chat-title">
                  <h3>{chat.name}</h3>
                  {chat.type === 'teacher' && (
                    <span className="course-badge">{chat.course}</span>
                  )}
                </div>
                <p className="last-message">{chat.lastMessage}</p>
              </div>
              <div className="chat-meta">
                <span className="time">{chat.time}</span>
                {chat.unread > 0 && (
                  <span className="unread-count">{chat.unread}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* منطقة الدردشة الرئيسية */}
      <div className="chat-area">
        {activeChat ? (
          <>
            <div className="chat-header">
              <div className="user-info">
                <div className={`avatar ${activeChat.online ? 'online' : ''}`}>
                  {activeChat.avatar}
                  {activeChat.online && <span className="online-dot"></span>}
                </div>
                <div>
                  <h3>{activeChat.name}</h3>
                  <p>
                    {activeChat.online ? 'متصل الآن' : 'غير متصل'}
                    {activeChat.type === 'teacher' && ` • ${activeChat.course}`}
                  </p>
                </div>
              </div>
              <div className="chat-actions">
                <button 
                  className="menu-btn"
                  onClick={() => setShowChatMenu(!showChatMenu)}
                >
                  <FiMoreVertical />
                </button>

                {showChatMenu && (
                  <div className="chat-menu">
                    <button onClick={() => setShowReportDialog(true)}>
                      <FiAlertTriangle /> الإبلاغ
                    </button>
                    <button onClick={() => setShowBlockDialog(true)}>
                      <FiUserX /> {isBlocked ? 'إلغاء الحظر' : 'حظر'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="messages-container">
              <div className="messages-list">
                {messages[activeChat.id]?.map(msg => (
                  <div 
                    key={msg.id} 
                    className={`message ${msg.sender}`}
                    onClick={() => setReplyMessage(msg)}
                  >
                    {replyMessage?.id === msg.id && (
                      <div className="reply-preview">
                        <div className="reply-line"></div>
                        <div className="reply-content">
                          <p>{msg.text}</p>
                        </div>
                      </div>
                    )}
                    <div className="message-content">
                      <p>{msg.text}</p>
                      <div className="message-status">
                        <span className="time">{formatTime(msg.time)}</span>
                        {msg.sender === 'me' && (
                          <span className={`status ${msg.status}`}>
                            {msg.status === 'read' ? (
                              <FiCheckCircle className="double-check" />
                            ) : (
                              <FiCheck className="single-check" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {replyMessage && (
              <div className="reply-bar">
                <div className="reply-info">
                  <p>رد على: {replyMessage.text.substring(0, 30)}...</p>
                </div>
                <button 
                  className="cancel-reply"
                  onClick={() => setReplyMessage(null)}
                >
                  <FiX />
                </button>
              </div>
            )}

            <div className="input-area">
              <button className="attachment-btn">
                <FiPaperclip />
              </button>
              {isRecording ? (
                <div className="recording-container">
                  <div className="waveform" ref={waveformRef}></div>
                  <button className="cancel-recording" onClick={toggleRecording}>
                    <FiX />
                  </button>
                </div>
              ) : (
                <input
                  ref={inputRef}
                  type="text"
                  placeholder={isBlocked ? 'لا يمكنك إرسال رسائل إلى هذا المستخدم' : 'اكتب رسالة...'}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isBlocked}
                />
              )}
              <button 
                className={`action-btn ${isRecording ? 'stop-recording' : ''}`}
                onClick={isRecording ? toggleRecording : handleSendMessage}
                disabled={isBlocked && !isRecording}
              >
                {isRecording ? (
                  <FiMic className="recording-icon" />
                ) : inputMessage ? (
                  <FiSend className="send-icon" />
                ) : (
                  <FiMic className="mic-icon" />
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="illustration">
              <div className="icon">
                <RiEmojiStickerLine size={60} />
              </div>
              <h3>اختر محادثة لبدء الدردشة</h3>
              <p>تواصل مع معلميك أو زملائك في الصف</p>
            </div>
          </div>
        )}

        {/* نافذة الإبلاغ */}
        {showReportDialog && (
          <div className="dialog-overlay">
            <div className="report-dialog">
              <h3>الإبلاغ عن {activeChat?.name}</h3>
              <p>الرجاء تحديد سبب الإبلاغ:</p>
              <textarea
                placeholder="اشرح المشكلة بالتفصيل..."
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
              />
              <div className="dialog-actions">
                <button 
                  className="cancel-btn"
                  onClick={() => setShowReportDialog(false)}
                >
                  <FiX /> إلغاء
                </button>
                <button 
                  className="submit-btn"
                  onClick={handleReport}
                >
                  <FiCheck /> تأكيد الإبلاغ
                </button>
              </div>
            </div>
          </div>
        )}

        {/* نافذة الحظر */}
        {showBlockDialog && (
          <div className="dialog-overlay">
            <div className="block-dialog">
              <h3>{isBlocked ? 'إلغاء حظر' : 'حظر'} {activeChat?.name}</h3>
              <p>
                {isBlocked
                  ? 'سيتمكن المستخدم من مراسلتك مرة أخرى'
                  : 'لن يتمكن المستخدم من إرسال رسائل إليك'}
              </p>
              <div className="dialog-actions">
                <button 
                  className="cancel-btn"
                  onClick={() => setShowBlockDialog(false)}
                >
                  <FiX /> إلغاء
                </button>
                <button 
                  className={`confirm-btn ${isBlocked ? 'unblock' : 'block'}`}
                  onClick={handleBlockUser}
                >
                  <FiUserX /> {isBlocked ? 'إلغاء الحظر' : 'تأكيد الحظر'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;