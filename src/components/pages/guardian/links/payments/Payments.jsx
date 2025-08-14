import React, { useState, useEffect } from 'react';
import { 
  FiDollarSign, FiCreditCard, FiFileText, FiPrinter, 
  FiDownload, FiFilter, FiChevronDown, FiChevronUp, 
  FiCheckCircle, FiAlertCircle, FiCalendar, FiUser 
} from 'react-icons/fi';
import './Payments.scss';

const Payments = () => {
  const [activeTab, setActiveTab] = useState('dues');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [timeFilter, setTimeFilter] = useState('all');
  const [expandedPayments, setExpandedPayments] = useState({});
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [dues, setDues] = useState([]);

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

  // توليد بيانات افتراضية
  useEffect(() => {
    // المستحقات المالية
    const sampleDues = [
      {
        id: 1,
        studentId: 1,
        schoolId: 1,
        description: 'رسوم الفصل الدراسي الأول',
        amount: 2500,
        dueDate: '2023-10-15',
        status: 'غير مدفوعة',
        remainingDays: 5,
        lateFee: 100,
        paymentMethod: '',
        paymentDate: ''
      },
      {
        id: 2,
        studentId: 1,
        schoolId: 1,
        description: 'رسوم النشاط الرياضي',
        amount: 500,
        dueDate: '2023-10-20',
        status: 'غير مدفوعة',
        remainingDays: 10,
        lateFee: 50,
        paymentMethod: '',
        paymentDate: ''
      },
      {
        id: 3,
        studentId: 2,
        schoolId: 2,
        description: 'رسوم الفصل الدراسي الأول',
        amount: 3000,
        dueDate: '2023-10-10',
        status: 'مدفوعة جزئياً',
        paidAmount: 1500,
        remainingAmount: 1500,
        remainingDays: 0,
        lateFee: 200,
        paymentMethod: 'تحويل بنكي',
        paymentDate: '2023-10-05'
      }
    ];

    // سجل الدفع
    const samplePaymentHistory = [
      {
        id: 1,
        studentId: 1,
        schoolId: 1,
        description: 'رسوم الفصل الدراسي الثاني',
        amount: 2500,
        paymentDate: '2023-05-10',
        paymentMethod: 'بطاقة ائتمان',
        receiptNumber: 'REC-2023-001',
        status: 'مكتمل'
      },
      {
        id: 2,
        studentId: 1,
        schoolId: 1,
        description: 'رسوم النشاط الثقافي',
        amount: 300,
        paymentDate: '2023-04-15',
        paymentMethod: 'تحويل بنكي',
        receiptNumber: 'REC-2023-002',
        status: 'مكتمل'
      },
      {
        id: 3,
        studentId: 2,
        schoolId: 2,
        description: 'رسوم الفصل الدراسي الثاني',
        amount: 3000,
        paymentDate: '2023-05-12',
        paymentMethod: 'نقدي',
        receiptNumber: 'REC-2023-003',
        status: 'مكتمل'
      }
    ];

    setDues(sampleDues);
    setPaymentHistory(samplePaymentHistory);
  }, []);

  const togglePaymentExpansion = (id) => {
    setExpandedPayments(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleStudentChange = (e) => {
    setSelectedStudent(e.target.value);
  };

  const handleSchoolChange = (e) => {
    setSelectedSchool(e.target.value);
  };

  const handleTimeFilterChange = (e) => {
    setTimeFilter(e.target.value);
  };

  const filteredDues = dues.filter(due => {
    if (selectedStudent && due.studentId !== parseInt(selectedStudent)) return false;
    if (selectedSchool && due.schoolId !== parseInt(selectedSchool)) return false;
    if (timeFilter === 'overdue' && due.remainingDays >= 0) return false;
    if (timeFilter === 'paid' && due.status !== 'مدفوعة') return false;
    return true;
  });

  const filteredPayments = paymentHistory.filter(payment => {
    if (selectedStudent && payment.studentId !== parseInt(selectedStudent)) return false;
    if (selectedSchool && payment.schoolId !== parseInt(selectedSchool)) return false;
    if (timeFilter === 'thisYear' && !payment.paymentDate.startsWith('2023')) return false;
    if (timeFilter === 'lastMonth' && !payment.paymentDate.startsWith('2023-09')) return false;
    return true;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR'
    }).format(amount);
  };

  const handlePayNow = (dueId) => {
    console.log('Initiate payment for due:', dueId);
    // هنا يمكن تنفيذ عملية الدفع الفعلية
  };

  const downloadReceipt = (receiptNumber) => {
    console.log('Download receipt:', receiptNumber);
    // هنا يمكن تنفيذ عملية تحميل الإيصال
  };

  const printReceipt = (receiptNumber) => {
    console.log('Print receipt:', receiptNumber);
    // هنا يمكن تنفيذ عملية الطباعة
  };

  return (
    <div className="payments-container">
      <div className="payments-header">
        <h2>
          <FiDollarSign className="header-icon" />
          الرسوم والمدفوعات
        </h2>
        
        <div className="header-actions">
          <button className="print-btn">
            <FiPrinter /> طباعة الكشف
          </button>
          <button className="download-btn">
            <FiDownload /> تصدير البيانات
          </button>
        </div>
      </div>

      <div className="payments-filters">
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
        
        <div className="filter-group">
          <label htmlFor="time-filter">التصفية:</label>
          <select 
            id="time-filter" 
            value={timeFilter}
            onChange={handleTimeFilterChange}
          >
            {activeTab === 'dues' ? (
              <>
                <option value="all">الكل</option>
                <option value="overdue">المتأخرة</option>
                <option value="paid">المدفوعة</option>
              </>
            ) : (
              <>
                <option value="all">الكل</option>
                <option value="thisYear">هذه السنة</option>
                <option value="lastMonth">الشهر الماضي</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="payments-tabs">
        <button 
          className={`tab-btn ${activeTab === 'dues' ? 'active' : ''}`}
          onClick={() => setActiveTab('dues')}
        >
          <FiFileText className="tab-icon" />
          المستحقات المالية
        </button>
        <button 
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <FiCreditCard className="tab-icon" />
          سجل الدفع
        </button>
      </div>

      <div className="payments-content">
        {activeTab === 'dues' ? (
          <div className="dues-list">
            {filteredDues.length === 0 ? (
              <div className="empty-state">
                <FiFileText className="empty-icon" />
                <p>لا توجد مستحقات مالية لعرضها</p>
              </div>
            ) : (
              filteredDues.map(due => {
                const student = students.find(s => s.id === due.studentId);
                const school = schools.find(s => s.id === due.schoolId);
                
                return (
                  <div 
                    key={due.id} 
                    className={`due-item ${due.status === 'غير مدفوعة' && due.remainingDays < 0 ? 'overdue' : ''}`}
                  >
                    <div 
                      className="due-header"
                      onClick={() => togglePaymentExpansion(due.id)}
                    >
                      <div className="due-meta">
                        <div className="due-icon">
                          {due.status === 'غير مدفوعة' ? (
                            <FiAlertCircle className="alert-icon" />
                          ) : (
                            <FiCheckCircle className="check-icon" />
                          )}
                        </div>
                        <div className="due-info">
                          <h4>{due.description}</h4>
                          <div className="due-details">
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
                          </div>
                        </div>
                      </div>
                      <div className="due-amount">
                        <span className="amount">{formatCurrency(due.amount)}</span>
                        {due.status === 'مدفوعة جزئياً' && (
                          <span className="partial-amount">
                            مدفوع: {formatCurrency(due.paidAmount)} - متبقي: {formatCurrency(due.remainingAmount)}
                          </span>
                        )}
                        <span className={`status ${due.status === 'غير مدفوعة' ? 'unpaid' : 'paid'}`}>
                          {due.status}
                        </span>
                      </div>
                      <div className="expand-toggle">
                        {expandedPayments[due.id] ? <FiChevronUp /> : <FiChevronDown />}
                      </div>
                    </div>
                    
                    {expandedPayments[due.id] && (
                      <div className="due-details-expanded">
                        <div className="details-grid">
                          <div className="detail-item">
                            <span className="detail-label">تاريخ الاستحقاق:</span>
                            <span className="detail-value">{formatDate(due.dueDate)}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">المبلغ الإجمالي:</span>
                            <span className="detail-value">{formatCurrency(due.amount)}</span>
                          </div>
                          {due.lateFee > 0 && due.remainingDays < 0 && (
                            <div className="detail-item">
                              <span className="detail-label">الغرامة التأخيرية:</span>
                              <span className="detail-value">{formatCurrency(due.lateFee)}</span>
                            </div>
                          )}
                          <div className="detail-item">
                            <span className="detail-label">الحالة:</span>
                            <span className={`detail-value status ${due.status === 'غير مدفوعة' ? 'unpaid' : 'paid'}`}>
                              {due.status}
                              {due.remainingDays < 0 && due.status === 'غير مدفوعة' && (
                                <span className="overdue-label"> (متأخرة)</span>
                              )}
                            </span>
                          </div>
                          {due.paymentMethod && (
                            <div className="detail-item">
                              <span className="detail-label">طريقة الدفع:</span>
                              <span className="detail-value">{due.paymentMethod}</span>
                            </div>
                          )}
                          {due.paymentDate && (
                            <div className="detail-item">
                              <span className="detail-label">تاريخ الدفع:</span>
                              <span className="detail-value">{formatDate(due.paymentDate)}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="due-actions">
                          {due.status !== 'مدفوعة' && (
                            <button 
                              className="pay-now-btn"
                              onClick={() => handlePayNow(due.id)}
                            >
                              <FiCreditCard /> سداد الآن
                            </button>
                          )}
                          <button className="request-invoice-btn">
                            <FiFileText /> طلب فاتورة
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
            
            <div className="summary-card">
              <div className="summary-item">
                <span className="summary-label">المجموع المستحق:</span>
                <span className="summary-value">
                  {formatCurrency(filteredDues.reduce((sum, due) => sum + due.amount, 0))}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">المدفوع:</span>
                <span className="summary-value">
                  {formatCurrency(filteredDues.reduce((sum, due) => {
                    return sum + (due.paidAmount || 0);
                  }, 0))}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">المتبقي:</span>
                <span className="summary-value">
                  {formatCurrency(filteredDues.reduce((sum, due) => {
                    if (due.status === 'غير مدفوعة') return sum + due.amount;
                    if (due.status === 'مدفوعة جزئياً') return sum + due.remainingAmount;
                    return sum;
                  }, 0))}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="payment-history">
            {filteredPayments.length === 0 ? (
              <div className="empty-state">
                <FiCreditCard className="empty-icon" />
                <p>لا توجد مدفوعات لعرضها</p>
              </div>
            ) : (
              <>
                {filteredPayments.map(payment => {
                  const student = students.find(s => s.id === payment.studentId);
                  const school = schools.find(s => s.id === payment.schoolId);
                  
                  return (
                    <div key={payment.id} className="payment-item">
                      <div 
                        className="payment-header"
                        onClick={() => togglePaymentExpansion(payment.id)}
                      >
                        <div className="payment-meta">
                          <div className="payment-icon">
                            <FiCreditCard />
                          </div>
                          <div className="payment-info">
                            <h4>{payment.description}</h4>
                            <div className="payment-details">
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
                              <span className="payment-date">
                                <FiCalendar size={12} /> {formatDate(payment.paymentDate)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="payment-amount">
                          <span className="amount">{formatCurrency(payment.amount)}</span>
                          <span className={`status ${payment.status === 'مكتمل' ? 'completed' : 'pending'}`}>
                            {payment.status}
                          </span>
                        </div>
                        <div className="expand-toggle">
                          {expandedPayments[payment.id] ? <FiChevronUp /> : <FiChevronDown />}
                        </div>
                      </div>
                      
                      {expandedPayments[payment.id] && (
                        <div className="payment-details-expanded">
                          <div className="details-grid">
                            <div className="detail-item">
                              <span className="detail-label">رقم الإيصال:</span>
                              <span className="detail-value">{payment.receiptNumber}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">طريقة الدفع:</span>
                              <span className="detail-value">{payment.paymentMethod}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">تاريخ الدفع:</span>
                              <span className="detail-value">{formatDate(payment.paymentDate)}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">المبلغ:</span>
                              <span className="detail-value">{formatCurrency(payment.amount)}</span>
                            </div>
                            <div className="detail-item">
                              <span className="detail-label">الحالة:</span>
                              <span className={`detail-value status ${payment.status === 'مكتمل' ? 'completed' : 'pending'}`}>
                                {payment.status}
                              </span>
                            </div>
                          </div>
                          
                          <div className="payment-actions">
                            <button 
                              className="download-btn"
                              onClick={() => downloadReceipt(payment.receiptNumber)}
                            >
                              <FiDownload /> تحميل الإيصال
                            </button>
                            <button 
                              className="print-btn"
                              onClick={() => printReceipt(payment.receiptNumber)}
                            >
                              <FiPrinter /> طباعة الإيصال
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                <div className="summary-card">
                  <div className="summary-item">
                    <span className="summary-label">إجمالي المدفوعات:</span>
                    <span className="summary-value">
                      {formatCurrency(filteredPayments.reduce((sum, payment) => sum + payment.amount, 0))}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">عدد المعاملات:</span>
                    <span className="summary-value">{filteredPayments.length}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;