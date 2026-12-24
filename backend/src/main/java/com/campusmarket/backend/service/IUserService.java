package com.campusmarket.backend.service;

import com.campusmarket.backend.entity.dto.SysUser;
import com.baomidou.mybatisplus.extension.service.IService;
import org.springframework.security.core.userdetails.UserDetailsService;

/**
 * <p>
 * 用户表 服务类
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
public interface IUserService extends IService<SysUser>, UserDetailsService {
    SysUser findSysUserByName(String text);
    SysUser getCurrentUser();
}
