import React, { useState } from 'react';
import {
  FiClock,
  FiCalendar,
  FiAward,
  FiAlertTriangle,
  FiCheckCircle,
  FiChevronRight,
  FiBookOpen,
  FiUser,
  FiBarChart2,
  FiInfo,
  FiMapPin,
  FiLayers,
  FiEdit,
  FiX
} from 'react-icons/fi';
import Modal from 'react-modal';
import './Exams.scss';

Modal.setAppElement('#root');

const Exams = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [selectedExam, setSelectedExam] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // بيانات الامتحانات
  const examsData = {
    current: [
      {
        id: 1,
        title: "امتحان منتصف الفصل - الرياضيات",
        course: "الرياضيات",
        instructor: "أ. أحمد محمد",
        date: "2023-12-15",
        time: "10:00 ص - 11:30 ص",
        duration: 90,
        questions: 25,
        type: "إلكتروني",
        status: "جاري",
        progress: 45,
        details: "يشمل الوحدات 1-4 من الكتاب المدرسي. يسمح باستخدام الآلة الحاسبة العلمية.",
        instructions: "تأكد من اتصال الإنترنت قبل البدء. الامتحان سيغلق تلقائيًا عند انتهاء الوقت."
      },
      {
        id: 2,
        title: "اختبار العملي - الفيزياء",
        course: "الفيزياء",
        instructor: "د. سامي علي",
        date: "2023-12-18",
        time: "09:00 ص - 10:00 ص",
        duration: 60,
        questions: 5,
        type: "حضوري",
        location: "المبنى الرئيسي - المعمل 203",
        status: "لم يبدأ",
        details: "اختبار عملي على التجارب التي تمت خلال الشهر الماضي.",
        instructions: "إحضار دفتر التجارب والآلة الحاسبة. الحضور قبل 15 دقيقة من بدء الاختبار."
      }
    ],
    upcoming: [
      {
        id: 3,
        title: "امتحان نهاية الفصل - الكيمياء",
        course: "الكيمياء",
        instructor: "د. نادية أحمد",
        date: "2024-01-10",
        time: "11:00 ص - 12:30 م",
        duration: 90,
        questions: 30,
        type: "حضوري",
        location: "القاعة الكبرى - المبنى الجانبي",
        status: "قادم",
        details: "يشمل جميع فصول المنهج. الجزء النظري فقط.",
        instructions: "يُمنع إدخال أي أوراق أو هواتف. التسليم عند الانتهاء مباشرة."
      }
    ],
    past: [
      {
        id: 4,
        title: "امتحان الوحدة الأولى - الرياضيات",
        course: "الرياضيات",
        instructor: "أ. أحمد محمد",
        date: "2023-11-05",
        type: "إلكتروني",
        score: 85,
        total: 100,
        status: "مكتمل",
        details: "تم تصحيح جميع الأسئلة بنجاح",
        feedback: "أداء جيد، لكن تحتاج إلى تحسين في حل المسائل الكلامية."
      },
      {
        id: 5,
        title: "اختبار قصير - الفيزياء",
        course: "الفيزياء",
        instructor: "د. سامي علي",
        date: "2023-10-20",
        type: "حضوري",
        score: null,
        total: 100,
        status: "قيد التصحيح",
        details: "جاري تصحيح الأسئلة المقالية",
        feedback: "سيتم الإعلان عن النتائج خلال أسبوع"
      }
    ]
  };

  const openModal = (exam) => {
    setSelectedExam(exam);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'جاري':
        return <span className="status-badge ongoing"><FiClock /> جاري</span>;
      case 'قادم':
        return <span className="status-badge upcoming"><FiAlertTriangle /> قادم</span>;
      case 'مكتمل':
        return <span className="status-badge completed"><FiCheckCircle /> مكتمل</span>;
      case 'قيد التصحيح':
        return <span className="status-badge correcting"><FiEdit /> قيد التصحيح</span>;
      default:
        return <span className="status-badge not-started">لم يبدأ</span>;
    }
  };

  return (
    <div className="exams-container">
      <div className="exams-header">
        <h1><FiBookOpen /> الامتحانات</h1>
        <div className="exams-tabs">
          <button
            className={`tab-btn ${activeTab === 'current' ? 'active' : ''}`}
            onClick={() => setActiveTab('current')}
          >
            الحالية
          </button>
          <button
            className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            القادمة
          </button>
          <button
            className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            السابقة
          </button>
        </div>
      </div>

      <div className="exams-content">
        {examsData[activeTab].length > 0 ? (
          <div className="exams-grid">
            {examsData[activeTab].map(exam => (
              <div className="exam-card" key={exam.id}>
                <div className="exam-header">
                  <div className="exam-title-wrapper">
                    <h3>{exam.title}</h3>
                    <span className={`exam-type ${exam.type === 'حضوري' ? 'physical' : 'digital'}`}>
                      {exam.type}
                    </span>
                  </div>
                  <div className="exam-meta">
                    <span><FiUser /> {exam.instructor}</span>
                    <span><FiBarChart2 /> {exam.course}</span>
                  </div>
                </div>

                <div className="exam-details">
                  <div className="detail-row">
                    <div className="detail-item">
                      <FiCalendar />
                      <span>{exam.date}</span>
                    </div>
                    {exam.time && (
                      <div className="detail-item">
                        <FiClock />
                        <span>{exam.time}</span>
                      </div>
                    )}
                  </div>

                  {exam.duration && (
                    <div className="detail-row">
                      <div className="detail-item">
                        <FiClock />
                        <span>{exam.duration} دقيقة</span>
                      </div>
                      {exam.questions && (
                        <div className="detail-item">
                          <FiLayers />
                          <span>{exam.questions} أسئلة</span>
                        </div>
                      )}
                    </div>
                  )}

                  {exam.location && (
                    <div className="detail-item">
                      <FiMapPin />
                      <span>{exam.location}</span>
                    </div>
                  )}
                </div>

                <div className="exam-footer">
                  <div className="footer-left">
                    {getStatusBadge(exam.status)}

                    {activeTab === 'current' && exam.progress !== undefined && (
                      <div className="progress-container">
                        <div className="progress-bar" style={{ width: `${exam.progress}%` }}></div>
                        <span>{exam.progress}% مكتمل</span>
                      </div>
                    )}

                    {activeTab === 'past' && exam.score !== null && (
                      <div className="score-container">
                        <FiAward />
                        <span>{exam.score}/{exam.total}</span>
                      </div>
                    )}
                  </div>

                  <div className="footer-right">
                    <button 
                      className="details-btn"
                      onClick={() => openModal(exam)}
                    >
                      <FiInfo /> التفاصيل
                    </button>

                    {exam.type === 'إلكتروني' && activeTab !== 'past' && (
                      <button className="action-btn">
                        {exam.status === 'جاري' ? 'استكمال' : 'بدء'} <FiChevronRight />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-exams">
            <img src="/images/no-exams.svg" alt="لا توجد امتحانات" />
            <h3>لا توجد امتحانات {activeTab === 'current' ? 'حالية' : activeTab === 'upcoming' ? 'قادمة' : 'سابقة'}</h3>
            <p>سيتم إظهار الامتحانات هنا عندما تتوفر</p>
          </div>
        )}
      </div>

      {/* نافذة التفاصيل المنبثقة */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        className="exam-modal"
        overlayClassName="modal-overlay"
      >
        {selectedExam && (
          <div className="modal-content">
            <button className="close-btn" onClick={closeModal}>
              <FiX />
            </button>

            <div className="modal-header">
              <h2>{selectedExam.title}</h2>
              <div className="modal-subheader">
                <span><FiUser /> {selectedExam.instructor}</span>
                <span><FiBarChart2 /> {selectedExam.course}</span>
                <span className={`exam-type ${selectedExam.type === 'حضوري' ? 'physical' : 'digital'}`}>
                  {selectedExam.type}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="info-section">
                <h3>معلومات الامتحان</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <FiCalendar />
                    <div>
                      <p>التاريخ</p>
                      <strong>{selectedExam.date}</strong>
                    </div>
                  </div>
                  {selectedExam.time && (
                    <div className="info-item">
                      <FiClock />
                      <div>
                        <p>الوقت</p>
                        <strong>{selectedExam.time}</strong>
                      </div>
                    </div>
                  )}
                  {selectedExam.duration && (
                    <div className="info-item">
                      <FiClock />
                      <div>
                        <p>المدة</p>
                        <strong>{selectedExam.duration} دقيقة</strong>
                      </div>
                    </div>
                  )}
                  {selectedExam.questions && (
                    <div className="info-item">
                      <FiLayers />
                      <div>
                        <p>عدد الأسئلة</p>
                        <strong>{selectedExam.questions}</strong>
                      </div>
                    </div>
                  )}
                  {selectedExam.location && (
                    <div className="info-item">
                      <FiMapPin />
                      <div>
                        <p>المكان</p>
                        <strong>{selectedExam.location}</strong>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="details-section">
                <h3>تفاصيل إضافية</h3>
                <p>{selectedExam.details}</p>
              </div>

              <div className="instructions-section">
                <h3>تعليمات هامة</h3>
                <p>{selectedExam.instructions || "لا توجد تعليمات خاصة."}</p>
              </div>

              {activeTab === 'past' && (
                <div className="results-section">
                  <h3>النتائج والتغذية الراجعة</h3>
                  {selectedExam.score !== null ? (
                    <>
                      <div className="score-display">
                        <span className="score">{selectedExam.score}</span>
                        <span className="total">/ {selectedExam.total}</span>
                      </div>
                      <p className="feedback">{selectedExam.feedback}</p>
                    </>
                  ) : (
                    <p className="correcting-message">جاري تصحيح الامتحان، سيتم الإعلان عن النتائج قريباً.</p>
                  )}
                </div>
              )}
            </div>

            <div className="modal-footer">
              {selectedExam.type === 'إلكتروني' && activeTab !== 'past' && (
                <button className="modal-action-btn">
                  {selectedExam.status === 'جاري' ? 'استكمال الامتحان' : 'بدء الامتحان'}
                </button>
              )}
              <button className="modal-close-btn" onClick={closeModal}>
                إغلاق
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Exams;