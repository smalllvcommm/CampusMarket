import { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faTimes, faComments } from '@fortawesome/free-solid-svg-icons';
import messageApi from '../../services/messageApi';
import './Chat.css';

interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  goodsId: number;
  content: string;
  isRead: number;
  createTime: string;
}

interface ChatProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserId: number;
  sellerId: number;
  sellerName: string;
  productTitle: string;
  productId: number;
}

const Chat: React.FC<ChatProps> = ({
  isOpen,
  onClose,
  currentUserId,
  sellerId,
  sellerName,
  productTitle,
  productId
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && currentUserId && sellerId && productId) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [isOpen, currentUserId, sellerId, productId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const response: any = await messageApi.getConversation(currentUserId, sellerId, productId);
      if (response.code === 200) {
        setMessages(response.data || []);
      }
    } catch (err) {
      console.error('获取消息失败:', err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    setLoading(true);
    try {
      const response: any = await messageApi.sendMessage(
        currentUserId,
        sellerId,
        productId,
        newMessage.trim()
      );
      
      if (response.code === 200) {
        setNewMessage('');
        fetchMessages();
      } else {
        alert(response.msg || '发送失败');
      }
    } catch (err) {
      console.error('发送消息失败:', err);
      alert('发送失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) return null;

  return (
    <div className="chat-overlay">
      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-header-info">
            <FontAwesomeIcon icon={faComments} />
            <span>与 {sellerName} 聊天</span>
          </div>
          <button className="chat-close-btn" onClick={onClose}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        <div className="chat-product-info">
          <span>商品：{productTitle}</span>
        </div>

        <div className="chat-messages">
          {messages.length === 0 ? (
            <div className="chat-empty">
              暂无消息，开始聊天吧！
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${msg.senderId === currentUserId ? 'sent' : 'received'}`}
              >
                <div className="message-content">
                  <p>{msg.content}</p>
                  <span className="message-time">{formatTime(msg.createTime)}</span>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <textarea
            className="chat-input"
            placeholder="输入消息..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          <button
            className="chat-send-btn"
            onClick={handleSendMessage}
            disabled={loading || !newMessage.trim()}
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
