package com.campusmarket.backend.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campusmarket.backend.entity.Category;
import com.campusmarket.backend.mapper.CategoryMapper;
import com.campusmarket.backend.service.ICategoryService;
import org.springframework.stereotype.Service;

@Service
public class CategoryServiceImpl extends ServiceImpl<CategoryMapper, Category> implements ICategoryService {

}