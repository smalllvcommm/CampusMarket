import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faUser, faSignInAlt, faSignOutAlt, faPlus, faEdit, faTrash, faHome, faCog, faChevronLeft, faChevronRight, faBox, faClipboardList } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../hooks/useAuth.tsx';
import { productApi, orderApi } from '../services/api.ts';
import AddProductModal from './admin/AddProductModal.tsx';
import EditProductModal from './admin/EditProductModal.tsx';
import './css/Admin.css';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imgUrls: string;
  categoryId: number;
  degree: number;
  status: number;
  createTime: string;
}

interface Order {
  id: number;
  orderNo: string;
  buyerId: number;
  sellerId: number;
  goodsId: number;
  totalPrice: number;
  status: number;
  createTime: string;
}

const Admin = () => {
  const [activeTab, setActiveTab] = useState<string>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentProductPage, setCurrentProductPage] = useState<number>(1);
  const [currentOrderPage, setCurrentOrderPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      fetchData();
    }
  }, [isAuthenticated, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'products') {
        await fetchProducts();
      } else {
        await fetchOrders();
      }
    } catch (err) {
      console.error('获取数据失败:', err);
      setError('获取数据失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response: any = await productApi.getMyProducts();
      if (response.code === 200) {
        setProducts(response.data || []);
      } else {
        setError(response.msg || '获取商品失败');
      }
    } catch (err) {
      console.error('获取商品失败:', err);
      setError('获取商品失败，请稍后重试');
    }
  };

  const fetchOrders = async () => {
    try {
      const response: any = await orderApi.getOrders();
      if (response.code === 200) {
        setOrders(response.data || []);
      } else {
        setError(response.msg || '获取订单失败');
      }
    } catch (err) {
      console.error('获取订单失败:', err);
      setError('获取订单失败，请稍后重试');
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentProductPage(1);
    setCurrentOrderPage(1);
    fetchData();
  };

  const handleAddProduct = () => {
    setShowAddModal(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  const handleDeleteProduct = async (productId: number) => {
    if (window.confirm('确定要删除这个商品吗？')) {
      try {
        const response: any = await productApi.deleteProduct(productId);
        if (response.code === 200) {
          await fetchProducts();
        } else {
          setError(response.msg || '删除商品失败');
        }
      } catch (err) {
        console.error('删除商品失败:', err);
        setError('删除商品失败，请稍后重试');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getImageUrl = (imgUrls: string) => {
    if (!imgUrls) {
      return 'https://via.placeholder.com/100x100?text=No+Image';
    }
    const firstImage = imgUrls.split(',')[0];
    return firstImage.startsWith('http') ? firstImage : `http://localhost:8080${firstImage}`;
  };

  const getStatusText = (status: number) => {
    const statusMap: { [key: number]: string } = {
      1: '在售',
      2: '已售',
      3: '下架'
    };
    return statusMap[status] || '未知';
  };

  const getOrderStatusText = (status: number) => {
    const statusMap: { [key: number]: string } = {
      1: '待付款',
      2: '待发货',
      3: '待收货',
      4: '已完成',
      5: '已取消'
    };
    return statusMap[status] || '未知';
  };

  // 分页逻辑
  const productIndexOfLastItem = currentProductPage * itemsPerPage;
  const productIndexOfFirstItem = productIndexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(productIndexOfFirstItem, productIndexOfLastItem);
  const totalProductPages = Math.ceil(products.length / itemsPerPage);

  const orderIndexOfLastItem = currentOrderPage * itemsPerPage;
  const orderIndexOfFirstItem = orderIndexOfLastItem - itemsPerPage;
  const currentOrders = orders.slice(orderIndexOfFirstItem, orderIndexOfLastItem);
  const totalOrderPages = Math.ceil(orders.length / itemsPerPage);

  const handleProductPageChange = (pageNumber: number) => {
    setCurrentProductPage(pageNumber);
  };

  const handleOrderPageChange = (pageNumber: number) => {
    setCurrentOrderPage(pageNumber);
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
    <div className="admin-page">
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
            <Link to="/admin" className="nav-link active">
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
            <Link to="/cart" className="cart-btn">
              <FontAwesomeIcon icon={faShoppingCart} />
              <span className="cart-count">0</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="admin-container">
        <div className="admin-content">
          <div className="admin-header">
            <h1>后台管理</h1>
            {activeTab === 'products' && (
              <button onClick={handleAddProduct} className="add-product-btn">
                <FontAwesomeIcon icon={faPlus} />
                <span>添加商品</span>
              </button>
            )}
          </div>

          <div className="admin-tabs">
            <button 
              className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => handleTabChange('products')}
            >
              <FontAwesomeIcon icon={faBox} />
              <span>商品管理</span>
            </button>
            <button 
              className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => handleTabChange('orders')}
            >
              <FontAwesomeIcon icon={faClipboardList} />
              <span>订单管理</span>
            </button>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {activeTab === 'products' && (
            <div className="products-section">
              <div className="products-table-container">
                <table className="products-table">
                  <thead>
                    <tr>
                      <th>商品图片</th>
                      <th>商品名称</th>
                      <th>价格</th>
                      <th>状态</th>
                      <th>创建时间</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentProducts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="empty-cell">
                          暂无商品
                        </td>
                      </tr>
                    ) : (
                      currentProducts.map((product) => (
                        <tr key={product.id}>
                          <td className="product-image-cell">
                            <img src={getImageUrl(product.imgUrls)} alt={product.title} />
                          </td>
                          <td>{product.title}</td>
                          <td>¥{product.price}</td>
                          <td>{getStatusText(product.status)}</td>
                          <td>{product.createTime}</td>
                          <td className="action-buttons">
                            <button 
                              className="edit-btn"
                              onClick={() => handleEditProduct(product)}
                            >
                              <FontAwesomeIcon icon={faEdit} />
                              编辑
                            </button>
                            <button 
                              className="delete-btn"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <FontAwesomeIcon icon={faTrash} />
                              删除
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* 商品分页 */}
              {totalProductPages > 1 && (
                <div className="pagination">
                  <button 
                    className="page-btn"
                    onClick={() => handleProductPageChange(currentProductPage - 1)}
                    disabled={currentProductPage === 1}
                  >
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </button>
                  
                  <div className="page-numbers">
                    {Array.from({ length: totalProductPages }, (_, index) => index + 1).map((page) => (
                      <button
                        key={page}
                        className={`page-number ${currentProductPage === page ? 'active' : ''}`}
                        onClick={() => handleProductPageChange(page)}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    className="page-btn"
                    onClick={() => handleProductPageChange(currentProductPage + 1)}
                    disabled={currentProductPage === totalProductPages}
                  >
                    <FontAwesomeIcon icon={faChevronRight} />
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-section">
              <div className="orders-table-container">
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>订单号</th>
                      <th>买家ID</th>
                      <th>卖家ID</th>
                      <th>商品ID</th>
                      <th>总金额</th>
                      <th>状态</th>
                      <th>创建时间</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="empty-cell">
                          暂无订单
                        </td>
                      </tr>
                    ) : (
                      currentOrders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.orderNo}</td>
                          <td>{order.buyerId}</td>
                          <td>{order.sellerId}</td>
                          <td>{order.goodsId}</td>
                          <td>¥{order.totalPrice}</td>
                          <td>{getOrderStatusText(order.status)}</td>
                          <td>{order.createTime}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* 订单分页 */}
              {totalOrderPages > 1 && (
                <div className="pagination">
                  <button 
                    className="page-btn"
                    onClick={() => handleOrderPageChange(currentOrderPage - 1)}
                    disabled={currentOrderPage === 1}
                  >
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </button>
                  
                  <div className="page-numbers">
                    {Array.from({ length: totalOrderPages }, (_, index) => index + 1).map((page) => (
                      <button
                        key={page}
                        className={`page-number ${currentOrderPage === page ? 'active' : ''}`}
                        onClick={() => handleOrderPageChange(page)}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    className="page-btn"
                    onClick={() => handleOrderPageChange(currentOrderPage + 1)}
                    disabled={currentOrderPage === totalOrderPages}
                  >
                    <FontAwesomeIcon icon={faChevronRight} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <p>© 2026 校园闲置交易市场. 保留所有权利.</p>
        </div>
      </footer>

      {/* 添加商品模态框 */}
      <AddProductModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={fetchProducts}
      />

      {/* 编辑商品模态框 */}
      {editingProduct && (
        <EditProductModal 
          isOpen={showEditModal}
          product={editingProduct}
          onClose={() => setShowEditModal(false)}
          onSuccess={fetchProducts}
        />
      )}
    </div>
  );
};

export default Admin;