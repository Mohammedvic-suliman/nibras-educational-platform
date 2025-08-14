import React, { useState, useEffect } from 'react';
import './Resources.scss';
import { 
  FiUpload, FiDownload, FiTrash2, FiFolder, FiFile, 
  FiImage, FiVideo, FiMusic, FiSearch, FiShare2,
  FiPlus, FiGrid, FiList, FiStar, FiMoreVertical
} from 'react-icons/fi';
import { FaChalkboardTeacher } from 'react-icons/fa';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [currentFolder, setCurrentFolder] = useState('الكل');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  // بيانات نموذجية للموارد
  useEffect(() => {
    const mockResources = [
      {
        id: 1,
        name: 'ملخص الدرس الأول',
        type: 'pdf',
        size: '2.4 MB',
        date: '2023-05-10',
        folder: 'الرياضيات',
        starred: true,
        shared: true
      },
      {
        id: 2,
        name: 'تمارين إضافية',
        type: 'doc',
        size: '1.2 MB',
        date: '2023-05-15',
        folder: 'الرياضيات',
        starred: false,
        shared: false
      },
      {
        id: 3,
        name: 'شرح الفصل الثالث',
        type: 'video',
        size: '45.6 MB',
        date: '2023-04-28',
        folder: 'العلوم',
        starred: true,
        shared: true
      },
      {
        id: 4,
        name: 'صور توضيحية',
        type: 'image',
        size: '3.8 MB',
        date: '2023-05-01',
        folder: 'العلوم',
        starred: false,
        shared: false
      },
      {
        id: 5,
        name: 'نموذج اختبار',
        type: 'pdf',
        size: '1.5 MB',
        date: '2023-05-18',
        folder: 'اللغة العربية',
        starred: false,
        shared: true
      }
    ];
    setResources(mockResources);
  }, []);

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFolder = currentFolder === 'الكل' || resource.folder === currentFolder;
    return matchesSearch && matchesFolder;
  });

  const folders = ['الكل', ...new Set(resources.map(resource => resource.folder))];

  const getFileIcon = (type) => {
    switch(type) {
      case 'pdf':
        return <FiFile className="file-icon pdf" />;
      case 'doc':
        return <FiFile className="file-icon doc" />;
      case 'image':
        return <FiImage className="file-icon image" />;
      case 'video':
        return <FiVideo className="file-icon video" />;
      case 'audio':
        return <FiMusic className="file-icon audio" />;
      default:
        return <FiFile className="file-icon" />;
    }
  };

  const handleFileSelect = (id) => {
    if (selectedFiles.includes(id)) {
      setSelectedFiles(selectedFiles.filter(fileId => fileId !== id));
    } else {
      setSelectedFiles([...selectedFiles, id]);
    }
  };

  const handleShareFiles = () => {
    // هنا سيتم تنفيذ مشاركة الملفات المحددة
    alert(`سيتم مشاركة ${selectedFiles.length} ملف/ملفات مع الطلاب`);
    setSelectedFiles([]);
  };

  const handleDeleteFiles = () => {
    // هنا سيتم حذف الملفات المحددة
    setResources(resources.filter(resource => !selectedFiles.includes(resource.id)));
    setSelectedFiles([]);
  };

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      // هنا سيتم إنشاء مجلد جديد
      alert(`سيتم إنشاء مجلد جديد باسم: ${newFolderName}`);
      setNewFolderName('');
      setShowUploadModal(false);
    }
  };

  return (
    <div className="resources-container">
      <div className="resources-header">
        <h2><FaChalkboardTeacher /> الموارد التعليمية</h2>
        <div className="actions">
          <button 
            className="action-btn upload"
            onClick={() => setShowUploadModal(true)}
          >
            <FiUpload /> رفع ملف
          </button>
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <FiGrid />
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FiList />
            </button>
          </div>
        </div>
      </div>

      <div className="resources-toolbar">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="ابحث عن ملف أو مجلد..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="folder-filter">
          <FiFolder />
          <select 
            value={currentFolder} 
            onChange={(e) => setCurrentFolder(e.target.value)}
          >
            {folders.map(folder => (
              <option key={folder} value={folder}>{folder}</option>
            ))}
          </select>
        </div>

        {selectedFiles.length > 0 && (
          <div className="bulk-actions">
            <button className="action-btn share" onClick={handleShareFiles}>
              <FiShare2 /> مشاركة ({selectedFiles.length})
            </button>
            <button className="action-btn delete" onClick={handleDeleteFiles}>
              <FiTrash2 /> حذف ({selectedFiles.length})
            </button>
          </div>
        )}
      </div>

      <div className={`resources-content ${viewMode}`}>
        {viewMode === 'grid' ? (
          <div className="resources-grid">
            {filteredResources.length > 0 ? (
              filteredResources.map(resource => (
                <div 
                  key={resource.id}
                  className={`resource-card ${selectedFiles.includes(resource.id) ? 'selected' : ''}`}
                  onClick={() => handleFileSelect(resource.id)}
                >
                  <div className="card-header">
                    {getFileIcon(resource.type)}
                    <div className="resource-meta">
                      <span className="resource-name">{resource.name}</span>
                      <span className="resource-folder">{resource.folder}</span>
                    </div>
                    <button 
                      className={`star-btn ${resource.starred ? 'starred' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        // هنا سيتم تحديث حالة النجمة
                        setResources(resources.map(res => 
                          res.id === resource.id ? {...res, starred: !res.starred} : res
                        ));
                      }}
                    >
                      <FiStar />
                    </button>
                  </div>
                  <div className="card-footer">
                    <span className="resource-size">{resource.size}</span>
                    <span className="resource-date">{resource.date}</span>
                    {resource.shared && <span className="shared-badge">مشارك</span>}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <FiFile size={48} />
                <p>لا توجد موارد متاحة</p>
              </div>
            )}
          </div>
        ) : (
          <div className="resources-list">
            <div className="list-header">
              <span className="col-name">الاسم</span>
              <span className="col-type">النوع</span>
              <span className="col-size">الحجم</span>
              <span className="col-date">التاريخ</span>
              <span className="col-folder">المجلد</span>
              <span className="col-actions">إجراءات</span>
            </div>
            {filteredResources.length > 0 ? (
              filteredResources.map(resource => (
                <div 
                  key={resource.id}
                  className={`list-item ${selectedFiles.includes(resource.id) ? 'selected' : ''}`}
                  onClick={() => handleFileSelect(resource.id)}
                >
                  <div className="col-name">
                    {getFileIcon(resource.type)}
                    <span>{resource.name}</span>
                    {resource.starred && <FiStar className="star-icon" />}
                    {resource.shared && <span className="shared-badge">مشارك</span>}
                  </div>
                  <div className="col-type">{resource.type}</div>
                  <div className="col-size">{resource.size}</div>
                  <div className="col-date">{resource.date}</div>
                  <div className="col-folder">{resource.folder}</div>
                  <div className="col-actions">
                    <button className="action-btn download">
                      <FiDownload />
                    </button>
                    <button className="action-btn share">
                      <FiShare2 />
                    </button>
                    <button className="action-btn more">
                      <FiMoreVertical />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <FiFile size={48} />
                <p>لا توجد موارد متاحة</p>
              </div>
            )}
          </div>
        )}
      </div>

      {showUploadModal && (
        <div className="upload-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>رفع ملف جديد</h3>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowUploadModal(false);
                  setNewFolderName('');
                }}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="upload-options">
                <div className="upload-box">
                  <FiUpload size={48} />
                  <p>اسحب وأسقط الملفات هنا أو</p>
                  <button className="browse-btn">تصفح الملفات</button>
                  <p className="hint">الحد الأقصى لحجم الملف: 50MB</p>
                </div>
              </div>
              <div className="folder-creation">
                <h4>أو إنشاء مجلد جديد</h4>
                <div className="folder-input">
                  <FiFolder />
                  <input
                    type="text"
                    placeholder="اسم المجلد الجديد"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                  />
                  <button 
                    className="create-btn"
                    onClick={handleCreateFolder}
                  >
                    إنشاء
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="cancel-btn"
                onClick={() => {
                  setShowUploadModal(false);
                  setNewFolderName('');
                }}
              >
                إلغاء
              </button>
              <button className="confirm-btn">
                تأكيد الرفع
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resources;