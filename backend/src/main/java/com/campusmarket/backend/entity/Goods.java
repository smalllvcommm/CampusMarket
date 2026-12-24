package com.campusmarket.backend.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 闲置物品表
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Getter
@Setter
public class Goods implements Serializable {

    private static final long serialVersionUID = 1L;

    @TableId(value = "id", type = IdType.AUTO)
    private Integer id;

    /**
     * 物品标题
     */
    private String title;

    /**
     * 物品描述
     */
    private String description;

    /**
     * 价格
     */
    private BigDecimal price;

    /**
     * 分类ID
     */
    private Integer categoryId;

    /**
     * 新旧程度 1全新 2九成新 3八成新 4以下
     */
    private Byte degree;

    /**
     * 图片，多个用逗号分隔
     */
    private String imgUrls;

    /**
     * 卖家ID
     */
    private Integer userId;

    /**
     * 1在售 2已售 3下架
     */
    private Byte status;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;
}
