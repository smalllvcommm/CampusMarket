package com.campusmarket.backend.controller;

import com.campusmarket.backend.entity.Message;
import com.campusmarket.backend.service.IMessageService;
import com.campusmarket.backend.entity.Result;
import org.springframework.web.bind.annotation.*;

import jakarta.annotation.Resource;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "*")
public class MessageController {

    @Resource
    private IMessageService messageService;

    @PostMapping("/send")
    public Result<?> sendMessage(@RequestBody Map<String, Object> params) {
        Integer senderId = (Integer) params.get("senderId");
        Integer receiverId = (Integer) params.get("receiverId");
        Integer goodsId = (Integer) params.get("goodsId");
        String content = (String) params.get("content");
        
        if (senderId == null || receiverId == null || content == null || content.trim().isEmpty()) {
            return Result.failure(400, "参数错误");
        }
        
        messageService.sendMessage(senderId, receiverId, goodsId, content);
        return Result.success("发送成功");
    }

    @GetMapping("/conversation")
    public Result<?> getConversation(@RequestParam Integer userId1, 
                                     @RequestParam Integer userId2,
                                     @RequestParam Integer goodsId) {
        List<Message> messages = messageService.getConversation(userId1, userId2, goodsId);
        return Result.success(messages);
    }

    @GetMapping("/user")
    public Result<?> getUserMessages(@RequestParam Integer userId) {
        List<Message> messages = messageService.getUserMessages(userId);
        return Result.success(messages);
    }

    @PutMapping("/read/{id}")
    public Result<?> markAsRead(@PathVariable Integer id) {
        messageService.markAsRead(id);
        return Result.success("标记已读成功");
    }

    @GetMapping("/unread/{userId}")
    public Result<?> getUnreadCount(@PathVariable Integer userId) {
        int count = messageService.getUnreadCount(userId);
        return Result.success(count);
    }
}
