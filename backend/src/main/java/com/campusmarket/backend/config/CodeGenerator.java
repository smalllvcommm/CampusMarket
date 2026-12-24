package com.campusmarket.backend.config;

import com.baomidou.mybatisplus.generator.FastAutoGenerator;
import com.baomidou.mybatisplus.generator.config.OutputFile;
import com.baomidou.mybatisplus.generator.engine.FreemarkerTemplateEngine;

import java.util.Collections;

public class CodeGenerator {
    public static void main(String[] args) {
        FastAutoGenerator.create(
                        "jdbc:mysql://localhost:3306/campus_market?useUnicode=true&characterEncoding=utf-8&serverTimezone=Asia/Shanghai",
                        "root",
                        "123456"  // 改成你自己的 MySQL 密码
                )
                .globalConfig(builder -> {
                    builder.author("campus")
                            // 👇 绝对路径 100% 对应你的项目
                            .outputDir("C:\\Users\\33211\\Desktop\\CampusMarket\\backend\\src\\main\\java")
                            .disableOpenDir()
                            .commentDate("yyyy-MM-dd");
                })
                .packageConfig(builder -> {
                    // 👇 包名完全匹配你的结构
                    builder.parent("com.campusmarket.backend")
                            .controller("controller")   // 生成到 controller
                            .entity("entity")           // 生成到 entity
                            .mapper("mapper")           // 生成到 mapper
                            .service("service")         // 生成到 service
                            .serviceImpl("service.impl")
                            // XML 也生成到正确位置
                            .pathInfo(Collections.singletonMap(
                                    OutputFile.xml,
                                    "C:\\Users\\33211\\Desktop\\CampusMarket\\backend\\src\\main\\resources\\mapper"
                            ));
                })
                .strategyConfig(builder -> {
                    // 你建的 4 张表
                    builder.addInclude("user", "user_auth", "category", "goods")
                            .entityBuilder().enableLombok()
                            .controllerBuilder().enableRestStyle()
                            .mapperBuilder().enableMapperAnnotation();
                })
                .templateEngine(new FreemarkerTemplateEngine())
                .execute();
    }
}