import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faSignInAlt, faSignOutAlt, faSearch, faHome, faCog, faChevronLeft, faChevronRight, faComments } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../hooks/useAuth.tsx';
import { productApi } from '../services/api.ts';
import Chat from './components/Chat.tsx';
import './css/Home.css';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imgUrls: string;
  categoryId: number;
  degree: number;
  status: number;
  userId: number;
  createTime: string;
  updateTime: string;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(9);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [chatOpen, setChatOpen] = useState(false);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchKeyword]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchKeyword]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response: any = await productApi.getProducts();
      if (response.code === 200) {
        setProducts(response.data || []);
      } else {
        setError(response.msg || '获取商品失败');
      }
    } catch (err) {
      console.error('获取商品失败:', err);
      setError('获取商品失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let result = products;

    if (selectedCategory !== '全部') {
      const categoryMap: { [key: string]: number } = {
        '电子产品': 1,
        '运动器材': 2,
        '书籍': 3,
        '其他': 4
      };
      const categoryId = categoryMap[selectedCategory];
      result = result.filter(product => product.categoryId === categoryId);
    }

    if (searchKeyword) {
      const query = searchKeyword.toLowerCase();
      result = result.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(result);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchKeyword(searchQuery);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getImageUrl = (imgUrls: string) => {
    if (!imgUrls) {
      return 'https://via.placeholder.com/300x200?text=No+Image';
    }
    const firstImage = imgUrls.split(',')[0];
    return firstImage.startsWith('http') ? firstImage : `http://localhost:8080${firstImage}`;
  };

  const handleImageLoad = (productId: number) => {
    setLoadedImages(prev => new Set(prev).add(productId));
  };

  const handleContact = (product: Product) => {
    if (!isAuthenticated) {
      if (window.confirm('请先登录后再联系卖家，是否跳转到登录页面？')) {
        navigate('/login');
      }
      return;
    }
    setChatProduct(product);
    setChatOpen(true);
  };

  const handleCloseChat = () => {
    setChatOpen(false);
    setChatProduct(null);
  };

  // 分页逻辑
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    setLoadedImages(new Set());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <Link to="/" className="brand-link">校园闲置交易市场</Link>
          </div>
          <div className="navbar-links">
            <Link to="/" className="nav-link">
              <FontAwesomeIcon icon={faHome} />
              <span>首页</span>
            </Link>
            <Link to="/admin" className="nav-link">
              <FontAwesomeIcon icon={faCog} />
              <span>后台管理</span>
            </Link>
          </div>
          <div className="navbar-user">
            {isAuthenticated ? (
              <div className="user-menu">
                <span className="user-name">{user?.username}</span>
                <button onClick={handleLogout} className="logout-btn">
                  <FontAwesomeIcon icon={faSignOutAlt} />
                  <span>退出</span>
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="auth-btn">
                  <FontAwesomeIcon icon={faSignInAlt} />
                  <span>登录</span>
                </Link>
                <Link to="/register" className="auth-btn">
                  <FontAwesomeIcon icon={faUser} />
                  <span>注册</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="main-container">
        <div className="content">
          {/* 顶部筛选栏 */}
          <div className="filter-bar">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                className="search-input"
                placeholder="搜索商品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-btn">搜索</button>
            </form>
            
            <div className="category-filter">
              <span className="filter-label">分类：</span>
              <div className="category-buttons">
                <button 
                  className={`category-item ${selectedCategory === '全部' ? 'active' : ''}`}
                  onClick={() => handleCategoryChange('全部')}
                >
                  全部
                </button>
                <button 
                  className={`category-item ${selectedCategory === '电子产品' ? 'active' : ''}`}
                  onClick={() => handleCategoryChange('电子产品')}
                >
                  电子产品
                </button>
                <button 
                  className={`category-item ${selectedCategory === '运动器材' ? 'active' : ''}`}
                  onClick={() => handleCategoryChange('运动器材')}
                >
                  运动器材
                </button>
                <button 
                  className={`category-item ${selectedCategory === '书籍' ? 'active' : ''}`}
                  onClick={() => handleCategoryChange('书籍')}
                >
                  书籍
                </button>
                <button 
                  className={`category-item ${selectedCategory === '其他' ? 'active' : ''}`}
                  onClick={() => handleCategoryChange('其他')}
                >
                  其他
                </button>
              </div>
            </div>
          </div>

          <div className="content-header">
            <h2>商品列表</h2>
            <p>共 {filteredProducts.length} 件商品</p>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="products-grid">
            {currentItems.length === 0 && !error && (
              <div className="empty-state">
                没有找到相关商品
              </div>
            )}
            {currentItems.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {!loadedImages.has(product.id) && (
                    <div className="image-placeholder">
                      <div className="placeholder-spinner"></div>
                    </div>
                  )}
                  <img 
                    src={getImageUrl(product.imgUrls)} 
                    alt={product.title}
                    onLoad={() => handleImageLoad(product.id)}
                    style={{ opacity: loadedImages.has(product.id) ? 1 : 0 }}
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.title}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-bottom">
                    <span className="product-price">¥{product.price}</span>
                    <button className="contact-btn" onClick={() => handleContact(product)}>
                      <FontAwesomeIcon icon={faComments} />
                      联系卖家
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 分页组件 */}
          {totalPages > 1 && (
            <div className="pagination">
              <button 
                className="page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    className={`page-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button 
                className="page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <p>© 2026 校园闲置交易市场. 保留所有权利.</p>
        </div>
      </footer>

      {/* 聊天组件 */}
      {chatProduct && user && (
        <Chat
          isOpen={chatOpen}
          onClose={handleCloseChat}
          currentUserId={user.id || 1}
          sellerId={chatProduct.userId}
          sellerName="卖家"
          productTitle={chatProduct.title}
          productId={chatProduct.id}
        />
      )}
    </div>
  );
};

export default Home;