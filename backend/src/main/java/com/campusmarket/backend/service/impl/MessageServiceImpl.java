package com.campusmarket.backend.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campusmarket.backend.entity.Message;
import com.campusmarket.backend.mapper.MessageMapper;
import com.campusmarket.backend.service.IMessageService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageServiceImpl extends ServiceImpl<MessageMapper, Message> implements IMessageService {

    @Override
    public void sendMessage(Integer senderId, Integer receiverId, Integer goodsId, String content) {
        Message message = new Message();
        message.setSenderId(senderId);
        message.setReceiverId(receiverId);
        message.setGoodsId(goodsId);
        message.setContent(content);
        message.setIsRead(0);
        this.save(message);
    }

    @Override
    public List<Message> getConversation(Integer userId1, Integer userId2, Integer goodsId) {
        QueryWrapper<Message> wrapper = new QueryWrapper<>();
        wrapper.and(w -> w.eq("sender_id", userId1).eq("receiver_id", userId2)
                .or(w1 -> w1.eq("sender_id", userId2).eq("receiver_id", userId1)))
                .eq("goods_id", goodsId)
                .orderByAsc("create_time");
        return this.list(wrapper);
    }

    @Override
    public List<Message> getUserMessages(Integer userId) {
        QueryWrapper<Message> wrapper = new QueryWrapper<>();
        wrapper.and(w -> w.eq("receiver_id", userId).or().eq("sender_id", userId))
                .orderByDesc("create_time");
        return this.list(wrapper);
    }

    @Override
    public void markAsRead(Integer messageId) {
        Message message = this.getById(messageId);
        if (message != null) {
            message.setIsRead(1);
            this.updateById(message);
        }
    }

    @Override
    public int getUnreadCount(Integer userId) {
        QueryWrapper<Message> wrapper = new QueryWrapper<>();
        wrapper.eq("receiver_id", userId).eq("is_read", 0);
        return Math.toIntExact(this.count(wrapper));
    }
}
