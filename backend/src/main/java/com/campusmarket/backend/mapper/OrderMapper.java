package com.campusmarket.backend.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campusmarket.backend.entity.Order;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface OrderMapper extends BaseMapper<Order> {

}