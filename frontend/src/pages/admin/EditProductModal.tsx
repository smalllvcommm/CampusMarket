import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faImage } from '@fortawesome/free-solid-svg-icons';
import { uploadApi } from '../../services/api.ts';
import './EditProductModal.css';

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  product: any;
}

interface ProductFormData {
  title: string;
  description: string;
  price: string;
  categoryId: string;
  degree: string;
  status: string;
  imgUrls: string;
}

const EditProductModal: React.FC<EditProductModalProps> = ({ isOpen, onClose, onSuccess, product }) => {
  const [formData, setFormData] = useState<ProductFormData>({
    title: '',
    description: '',
    price: '',
    categoryId: '1',
    degree: '1',
    status: '1',
    imgUrls: ''
  });
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        categoryId: product.categoryId?.toString() || '1',
        degree: product.degree?.toString() || '1',
        status: product.status?.toString() || '1',
        imgUrls: product.imgUrls || ''
      });
      setImages(product.imgUrls ? product.imgUrls.split(',') : []);
    }
  }, [product]);

  if (!isOpen) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const response: any = await uploadApi.uploadImage(file);
        if (response.code === 200) {
          return response.data;
        }
        throw new Error(response.msg || '上传失败');
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      setImages([...images, ...uploadedUrls]);
      setFormData({ ...formData, imgUrls: [...images, ...uploadedUrls].join(',') });
    } catch (err: any) {
      setError(err.message || '图片上传失败');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    setFormData({ ...formData, imgUrls: newImages.join(',') });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.title || !formData.price) {
      setError('请填写商品名称和价格');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`http://localhost:8080/api/goods/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : ''
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          price: parseFloat(formData.price),
          categoryId: parseInt(formData.categoryId),
          degree: parseInt(formData.degree),
          status: parseInt(formData.status),
          imgUrls: formData.imgUrls,
          userId: product.userId || 1
        })
      });

      const result = await response.json();
      if (result.code === 200) {
        onSuccess();
        onClose();
      } else {
        setError(result.msg || '更新失败');
      }
    } catch (err: any) {
      setError(err.message || '更新失败');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>编辑商品</h2>
          <button className="close-btn" onClick={onClose}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label>商品名称 *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="请输入商品名称"
              required
            />
          </div>

          <div className="form-group">
            <label>商品描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="请输入商品描述"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>价格 *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>

            <div className="form-group">
              <label>分类</label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              >
                <option value="1">电子产品</option>
                <option value="2">运动器材</option>
                <option value="3">书籍</option>
                <option value="4">其他</option>
              </select>
            </div>

            <div className="form-group">
              <label>新旧程度</label>
              <select
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
              >
                <option value="1">全新</option>
                <option value="2">九成新</option>
                <option value="3">八成新</option>
                <option value="4">八成新以下</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>商品状态</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="1">在售</option>
              <option value="2">已售</option>
              <option value="3">下架</option>
            </select>
          </div>

          <div className="form-group">
            <label>商品图片</label>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              multiple
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="upload-btn"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              <FontAwesomeIcon icon={faImage} />
              <span>{uploading ? '上传中...' : '选择图片'}</span>
            </button>

            {images.length > 0 && (
              <div className="image-preview">
                {images.map((url, index) => (
                  <div key={index} className="image-item">
                    <img src={url} alt={`商品图片${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => removeImage(index)}
                    >
                      <FontAwesomeIcon icon={faTimes} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? '提交中...' : '保存修改'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;