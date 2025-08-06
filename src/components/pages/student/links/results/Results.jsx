import React, { useState } from 'react';
import { FiSearch, FiFileText, FiAward, FiBarChart2, FiEye } from 'react-icons/fi';
import ResultModal from './ResultModal';
import './Results.scss';

const Results = () => {
  const [activeTab, setActiveTab] = useState('midterm');
  const [searchTerm, setSearchTerm] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [showFinalResults, setShowFinalResults] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  // بيانات وهمية للنتائج
  const [resultsData] = useState({
    midterm: [
      {
        id: 1,
        examName: 'امتحان الرياضيات النصفي',
        date: '2023-10-15',
        resultType: 'نصفي',
        status: 'تم النشر',
        details: 'تم تصحيح جميع الأسئلة وجاهز للعرض',
        key: 'MID123'
      },
      {
        id: 2,
        examName: 'امتحان الفيزياء النصفي',
        date: '2023-10-20',
        resultType: 'نصفي',
        status: 'تم النشر',
        details: 'النتيجة تشمل جميع أجزاء الامتحان',
        key: 'PHY456'
      }
    ],
    trial: [
      {
        id: 1,
        examName: 'امتحان التجريبي الأول',
        date: '2023-11-05',
        resultType: 'تجريبي',
        status: 'تم النشر',
        details: 'امتحان تجريبي شامل لجميع المنهج',
        key: 'TRI789'
      }
    ],
    final: [
      {
        id: 1,
        examName: 'امتحان الرياضيات النهائي',
        date: '2023-12-20',
        resultType: 'نهائي',
        status: 'تم النشر',
        details: 'النتيجة النهائية للفصل الدراسي الأول',
        key: 'FINAL2023',
        seatNumber: '202312345'
      }
    ]
  });

  const filteredResults = resultsData[activeTab].filter(result => 
    result.examName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFinalResultsSearch = () => {
    if (seatNumber.trim() === '') {
      alert('الرجاء إدخال رقم الجلوس');
      return;
    }
    setShowFinalResults(true);
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>النتائج الأكاديمية</h2>
        <p>إدارة وعرض النتائج الأكاديمية للطالب</p>
      </div>

      <div className="results-tabs">
        <button 
          className={`tab-btn ${activeTab === 'midterm' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('midterm');
            setShowFinalResults(false);
          }}
        >
          <FiFileText /> النتائج النصفية
        </button>
        <button 
          className={`tab-btn ${activeTab === 'trial' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('trial');
            setShowFinalResults(false);
          }}
        >
          <FiAward /> النتائج التجريبية
        </button>
        <button 
          className={`tab-btn ${activeTab === 'final' ? 'active' : ''}`}
          onClick={() => setActiveTab('final')}
        >
          <FiBarChart2 /> النتائج النهائية
        </button>
      </div>

      {activeTab === 'final' && (
        <div className="final-results-search">
          <div className="search-box">
            <input
              type="text"
              placeholder="أدخل رقم الجلوس..."
              value={seatNumber}
              onChange={(e) => setSeatNumber(e.target.value)}
            />
            <button onClick={handleFinalResultsSearch}>
              <FiSearch /> بحث
            </button>
          </div>
          {showFinalResults && (
            <p className="seat-number-info">
              عرض النتائج لرقم الجلوس: <strong>{seatNumber}</strong>
            </p>
          )}
        </div>
      )}

      <div className="search-filter">
        <div className="search-input">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="ابحث باسم الامتحان..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="results-list">
        {filteredResults.length > 0 ? (
          <div className="results-cards">
            {filteredResults.map((result) => (
              <div 
                className="result-card" 
                key={result.id}
                onClick={() => setSelectedResult(result)}
              >
                <div className="card-header">
                  <h3>{result.examName}</h3>
                  <span className={`result-type ${result.resultType.replace(/\s/g, '')}`}>
                    {result.resultType}
                  </span>
                </div>
                
                <div className="card-body">
                  <div className="result-details">
                    <p><strong>التاريخ:</strong> {result.date}</p>
                    <p><strong>الحالة:</strong> 
                      <span className={`status ${result.status === 'تم النشر' ? 'published' : 'pending'}`}>
                        {result.status}
                      </span>
                    </p>
                  </div>
                  
                  <div className="view-result-btn">
                    <FiEye /> عرض النتيجة
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            {activeTab === 'final' && !showFinalResults ? (
              <p>الرجاء إدخال رقم الجلوس للبحث عن النتائج النهائية</p>
            ) : (
              <p>لا توجد نتائج متاحة حاليًا</p>
            )}
          </div>
        )}
      </div>

      {selectedResult && (
        <ResultModal 
          result={selectedResult} 
          onClose={() => setSelectedResult(null)} 
        />
      )}
    </div>
  );
};

export default Results;