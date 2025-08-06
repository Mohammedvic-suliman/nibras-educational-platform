import React, { useState } from 'react';
import { FiX, FiLock, FiDownload, FiPrinter } from 'react-icons/fi';
import './ResultModal.scss';

const ResultModal = ({ result, onClose }) => {
  const [showDetails, setShowDetails] = useState(false);

  if (!result) return null;

  return (
    <div className="result-modal-overlay">
      <div className="result-modal">
        <button className="close-btn" onClick={onClose}>
          <FiX />
        </button>
        
        <div className="modal-header">
          <h3>{result.examName}</h3>
          <span className={`result-type ${result.resultType.replace(/\s/g, '')}`}>
            {result.resultType}
          </span>
        </div>
        
        <div className="modal-body">
          <div className="result-meta">
            <div className="meta-item">
              <span>التاريخ</span>
              <strong>{result.date}</strong>
            </div>
            <div className="meta-item">
              <span>الحالة</span>
              <strong className={`status ${result.status === 'تم النشر' ? 'published' : 'pending'}`}>
                {result.status}
              </strong>
            </div>
            <div className="meta-item">
              <span>رقم النتيجة</span>
              <strong>{result.key}</strong>
            </div>
          </div>
          
          <div className="security-notice">
            <FiLock className="lock-icon" />
            <p>هذه المعلومات سرية ولا يجب مشاركتها مع أي شخص</p>
          </div>
          
          {showDetails ? (
            <div className="result-details">
              <h4>تفاصيل النتيجة:</h4>
              <div className="details-grid">
                <div className="detail-item">
                  <span>المستوى</span>
                  <strong>ممتاز</strong>
                </div>
                <div className="detail-item">
                  <span>النسبة المئوية</span>
                  <strong>85%</strong>
                </div>
                <div className="detail-item">
                  <span>التقييم</span>
                  <strong>جيد جدًا</strong>
                </div>
                <div className="detail-item">
                  <span>الترتيب</span>
                  <strong>8 من 120</strong>
                </div>
              </div>
              
              <div className="result-actions">
                <button className="action-btn download">
                  <FiDownload /> تحميل النتيجة
                </button>
                <button className="action-btn print">
                  <FiPrinter /> طباعة النتيجة
                </button>
              </div>
            </div>
          ) : (
            <div className="unlock-section">
              <button 
                className="unlock-btn"
                onClick={() => setShowDetails(true)}
              >
                <FiLock className="lock-icon" />
                عرض التفاصيل السرية
              </button>
              <p className="hint">سيتم تسجيل عملية الوصول إلى هذه النتيجة</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultModal;