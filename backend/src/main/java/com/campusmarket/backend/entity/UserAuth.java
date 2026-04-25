package com.campusmarket.backend.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.io.Serializable;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

/**
 * <p>
 * 实名认证表
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Getter
@Setter
@TableName("user_auth")
public class UserAuth implements Serializable {

    private static final long serialVersionUID = 1L;

    @TableId(value = "id", type = IdType.AUTO)
    private Integer id;

    /**
     * 用户ID
     */
    private Integer userId;

    /**
     * 身份证号
     */
    private String idCard;

    /**
     * 0待审核 1通过 2拒绝
     */
    private Byte status;

    private LocalDateTime auditTime;

    private LocalDateTime createTime;
}
