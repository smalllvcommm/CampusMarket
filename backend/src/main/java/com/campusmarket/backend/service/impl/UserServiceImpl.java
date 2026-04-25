package com.campusmarket.backend.service.impl;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.campusmarket.backend.entity.dto.SysUser;
import com.campusmarket.backend.mapper.UserMapper;
import com.campusmarket.backend.service.IUserService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campusmarket.backend.utils.FlowUtils;
import jakarta.annotation.Resource;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户表 服务实现类
 * </p>
 *
 * @author campus
 * @since 2026-04-18
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, SysUser> implements IUserService {

    @Resource
    StringRedisTemplate stringRedisTemplate;

    @Resource
    PasswordEncoder passwordEncoder;

    @Resource
    FlowUtils flow;

    /**
     * 从数据库中通过用户名或邮箱查找用户详细信息
     * @param username 用户名
     * @return 用户详细信息
     * @throws UsernameNotFoundException 如果用户未找到则抛出此异常
     */
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        SysUser sysUser = this.findSysUserByName(username);
        if(sysUser == null)
            throw new UsernameNotFoundException("用户名或密码错误");
        return org.springframework.security.core.userdetails.User
                .withUsername(username)
                .password(sysUser.getPassword())
                .build();
    }


    /**
     * 通过用户名查找用户
     * @param username 用户名
     * @return 账户实体
     */
    public SysUser findSysUserByName(String username){
        return this.query()
                .eq("username", username)
                .one();
    }

    /**
     * 查询指定用户名的用户是否已经存在
     * @param username 用户名
     * @return 是否存在
     */
    private boolean existsSysUserByUsername(String username){
        return this.baseMapper.exists(Wrappers.<SysUser>query().eq("username", username));
    }

    /**
     * 获取当前登录用户
     * @return 当前用户
     */
    @Override
    public SysUser getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            Object principal = authentication.getPrincipal();
            if (principal instanceof UserDetails) {
                String username = ((UserDetails) principal).getUsername();
                return this.findSysUserByName(username);
            }
        }
        return null;
    }
}