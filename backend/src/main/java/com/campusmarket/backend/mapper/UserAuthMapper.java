package com.campusmarket.backend.mapper;

import com.campusmarket.backend.entity.UserAuth;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

/**
 * <p>
 * 实名认证表 Mapper 接口
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Mapper
public interface UserAuthMapper extends BaseMapper<UserAuth> {

}
