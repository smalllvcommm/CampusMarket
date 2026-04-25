package com.campusmarket.backend.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campusmarket.backend.entity.Order;
import com.campusmarket.backend.mapper.OrderMapper;
import com.campusmarket.backend.service.IOrderService;
import org.springframework.stereotype.Service;

@Service
public class OrderServiceImpl extends ServiceImpl<OrderMapper, Order> implements IOrderService {

}