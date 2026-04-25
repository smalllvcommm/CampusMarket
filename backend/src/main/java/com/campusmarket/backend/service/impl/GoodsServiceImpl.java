package com.campusmarket.backend.service.impl;

import com.campusmarket.backend.entity.Goods;
import com.campusmarket.backend.mapper.GoodsMapper;
import com.campusmarket.backend.service.IGoodsService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 闲置物品表 服务实现类
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Service
public class GoodsServiceImpl extends ServiceImpl<GoodsMapper, Goods> implements IGoodsService {

}
