import React, { useState } from 'react';
import { 
  FiFile, FiLink, FiDownload, FiTrash2, 
  FiEdit2, FiSearch, FiPlus, FiExternalLink,
  FiFolder, FiImage, FiVideo, FiMusic, FiCode
} from 'react-icons/fi';
import { BsFileEarmarkPdf, BsFileWord, BsFileExcel, BsFileZip } from 'react-icons/bs';
import { AiOutlineGoogle, AiOutlineYoutube } from 'react-icons/ai';
import { FaChalkboardTeacher } from 'react-icons/fa';
import './Materials.scss';

const Materials = ({ selectedCourse }) => {
  const [activeTab, setActiveTab] = useState('files');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ type: 'file', name: '', url: '', file: null });

  // بيانات الملفات المحلية
  const [localFiles, setLocalFiles] = useState([
    {
      id: 1,
      name: 'ملخص الدروس الأسبوعية.pdf',
      type: 'pdf',
      size: '2.4 MB',
      date: '2023-10-15',
      downloads: 45,
      category: 'ملخصات'
    },
    {
      id: 2,
      name: 'تمارين عملية.docx',
      type: 'doc',
      size: '1.8 MB',
      date: '2023-10-18',
      downloads: 32,
      category: 'تمارين'
    },
    {
      id: 3,
      name: 'مشروع نهاية الفصل.zip',
      type: 'zip',
      size: '15.2 MB',
      date: '2023-11-05',
      downloads: 28,
      category: 'مشاريع'
    },
    {
      id: 4,
      name: 'محاضرة مرئية.mp4',
      type: 'video',
      size: '245 MB',
      date: '2023-10-22',
      downloads: 67,
      category: 'محاضرات'
    }
  ]);

  // بيانات المصادر الخارجية
  const [externalLinks, setExternalLinks] = useState([
    {
      id: 1,
      title: 'دورة تعلم الآلة على يوتيوب',
      url: 'https://youtube.com/playlist?list=PLXYZ',
      source: 'youtube',
      date: '2023-10-10',
      visits: 89,
      category: 'فيديوهات'
    },
    {
      id: 2,
      title: 'مقال عن هياكل البيانات',
      url: 'https://example.com/data-structures',
      source: 'website',
      date: '2023-10-12',
      visits: 56,
      category: 'مقالات'
    },
    {
      id: 3,
      title: 'مكتبة برمجيات مفتوحة المصدر',
      url: 'https://github.com/opensource',
      source: 'github',
      date: '2023-10-20',
      visits: 42,
      category: 'أدوات'
    },
    {
      id: 4,
      title: 'لوحة تعليمية تفاعلية',
      url: 'https://edu-platform.com/dashboard',
      source: 'educational',
      date: '2023-11-01',
      visits: 34,
      category: 'تفاعلية'
    }
  ]);

  // تصفية العناصر حسب البحث
  const filteredFiles = localFiles.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    file.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLinks = externalLinks.filter(link => 
    link.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // تحديد أيقونة المصدر
  const getSourceIcon = (source) => {
    switch(source) {
      case 'youtube': return <AiOutlineYoutube className="youtube-icon" />;
      case 'github': return <FiCode className="github-icon" />;
      case 'educational': return <FaChalkboardTeacher className="edu-icon" />;
      default: return <FiExternalLink className="link-icon" />;
    }
  };

  // تحديد أيقونة نوع الملف
  const getFileIcon = (type) => {
    switch(type) {
      case 'pdf': return <BsFileEarmarkPdf className="pdf-icon" />;
      case 'doc': return <BsFileWord className="doc-icon" />;
      case 'xls': return <BsFileExcel className="xls-icon" />;
      case 'zip': return <BsFileZip className="zip-icon" />;
      case 'image': return <FiImage className="image-icon" />;
      case 'video': return <FiVideo className="video-icon" />;
      case 'audio': return <FiMusic className="audio-icon" />;
      default: return <FiFile className="file-icon" />;
    }
  };

  // حذف عنصر
  const handleDeleteItem = (id, isFile) => {
    if (isFile) {
      setLocalFiles(localFiles.filter(file => file.id !== id));
    } else {
      setExternalLinks(externalLinks.filter(link => link.id !== id));
    }
  };

  // إضافة عنصر جديد
  const handleAddItem = () => {
    if (newItem.type === 'file' && newItem.file) {
      const newFile = {
        id: Date.now(),
        name: newItem.file.name,
        type: newItem.file.type.split('/')[1] || 'file',
        size: `${(newItem.file.size / (1024 * 1024)).toFixed(1)} MB`,
        date: new Date().toISOString().split('T')[0],
        downloads: 0,
        category: 'جديد'
      };
      setLocalFiles([...localFiles, newFile]);
    } else if (newItem.type === 'link' && newItem.url && newItem.name) {
      const source = newItem.url.includes('youtube.com') ? 'youtube' : 
                    newItem.url.includes('github.com') ? 'github' : 'website';
      
      const newLink = {
        id: Date.now(),
        title: newItem.name,
        url: newItem.url,
        source,
        date: new Date().toISOString().split('T')[0],
        visits: 0,
        category: 'مصادر خارجية'
      };
      setExternalLinks([...externalLinks, newLink]);
    }
    setShowAddModal(false);
    setNewItem({ type: 'file', name: '', url: '', file: null });
  };

  return (
    <div className="materials-container">
      <div className="materials-header">
        <h2>
          <FiFolder /> المواد الإضافية
          {selectedCourse && <span className="course-name"> - {selectedCourse}</span>}
        </h2>
        <p>إدارة مكتبة الملفات والمراجع الخارجية للمقرر الدراسي</p>
      </div>

      <div className="materials-toolbar">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="ابحث عن ملفات أو روابط..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'files' ? 'active' : ''}`}
            onClick={() => setActiveTab('files')}
          >
            <FiFile /> الملفات المحلية
          </button>
          <button 
            className={`tab ${activeTab === 'links' ? 'active' : ''}`}
            onClick={() => setActiveTab('links')}
          >
            <FiLink /> المصادر الخارجية
          </button>
        </div>
        <button 
          className="add-button"
          onClick={() => setShowAddModal(true)}
        >
          <FiPlus /> إضافة جديد
        </button>
      </div>

      <div className="materials-content">
        {activeTab === 'files' ? (
          <div className="files-grid">
            {filteredFiles.length > 0 ? (
              filteredFiles.map(file => (
                <div key={file.id} className="file-card">
                  <div className="file-header">
                    <div className="file-icon">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="file-info">
                      <h3>{file.name}</h3>
                      <span className="file-category">{file.category}</span>
                    </div>
                  </div>
                  <div className="file-details">
                    <div className="detail">
                      <span className="label">الحجم:</span>
                      <span className="value">{file.size}</span>
                    </div>
                    <div className="detail">
                      <span className="label">تاريخ الرفع:</span>
                      <span className="value">{file.date}</span>
                    </div>
                    <div className="detail">
                      <span className="label">عدد التحميلات:</span>
                      <span className="value">{file.downloads}</span>
                    </div>
                  </div>
                  <div className="file-actions">
                    <button className="action-btn download">
                      <FiDownload /> تحميل
                    </button>
                    <div className="secondary-actions">
                      <button className="action-btn edit">
                        <FiEdit2 />
                      </button>
                      <button 
                        className="action-btn delete"
                        onClick={() => handleDeleteItem(file.id, true)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <FiFolder className="empty-icon" />
                <h3>لا توجد ملفات متاحة</h3>
                <p>قم بإضافة ملفات جديدة للمقرر الدراسي</p>
              </div>
            )}
          </div>
        ) : (
          <div className="links-grid">
            {filteredLinks.length > 0 ? (
              filteredLinks.map(link => (
                <div key={link.id} className="link-card">
                  <div className="link-source">
                    {getSourceIcon(link.source)}
                  </div>
                  <div className="link-content">
                    <h3>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.title}
                      </a>
                    </h3>
                    <div className="link-meta">
                      <span className="category">{link.category}</span>
                      <span className="visits">{link.visits} زيارة</span>
                      <span className="date">{link.date}</span>
                    </div>
                    <div className="link-url">
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.url}
                      </a>
                    </div>
                  </div>
                  <div className="link-actions">
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDeleteItem(link.id, false)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <FiLink className="empty-icon" />
                <h3>لا توجد روابط متاحة</h3>
                <p>قم بإضافة روابط خارجية مفيدة للمقرر</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* نافذة إضافة عنصر جديد */}
      {showAddModal && (
        <div className="add-modal">
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h3>إضافة عنصر جديد</h3>
              <button 
                className="close-btn"
                onClick={() => setShowAddModal(false)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>نوع العنصر</label>
                <select
                  value={newItem.type}
                  onChange={(e) => setNewItem({...newItem, type: e.target.value})}
                >
                  <option value="file">ملف محلي</option>
                  <option value="link">رابط خارجي</option>
                </select>
              </div>

              {newItem.type === 'file' ? (
                <div className="form-group">
                  <label>اختر ملف</label>
                  <label className="file-upload">
                    <input 
                      type="file" 
                      onChange={(e) => setNewItem({...newItem, file: e.target.files[0]})}
                    />
                    <span className="upload-label">
                      {newItem.file ? newItem.file.name : 'انقر لاختيار ملف'}
                    </span>
                  </label>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label>عنوان الرابط</label>
                    <input
                      type="text"
                      placeholder="أدخل عنوانًا للرابط"
                      value={newItem.name}
                      onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>رابط URL</label>
                    <input
                      type="url"
                      placeholder="https://example.com"
                      value={newItem.url}
                      onChange={(e) => setNewItem({...newItem, url: e.target.value})}
                    />
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button 
                className="cancel-btn"
                onClick={() => setShowAddModal(false)}
              >
                إلغاء
              </button>
              <button 
                className="submit-btn"
                onClick={handleAddItem}
              >
                حفظ العنصر
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Materials;