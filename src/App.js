import './App.css';
import Home from './components/pages/home/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/pages/student/Dashboard';
import GuardianDashboard from './components/pages/guardian/GuardianDashboard';
import SecondaryTeacherDashboard from './components/pages/secondaryTeacherDashboard/SecondaryTeacherDashboard';
import Guest from './components/pages/guest/Guest';
import UniversityTeacherDashboard from './components/pages/universityTeacherDashboard/UniversityTeacherDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* الصفحة الرئيسية */}
        <Route path="/" element={<Home />} />

        {/* مسارات لوحات التحكم */}
        <Route path="/student/dashboard" element={<Dashboard />} />
        <Route path="/university-student/dashboard" element={<SecondaryTeacherDashboard />} />
        <Route path="/secondary-teacher/dashboard" element={<SecondaryTeacherDashboard />} />
        <Route path="/university-teacher/dashboard" element={<UniversityTeacherDashboard />} />
        <Route path="/guardian/dashboard" element={<GuardianDashboard />} />

        {/* مسار الزائر */}
        <Route path="/guest" element={<Guest />} />
      </Routes>
    </Router>
  );
}

export default App;
