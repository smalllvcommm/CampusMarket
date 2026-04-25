package com.campusmarket.backend.service.impl;

import com.campusmarket.backend.entity.UserAuth;
import com.campusmarket.backend.mapper.UserAuthMapper;
import com.campusmarket.backend.service.IUserAuthService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 实名认证表 服务实现类
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Service
public class UserAuthServiceImpl extends ServiceImpl<UserAuthMapper, UserAuth> implements IUserAuthService {

}
