package com.campusmarket.backend.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.campusmarket.backend.entity.Message;

import java.util.List;

public interface IMessageService extends IService<Message> {
    
    void sendMessage(Integer senderId, Integer receiverId, Integer goodsId, String content);
    
    List<Message> getConversation(Integer userId1, Integer userId2, Integer goodsId);
    
    List<Message> getUserMessages(Integer userId);
    
    void markAsRead(Integer messageId);
    
    int getUnreadCount(Integer userId);
}
