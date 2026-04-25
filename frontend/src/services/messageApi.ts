import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const messageApi = {
  sendMessage: async (senderId: number, receiverId: number, goodsId: number | null, content: string) => {
    const response = await axios.post(`${API_BASE_URL}/messages/send`, {
      senderId,
      receiverId,
      goodsId,
      content
    });
    return response.data;
  },

  getConversation: async (userId1: number, userId2: number, goodsId: number) => {
    const response = await axios.get(`${API_BASE_URL}/messages/conversation`, {
      params: { userId1, userId2, goodsId }
    });
    return response.data;
  },

  getUserMessages: async (userId: number) => {
    const response = await axios.get(`${API_BASE_URL}/messages/user`, {
      params: { userId }
    });
    return response.data;
  },

  markAsRead: async (messageId: number) => {
    const response = await axios.put(`${API_BASE_URL}/messages/read/${messageId}`);
    return response.data;
  },

  getUnreadCount: async (userId: number) => {
    const response = await axios.get(`${API_BASE_URL}/messages/unread/${userId}`);
    return response.data;
  }
};

export default messageApi;
