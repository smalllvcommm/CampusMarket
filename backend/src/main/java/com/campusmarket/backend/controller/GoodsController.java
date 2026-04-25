package com.campusmarket.backend.controller;

import com.campusmarket.backend.entity.Goods;
import com.campusmarket.backend.entity.Result;
import com.campusmarket.backend.service.IGoodsService;
import jakarta.annotation.Resource;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;

@RestController
@RequestMapping("/api/goods")
public class GoodsController {

    @Resource
    IGoodsService goodsService;

    private Integer getCurrentUserId(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        return userId != null ? userId.intValue() : null;
    }

    @GetMapping("/list")
    public Result<List<Goods>> listGoods() {
        List<Goods> goods = goodsService.list();
        return Result.success(goods);
    }

    @GetMapping("/my")
    public Result<List<Goods>> listMyGoods(HttpServletRequest request) {
        Integer userId = getCurrentUserId(request);
        if (userId == null) {
            return Result.failure(401, "未登录");
        }
        QueryWrapper<Goods> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        List<Goods> goods = goodsService.list(queryWrapper);
        return Result.success(goods);
    }

    @GetMapping("/{id}")
    public Result<Goods> getGoods(@PathVariable Integer id) {
        Goods goods = goodsService.getById(id);
        if (goods == null) {
            return Result.failure(404, "商品不存在");
        }
        return Result.success(goods);
    }

    @GetMapping("/category/{categoryId}")
    public Result<List<Goods>> getGoodsByCategory(@PathVariable Integer categoryId) {
        List<Goods> goods = goodsService.list();
        return Result.success(goods);
    }

    @PostMapping("/add")
    public Result<Goods> addGoods(@RequestBody Goods goods, HttpServletRequest request) {
        try {
            Integer userId = getCurrentUserId(request);
            goods.setUserId(userId);
            goods.setCreateTime(LocalDateTime.now());
            goods.setUpdateTime(LocalDateTime.now());
            if (goods.getStatus() == null) {
                goods.setStatus((byte) 1);
            }
            if (goods.getDegree() == null) {
                goods.setDegree((byte) 1);
            }
            boolean success = goodsService.save(goods);
            if (success) {
                return Result.success(goods);
            }
            return Result.failure(400, "添加商品失败");
        } catch (Exception e) {
            e.printStackTrace();
            return Result.failure(500, "添加商品失败: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public Result<Goods> updateGoods(@PathVariable Integer id, @RequestBody Goods goods, HttpServletRequest request) {
        try {
            Goods existingGoods = goodsService.getById(id);
            if (existingGoods == null) {
                return Result.failure(404, "商品不存在");
            }
            
            Integer userId = getCurrentUserId(request);
            if (!existingGoods.getUserId().equals(userId)) {
                return Result.failure(403, "无权修改他人商品");
            }
            
            goods.setId(id);
            goods.setUserId(userId);
            goods.setUpdateTime(LocalDateTime.now());
            boolean success = goodsService.updateById(goods);
            if (success) {
                return Result.success(goods);
            }
            return Result.failure(400, "更新商品失败");
        } catch (Exception e) {
            e.printStackTrace();
            return Result.failure(500, "更新商品失败: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteGoods(@PathVariable Integer id, HttpServletRequest request) {
        try {
            Goods goods = goodsService.getById(id);
            if (goods == null) {
                return Result.failure(404, "商品不存在");
            }
            
            Integer userId = getCurrentUserId(request);
            if (!goods.getUserId().equals(userId)) {
                return Result.failure(403, "无权删除他人商品");
            }
            
            boolean success = goodsService.removeById(id);
            if (success) {
                return Result.success();
            }
            return Result.failure(400, "删除商品失败");
        } catch (Exception e) {
            e.printStackTrace();
            return Result.failure(500, "删除商品失败: " + e.getMessage());
        }
    }
}