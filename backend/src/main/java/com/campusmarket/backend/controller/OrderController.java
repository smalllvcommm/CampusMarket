package com.campusmarket.backend.controller;

import com.campusmarket.backend.entity.Order;
import com.campusmarket.backend.entity.Result;
import com.campusmarket.backend.service.IOrderService;
import jakarta.annotation.Resource;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.dao.DataAccessException;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Resource
    IOrderService orderService;

    private Integer getCurrentUserId(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        return userId != null ? userId.intValue() : null;
    }

    @GetMapping("/list")
    public Result<List<Order>> listOrders(HttpServletRequest request) {
        try {
            Integer userId = getCurrentUserId(request);
            if (userId == null) {
                return Result.failure(401, "未登录");
            }
            
            QueryWrapper<Order> queryWrapper = new QueryWrapper<>();
            queryWrapper.eq("buyer_id", userId).or().eq("seller_id", userId);
            List<Order> orders = orderService.list(queryWrapper);
            return Result.success(orders);
        } catch (DataAccessException e) {
            return Result.success(Collections.emptyList());
        }
    }

    @GetMapping("/{id}")
    public Result<Order> getOrder(@PathVariable Integer id, HttpServletRequest request) {
        try {
            Integer userId = getCurrentUserId(request);
            if (userId == null) {
                return Result.failure(401, "未登录");
            }
            
            Order order = orderService.getById(id);
            if (order == null) {
                return Result.failure(404, "订单不存在");
            }
            
            if (!order.getBuyerId().equals(userId) && !order.getSellerId().equals(userId)) {
                return Result.failure(403, "无权访问此订单");
            }
            
            return Result.success(order);
        } catch (DataAccessException e) {
            return Result.failure(404, "订单不存在");
        }
    }
}