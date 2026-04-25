package com.campusmarket.backend.entity.dto;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import java.io.Serializable;
import java.time.LocalDateTime;

import com.baomidou.mybatisplus.annotation.TableName;
import com.campusmarket.backend.entity.BaseData;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@TableName("sys_user")
@AllArgsConstructor
@NoArgsConstructor
public class SysUser implements Serializable , BaseData {

    private static final long serialVersionUID = 1L;

    @TableId(value = "id", type = IdType.AUTO)
    private Long id;
    private String username;
    private String password;
    private String studentId;
    private String realName;
    private String phone;
    private String avatar;
    private Byte role;
    private Byte status;
    private LocalDateTime createTime;
}
