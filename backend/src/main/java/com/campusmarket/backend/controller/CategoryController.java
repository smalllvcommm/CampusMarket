package com.campusmarket.backend.controller;

import com.campusmarket.backend.entity.Category;
import com.campusmarket.backend.entity.Result;
import com.campusmarket.backend.service.ICategoryService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Resource
    ICategoryService categoryService;

    @GetMapping("/list")
    public Result<List<Category>> listCategories() {
        List<Category> categories = categoryService.list();
        if (categories.isEmpty()) {
            initDefaultCategories();
            categories = categoryService.list();
        }
        return Result.success(categories);
    }

    @PostMapping("/add")
    public Result<Category> addCategory(@RequestBody Category category) {
        category.setCreateTime(LocalDateTime.now());
        if (category.getSort() == null) {
            category.setSort(0);
        }
        boolean success = categoryService.save(category);
        if (success) {
            return Result.success(category);
        }
        return Result.failure(400, "添加分类失败");
    }

    @PutMapping("/{id}")
    public Result<Category> updateCategory(@PathVariable Integer id, @RequestBody Category category) {
        Category existingCategory = categoryService.getById(id);
        if (existingCategory == null) {
            return Result.failure(404, "分类不存在");
        }
        category.setId(id);
        boolean success = categoryService.updateById(category);
        if (success) {
            return Result.success(category);
        }
        return Result.failure(400, "更新分类失败");
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteCategory(@PathVariable Integer id) {
        Category category = categoryService.getById(id);
        if (category == null) {
            return Result.failure(404, "分类不存在");
        }
        boolean success = categoryService.removeById(id);
        if (success) {
            return Result.success();
        }
        return Result.failure(400, "删除分类失败");
    }

    private void initDefaultCategories() {
        String[] defaultCategories = {"电子产品", "运动器材", "书籍", "其他"};
        for (int i = 0; i < defaultCategories.length; i++) {
            Category category = new Category();
            category.setName(defaultCategories[i]);
            category.setSort(i + 1);
            category.setCreateTime(LocalDateTime.now());
            categoryService.save(category);
        }
    }
}