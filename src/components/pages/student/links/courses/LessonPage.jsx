import React, { useState, useEffect } from 'react';
import { 
  FiPlay, FiFileText, FiDownload, FiBookmark, 
  FiArrowLeft, FiShare2, FiClock, FiBarChart2,
  FiImage, FiVideo, FiFile
} from 'react-icons/fi';
import ReactPlayer from 'react-player';
import { Document, Page, pdfjs } from 'react-pdf';
import './LessonPage.scss';

// تهيئة عارض PDF
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const LessonPage = ({ lesson, onBack }) => {
  const [bookmarked, setBookmarked] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [activeTab, setActiveTab] = useState('content');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // بيانات نموذجية للدرس
  const lessonData = {
    id: 1,
    title: "الدرس الأول: مقدمة في التفاضل والتكامل",
    description: "في هذا الدرس سوف نتعرف على المفاهيم الأساسية للتفاضل والتكامل وتطبيقاتها في الحياة العملية.",
    duration: "45 دقيقة",
    type: "فيديو",
    instructor: "أ. أحمد محمد",
    date: "15 أكتوبر 2023",
    progress: 65,
    content: {
      video: "https://example.com/video.mp4",
      pdf: "/sample.pdf",
      summary: "هذا ملخص للدرس يحتوي على النقاط الرئيسية التي تم شرحها...",
      images: [
        "/math-image1.jpg",
        "/math-image2.png"
      ],
      textContent: `
        <h3>مقدمة في التفاضل</h3>
        <p>التفاضل هو أحد فروع الرياضيات الذي يهتم بدراسة معدل تغير الدوال.</p>
        <h4>التطبيقات العملية:</h4>
        <ul>
          <li>حساب السرعة والتسارع</li>
          <li>تحسين النماذج الاقتصادية</li>
          <li>حساب النهايات والقيم القصوى</li>
        </ul>
      `
    },
    resources: [
      { name: "ملخص الدرس", type: "pdf", url: "/summary.pdf" },
      { name: "تمارين إضافية", type: "pdf", url: "/exercises.pdf" },
      { name: "ملفات المصدر", type: "zip", url: "/sources.zip" }
    ]
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleProgress = (state) => {
    setCurrentTime(state.playedSeconds);
  };

  const handleDuration = (duration) => {
    setDuration(duration);
  };

  const formatTime = (seconds) => {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds();
    
    if (hh) {
      return `${hh}:${mm.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}`;
    }
    return `${mm}:${ss.toString().padStart(2, "0")}`;
  };

  return (
    <div className="lesson-page-container">
      <div className="lesson-header">
        <button className="back-btn" onClick={onBack}>
          <FiArrowLeft /> العودة إلى الدروس
        </button>
        
        <div className="lesson-actions">
          <button 
            className={`action-btn ${bookmarked ? 'active' : ''}`}
            onClick={() => setBookmarked(!bookmarked)}
          >
            <FiBookmark /> {bookmarked ? 'مُعلّم' : 'وضع علامة'}
          </button>
          <button className="action-btn">
            <FiShare2 /> مشاركة
          </button>
        </div>
      </div>

      <div className="lesson-main">
        <div className="lesson-content">
          <div className="lesson-title-section">
            <h1>{lessonData.title}</h1>
            <div className="lesson-meta">
              <span><FiClock /> {lessonData.duration}</span>
              <span><FiBarChart2 /> {lessonData.type}</span>
              <span>المحاضر: {lessonData.instructor}</span>
              <span>تاريخ النشر: {lessonData.date}</span>
            </div>
            
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${lessonData.progress}%` }}></div>
              <span className="progress-text">تم إكمال {lessonData.progress}%</span>
            </div>
          </div>

          <div className="content-tabs">
            <button 
              className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              محتوى الدرس
            </button>
            <button 
              className={`tab-btn ${activeTab === 'resources' ? 'active' : ''}`}
              onClick={() => setActiveTab('resources')}
            >
              المصادر والملفات
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'content' ? (
              <div className="lesson-content-tab">
                {lessonData.type === 'فيديو' && (
                  <div className="video-container">
                    <ReactPlayer
                      url={lessonData.content.video}
                      controls
                      width="100%"
                      height="100%"
                      onProgress={handleProgress}
                      onDuration={handleDuration}
                    />
                    <div className="video-time">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                  </div>
                )}

                {lessonData.type === 'ملخص' && (
                  <div className="summary-container">
                    <div className="summary-content">
                      {lessonData.content.summary}
                    </div>
                  </div>
                )}

                {lessonData.content.pdf && (
                  <div className="pdf-container">
                    <Document
                      file={lessonData.content.pdf}
                      onLoadSuccess={onDocumentLoadSuccess}
                    >
                      {Array.from(new Array(numPages), (el, index) => (
                        <Page 
                          key={`page_${index + 1}`} 
                          pageNumber={index + 1} 
                          width={600}
                        />
                      ))}
                    </Document>
                  </div>
                )}

                {lessonData.content.images && lessonData.content.images.length > 0 && (
                  <div className="images-container">
                    <h3>الصور التوضيحية</h3>
                    <div className="images-grid">
                      {lessonData.content.images.map((img, index) => (
                        <div className="image-item" key={index}>
                          <img src={img} alt={`صورة توضيحية ${index + 1}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="text-content" dangerouslySetInnerHTML={{ __html: lessonData.content.textContent }} />
              </div>
            ) : (
              <div className="resources-tab">
                <h3>الموارد التعليمية</h3>
                <div className="resources-list">
                  {lessonData.resources.map((resource, index) => (
                    <div className="resource-item" key={index}>
                      <div className="resource-icon">
                        {resource.type === 'pdf' ? <FiFileText /> : 
                         resource.type === 'zip' ? <FiDownload /> : 
                         <FiFile />}
                      </div>
                      <div className="resource-info">
                        <h4>{resource.name}</h4>
                        <span>.{resource.type}</span>
                      </div>
                      <button 
                        className="download-btn"
                        onClick={() => console.log(`Downloading ${resource.url}`)}
                      >
                        <FiDownload /> تحميل
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lesson-sidebar">
          <div className="sidebar-section">
            <h3>عن الدرس</h3>
            <p>{lessonData.description}</p>
          </div>

          <div className="sidebar-section">
            <h3>الملاحظات</h3>
            <textarea 
              placeholder="اكتب ملاحظاتك هنا..."
              className="notes-textarea"
            />
            <button className="save-notes-btn">حفظ الملاحظات</button>
          </div>

          <div className="sidebar-section">
            <h3>الاختبار القصير</h3>
            <p>اختبر فهمك للدرس من خلال هذا الاختبار القصير</p>
            <button className="quiz-btn">بدء الاختبار</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPage;