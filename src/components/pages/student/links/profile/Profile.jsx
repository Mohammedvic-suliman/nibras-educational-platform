import React from 'react';
import './Profile.scss';
import { FiUser, FiPhone, FiMail, FiHome, FiBook, FiCalendar, FiAward } from 'react-icons/fi';
import { FaSchool, FaIdCard, FaBirthdayCake } from 'react-icons/fa';

const Profile = () => {
  const profileData = {
    name: "محمد أحمد علي",
    nationalId: "1234567890",
    birthDate: "15/05/2005",
    email: "student@school.edu",
    phone: "+966 50 123 4567",
    address: "الرياض، حي العليا، شارع الملك فهد",
    school: "ثانوية الملك عبدالله",
    grade: "الثالث الثانوي",
    class: "أ",
    semester: "الأول",
    academicYear: "1444-1445",
    bloodType: "O+",
    courses: 8,
    attendanceRate: "95%",
    achievements: 12
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>الملف الشخصي</h1>
        <div className="profile-actions">
          <span className="academic-year">{profileData.academicYear}</span>
        </div>
      </div>

      <div className="profile-scroll-area">
        <div className="profile-content">
          <div className="profile-card">
            <div className="profile-identity">
              <div className="avatar-container">
                <div className="avatar-circle">
                  <img 
                    src="/images/student-avatar.jpg" 
                    alt="صورة الطالب"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/images/default-avatar.jpg";
                    }}
                  />
                </div>
              </div>
              <div className="identity-info">
                <h2>{profileData.name}</h2>
                <p className="academic-info">
                  <span>{profileData.grade}</span>
                  <span className="divider">|</span>
                  <span>فصل {profileData.class}</span>
                </p>
                <p className="school-info">{profileData.school}</p>
              </div>
            </div>

            <div className="profile-sections">
              <section className="profile-section">
                <h3 className="section-title">
                  <FiUser className="section-icon" />
                  <span>المعلومات الشخصية</span>
                </h3>
                <div className="info-grid">
                  <InfoItem icon={<FaIdCard />} label="الرقم الوطني" value={profileData.nationalId} />
                  <InfoItem icon={<FaBirthdayCake />} label="تاريخ الميلاد" value={profileData.birthDate} />
                  <InfoItem icon={<FiMail />} label="البريد الإلكتروني" value={profileData.email} />
                  <InfoItem icon={<FiPhone />} label="رقم الجوال" value={profileData.phone} />
                  <InfoItem icon={<FiHome />} label="العنوان" value={profileData.address} />
                  <InfoItem icon={<FaSchool />} label="المدرسة" value={profileData.school} />
                </div>
              </section>

              <section className="profile-section">
                <h3 className="section-title">
                  <FiBook className="section-icon" />
                  <span>المعلومات الأكاديمية</span>
                </h3>
                <div className="info-grid">
                  <InfoItem label="الصف" value={profileData.grade} />
                  <InfoItem label="الفصل" value={profileData.class} />
                  <InfoItem label="الفصل الدراسي" value={profileData.semester} />
                  <InfoItem label="السنة الدراسية" value={profileData.academicYear} />
                </div>
              </section>
            </div>
          </div>

          <div className="stats-cards">
            <StatCard 
              icon={<FiBook />} 
              title="المقررات" 
              value={profileData.courses} 
              color="#4e73df"
            />
            <StatCard 
              icon={<FiCalendar />} 
              title="نسبة الحضور" 
              value={profileData.attendanceRate} 
              color="#1cc88a"
            />
            <StatCard 
              icon={<FiAward />} 
              title="الإنجازات" 
              value={profileData.achievements} 
              color="#f6c23e"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// مكون مساعد لعرض عنصر المعلومات
const InfoItem = ({ icon, label, value }) => (
  <div className="info-item">
    <div className="info-label">
      {icon && <span className="info-icon">{icon}</span>}
      <span>{label}</span>
    </div>
    <div className="info-value">{value}</div>
  </div>
);

// مكون مساعد لعرض بطاقة الإحصائيات
const StatCard = ({ icon, title, value, color }) => (
  <div className="stat-card" style={{ '--card-color': color }}>
    <div className="stat-icon" style={{ backgroundColor: `${color}20`, color }}>
      {icon}
    </div>
    <div className="stat-content">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  </div>
);

export default Profile;