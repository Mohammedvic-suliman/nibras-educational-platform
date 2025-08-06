import React, { useState } from 'react';
import { 
  FiBook, 
  FiChevronDown, 
  FiChevronUp, 
  FiPlay, 
  FiFileText, 
  FiDownload, 
  FiClock, 
  FiBarChart2,
  FiBookmark
} from 'react-icons/fi';
import LessonPage from './LessonPage';
import './Courses.scss';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('firstSemester');
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [semesters, setSemesters] = useState({
    firstSemester: {
      name: "الفصل الدراسي الأول",
      subjects: [
        {
          id: 'math1',
          name: "الرياضيات",
          instructor: "أ. أحمد محمد",
          progress: 75,
          lessons: [
            { 
              id: 1, 
              title: "الدرس الأول: الأعداد الصحيحة", 
              duration: "45 دقيقة", 
              type: "فيديو", 
              completed: true, 
              bookmarked: false,
              description: "تعلم أساسيات الأعداد الصحيحة في الرياضيات",
              content: {
                video: "https://example.com/video1.mp4",
                summary: "ملخص شامل عن الأعداد الصحيحة...",
                textContent: "<h3>الأعداد الصحيحة</h3><p>هي الأعداد التي لا تحتوي على كسور...</p>"
              }
            },
            { 
              id: 2, 
              title: "الدرس الثاني: العمليات الحسابية", 
              duration: "60 دقيقة", 
              type: "فيديو", 
              completed: true, 
              bookmarked: true 
            },
            { 
              id: 3, 
              title: "الدرس الثالث: المعادلات الخطية", 
              duration: "30 دقيقة", 
              type: "ملخص", 
              completed: false, 
              bookmarked: false 
            },
          ]
        },
        {
          id: 'physics1',
          name: "الفيزياء",
          instructor: "د. سامي علي",
          progress: 50,
          lessons: [
            { 
              id: 1, 
              title: "الدرس الأول: القوى والحركة", 
              duration: "50 دقيقة", 
              type: "فيديو", 
              completed: true, 
              bookmarked: false 
            },
            { 
              id: 2, 
              title: "الدرس الثاني: قوانين نيوتن", 
              duration: "45 دقيقة", 
              type: "ملخص", 
              completed: false, 
              bookmarked: false 
            },
          ]
        }
      ]
    },
    secondSemester: {
      name: "الفصل الدراسي الثاني",
      subjects: [
        {
          id: 'math2',
          name: "رياضيات متقدمة",
          instructor: "أ. أحمد محمد",
          progress: 30,
          lessons: [
            { 
              id: 1, 
              title: "الدرس الأول: الهندسة التحليلية", 
              duration: "55 دقيقة", 
              type: "فيديو", 
              completed: true, 
              bookmarked: false 
            },
            { 
              id: 2, 
              title: "الدرس الثاني: الدوال المثلثية", 
              duration: "40 دقيقة", 
              type: "ملخص", 
              completed: false, 
              bookmarked: false 
            },
          ]
        },
        {
          id: 'chemistry',
          name: "الكيمياء",
          instructor: "د. نادية أحمد",
          progress: 10,
          lessons: [
            { 
              id: 1, 
              title: "الدرس الأول: الجدول الدوري", 
              duration: "60 دقيقة", 
              type: "فيديو", 
              completed: false, 
              bookmarked: false 
            },
          ]
        }
      ]
    }
  });

  const toggleSubject = (subjectId) => {
    setExpandedSubjects(prev => ({
      ...prev,
      [subjectId]: !prev[subjectId]
    }));
  };

  const toggleBookmark = (semester, subjectId, lessonId) => {
    setSemesters(prev => {
      const updated = {...prev};
      const lesson = updated[semester].subjects
        .find(sub => sub.id === subjectId)
        .lessons.find(les => les.id === lessonId);
      
      lesson.bookmarked = !lesson.bookmarked;
      return updated;
    });
  };

  const handleLessonClick = (lesson) => {
    setSelectedLesson(lesson);
  };

  const handleBackToCourses = () => {
    setSelectedLesson(null);
  };

  if (selectedLesson) {
    return <LessonPage lesson={selectedLesson} onBack={handleBackToCourses} />;
  }

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h2><FiBook /> المقررات الدراسية</h2>
        <div className="semester-tabs">
          <button 
            className={`tab-btn ${activeTab === 'firstSemester' ? 'active' : ''}`}
            onClick={() => setActiveTab('firstSemester')}
          >
            الفصل الأول
          </button>
          <button 
            className={`tab-btn ${activeTab === 'secondSemester' ? 'active' : ''}`}
            onClick={() => setActiveTab('secondSemester')}
          >
            الفصل الثاني
          </button>
        </div>
      </div>

      <div className="semester-content">
        <h3 className="semester-title">{semesters[activeTab].name}</h3>
        
        <div className="subjects-list">
          {semesters[activeTab].subjects.map(subject => (
            <div className="subject-card" key={subject.id}>
              <div 
                className="subject-header" 
                onClick={() => toggleSubject(subject.id)}
              >
                <div className="subject-info">
                  <h4>{subject.name}</h4>
                  <span className="instructor">{subject.instructor}</span>
                </div>
                <div className="subject-actions">
                  <div className="progress-container">
                    <div className="progress-bar" style={{ width: `${subject.progress}%` }}></div>
                    <span className="progress-text">{subject.progress}%</span>
                  </div>
                  {expandedSubjects[subject.id] ? <FiChevronUp /> : <FiChevronDown />}
                </div>
              </div>
              
              {expandedSubjects[subject.id] && (
                <div className="lessons-list">
                  {subject.lessons.map(lesson => (
                    <div 
                      className={`lesson-item ${lesson.completed ? 'completed' : ''}`} 
                      key={lesson.id}
                      onClick={() => handleLessonClick(lesson)}
                    >
                      <div className="lesson-icon">
                        {lesson.type === "فيديو" ? <FiPlay /> : <FiFileText />}
                      </div>
                      <div className="lesson-details">
                        <h5>{lesson.title}</h5>
                        <div className="lesson-meta">
                          <span><FiClock /> {lesson.duration}</span>
                          <span><FiBarChart2 /> {lesson.type}</span>
                        </div>
                      </div>
                      <div className="lesson-actions">
                        <button 
                          className={`action-btn bookmark-btn ${lesson.bookmarked ? 'bookmarked' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(activeTab, subject.id, lesson.id);
                          }}
                          title={lesson.bookmarked ? "إزالة من العلامات المرجعية" : "إضافة إلى العلامات المرجعية"}
                        >
                          <FiBookmark />
                        </button>
                        <div className="lesson-status">
                          {lesson.completed ? (
                            <span className="completed-badge">مكتمل</span>
                          ) : (
                            <button 
                              className="start-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleLessonClick(lesson);
                              }}
                            >
                              ابدأ التعلم
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="subject-resources">
                    <button className="resource-btn">
                      <FiDownload /> تحميل جميع المواد
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;