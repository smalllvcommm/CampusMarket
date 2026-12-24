package com.campusmarket.backend.mapper;

import com.campusmarket.backend.entity.dto.SysUser;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

/**
 * <p>
 * 用户表 Mapper 接口
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Mapper
public interface UserMapper extends BaseMapper<SysUser> {

}
