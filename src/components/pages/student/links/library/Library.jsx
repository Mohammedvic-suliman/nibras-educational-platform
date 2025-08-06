import React, { useState } from 'react';
import { FiSearch, FiBook, FiBookOpen, FiFilter, FiShoppingCart, FiStar, FiDownload, FiLock } from 'react-icons/fi';
import './Library.scss';

const Library = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // بيانات المواد المكتبية
  const libraryMaterials = [
    {
      id: 1,
      title: 'الرياضيات المتقدمة',
      author: 'د. أحمد خالد',
      type: 'كتاب',
      category: 'الرياضيات',
      price: 0,
      rating: 4.8,
      downloads: 1245,
      isNew: true,
      image: '/images/math-book.jpg'
    },
    {
      id: 2,
      title: 'أسس الفيزياء الحديثة',
      author: 'أ. سارة محمد',
      type: 'ملخص',
      category: 'الفيزياء',
      price: 15,
      rating: 4.5,
      downloads: 892,
      isFeatured: true,
      image: '/images/physics-summary.jpg'
    },
    {
      id: 3,
      title: 'تجارب كيميائية عملية',
      author: 'د. علي حسن',
      type: 'فيديو',
      category: 'الكيمياء',
      price: 25,
      rating: 4.9,
      downloads: 1567,
      isNew: true,
      image: '/images/chem-video.jpg'
    },
    {
      id: 4,
      title: 'تاريخ الأدب العربي',
      author: 'د. ليلى أحمد',
      type: 'كتاب',
      category: 'اللغة العربية',
      price: 0,
      rating: 4.7,
      downloads: 1023,
      image: '/images/arabic-lit.jpg'
    },
    {
      id: 5,
      title: 'قواعد اللغة الإنجليزية',
      author: 'أ. محمد سمير',
      type: 'ملخص',
      category: 'اللغة الإنجليزية',
      price: 10,
      rating: 4.3,
      downloads: 2345,
      isFeatured: true,
      image: '/images/english-grammar.jpg'
    },
    {
      id: 6,
      title: 'برمجة Python للمبتدئين',
      author: 'د. خالد وليد',
      type: 'دورة',
      category: 'الحاسوب',
      price: 30,
      rating: 4.9,
      downloads: 1890,
      image: '/images/python-course.jpg'
    }
  ];

  // التصنيفات المتاحة
  const categories = ['all', 'الرياضيات', 'الفيزياء', 'الكيمياء', 'اللغة العربية', 'اللغة الإنجليزية', 'الحاسوب'];

  // تصفية المواد حسب البحث والفلاتر
  const filteredMaterials = libraryMaterials
    .filter(material => {
      const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          material.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'all' || 
                          (activeFilter === 'free' && material.price === 0) ||
                          (activeFilter === 'paid' && material.price > 0);
      const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory;
      
      return matchesSearch && matchesFilter && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return b.id - a.id;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'downloads') return b.downloads - a.downloads;
      return 0;
    });

  return (
    <div className="library-container">
      <div className="library-header">
        <h2>المكتبة التعليمية</h2>
        <p>استكشف مجموعة واسعة من المصادر التعليمية المجانية والمدفوعة</p>
      </div>

      <div className="library-controls">
        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="ابحث عن مواد تعليمية..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <span className="filter-label"><FiFilter /> تصفية حسب:</span>
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              الكل
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'free' ? 'active' : ''}`}
              onClick={() => setActiveFilter('free')}
            >
              مجاني
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'paid' ? 'active' : ''}`}
              onClick={() => setActiveFilter('paid')}
            >
              مدفوع
            </button>
          </div>

          <div className="filter-group">
            <span className="filter-label">التصنيف:</span>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'جميع التصنيفات' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-label">ترتيب حسب:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">الأحدث</option>
              <option value="rating">التقييم</option>
              <option value="downloads">التحميلات</option>
            </select>
          </div>
        </div>
      </div>

      <div className="materials-grid">
        {filteredMaterials.length > 0 ? (
          filteredMaterials.map(material => (
            <div className="material-card" key={material.id}>
              <div className="material-image">
                <img src={material.image} alt={material.title} />
                {material.isNew && <span className="new-badge">جديد</span>}
                {material.isFeatured && <span className="featured-badge">مميز</span>}
                {material.price > 0 && (
                  <div className="price-tag">
                    <FiShoppingCart /> {material.price} ريال
                  </div>
                )}
              </div>
              
              <div className="material-info">
                <div className="material-type">{material.type}</div>
                <h3 className="material-title">{material.title}</h3>
                <p className="material-author">بواسطة: {material.author}</p>
                
                <div className="material-meta">
                  <span className="category-badge">{material.category}</span>
                  
                  <div className="rating">
                    <FiStar className="star-icon" /> {material.rating}
                  </div>
                </div>
                
                <div className="material-actions">
                  {material.price > 0 ? (
                    <button className="purchase-btn">
                      <FiShoppingCart /> شراء الآن
                    </button>
                  ) : (
                    <button className="download-btn">
                      <FiDownload /> تحميل مجاني
                    </button>
                  )}
                  
                  <button className="preview-btn">
                    <FiBookOpen /> معاينة
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>لا توجد نتائج مطابقة لبحثك</p>
            <button 
              className="reset-filters"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
                setSelectedCategory('all');
              }}
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;