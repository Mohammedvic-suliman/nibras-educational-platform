import React, { useState } from 'react';
import './Payment.scss';
import { FiCreditCard, FiDollarSign, FiCheckCircle, FiClock, FiPrinter, FiDownload } from 'react-icons/fi';
import { BiReceipt } from 'react-icons/bi';
import { RiVipCrownLine } from 'react-icons/ri';

const Payment = () => {
  const [activeTab, setActiveTab] = useState('unpaid');
  
  // بيانات الرسوم الدراسية
  const fees = [
    {
      id: 1,
      name: "الرسوم الدراسية الفصل الأول",
      amount: 1500,
      dueDate: "2023-10-15",
      status: "unpaid",
      description: "رسوم الفصل الدراسي الأول تشمل الكتب والأنشطة"
    },
    {
      id: 2,
      name: "رسوم النشاط الرياضي",
      amount: 300,
      dueDate: "2023-11-01",
      status: "paid",
      paymentDate: "2023-10-05",
      receiptNo: "RCT-2023-456",
      description: "رسوم المشاركة في الأنشطة الرياضية للفصل"
    },
    {
      id: 3,
      name: "رسوم الرحلات التعليمية",
      amount: 500,
      dueDate: "2023-12-10",
      status: "unpaid",
      description: "رسوم رحلتين تعليميتين خلال الفصل"
    },
    {
      id: 4,
      name: "رسوم الامتحانات",
      amount: 200,
      dueDate: "2024-01-05",
      status: "paid",
      paymentDate: "2023-09-20",
      receiptNo: "RCT-2023-789",
      description: "رسوم تصحيح وتصميم الامتحانات"
    }
  ];

  // تصفية الرسوم حسب الحالة
  const unpaidFees = fees.filter(fee => fee.status === 'unpaid');
  const paidFees = fees.filter(fee => fee.status === 'paid');

  return (
    <div className="payment-container">
      <div className="payment-header">
        <h1><FiDollarSign /> نظام سداد الرسوم الدراسية</h1>
        <p>يمكنك هنا عرض ومتابعة جميع الرسوم الدراسية ودفعها إلكترونياً</p>
      </div>

      <div className="payment-summary-cards">
        <div className="summary-card total">
          <div className="icon"><FiCreditCard /></div>
          <div className="details">
            <h3>إجمالي الرسوم</h3>
            <p>2,500 <span>جنيه</span></p>
          </div>
        </div>
        
        <div className="summary-card paid">
          <div className="icon"><FiCheckCircle /></div>
          <div className="details">
            <h3>المدفوع</h3>
            <p>800 <span>جنيه</span></p>
          </div>
        </div>
        
        <div className="summary-card remaining">
          <div className="icon"><FiClock /></div>
          <div className="details">
            <h3>المتبقي</h3>
            <p>1,700 <span>جنيه</span></p>
          </div>
        </div>
      </div>

      <div className="payment-tabs">
        <button 
          className={`tab-btn ${activeTab === 'unpaid' ? 'active' : ''}`}
          onClick={() => setActiveTab('unpaid')}
        >
          الرسوم المستحقة
          {unpaidFees.length > 0 && <span className="badge">{unpaidFees.length}</span>}
        </button>
        <button 
          className={`tab-btn ${activeTab === 'paid' ? 'active' : ''}`}
          onClick={() => setActiveTab('paid')}
        >
          السداد المكتمل
        </button>
      </div>

      <div className="payment-content">
        {activeTab === 'unpaid' ? (
          <div className="unpaid-fees">
            {unpaidFees.length > 0 ? (
              unpaidFees.map(fee => (
                <div key={fee.id} className="fee-card unpaid">
                  <div className="fee-header">
                    <h3>{fee.name}</h3>
                    <span className="amount">{fee.amount} جنيه</span>
                  </div>
                  <div className="fee-details">
                    <p><strong>موعد الاستحقاق:</strong> {fee.dueDate}</p>
                    <p className="description">{fee.description}</p>
                  </div>
                  <div className="fee-actions">
                    <button className="btn pay-now">سداد الآن</button>
                    <button className="btn outline">طلب إعفاء</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-fees">
                <FiCheckCircle className="icon" />
                <h3>لا توجد رسوم مستحقة حالياً</h3>
                <p>جميع الرسوم الدراسية مسددة بالكامل</p>
              </div>
            )}
          </div>
        ) : (
          <div className="paid-fees">
            {paidFees.length > 0 ? (
              paidFees.map(fee => (
                <div key={fee.id} className="fee-card paid">
                  <div className="fee-header">
                    <div>
                      <h3>{fee.name}</h3>
                      <span className="receipt">إيصال رقم: {fee.receiptNo}</span>
                    </div>
                    <span className="amount">{fee.amount} جنيه</span>
                  </div>
                  <div className="fee-details">
                    <p><strong>تاريخ السداد:</strong> {fee.paymentDate}</p>
                    <p><strong>موعد الاستحقاق:</strong> {fee.dueDate}</p>
                    <p className="description">{fee.description}</p>
                  </div>
                  <div className="fee-actions">
                    <button className="btn outline">
                      <BiReceipt /> طباعة الإيصال
                    </button>
                    <button className="btn outline">
                      <FiDownload /> تحميل الإيصال
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-fees">
                <FiClock className="icon" />
                <h3>لا توجد مدفوعات مسجلة</h3>
                <p>لم يتم سداد أي رسوم حتى الآن</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="payment-notice">
        <div className="notice-icon">
          <RiVipCrownLine />
        </div>
        <div className="notice-content">
          <h3>خصم الطالب المثالي</h3>
          <p>يمكنك الحصول على خصم 10% عند سداد جميع الرسوم قبل تاريخ الاستحقاق</p>
        </div>
      </div>
    </div>
  );
};

export default Payment;