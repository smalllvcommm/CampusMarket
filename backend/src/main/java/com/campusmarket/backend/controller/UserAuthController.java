package com.campusmarket.backend.controller;

import com.campusmarket.backend.entity.Result;
import com.campusmarket.backend.entity.dto.SysUser;
import com.campusmarket.backend.service.IUserService;
import jakarta.annotation.Resource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

/**
 * <p>
 * 用户认证表 前端控制器
 * </p>
 */
@RestController
@RequestMapping("/api/auth")
public class UserAuthController {

    @Resource
    IUserService userService;

    @Resource
    PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public Result<Void> register(@RequestBody RegisterRequest request) {
        if (userService.findSysUserByName(request.getUsername()) != null) {
            return Result.failure(400, "用户名已存在");
        }

        SysUser user = new SysUser();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setStudentId(request.getStudentId());
        user.setRealName(request.getRealName());
        user.setPhone(request.getPhone());
        user.setRole((byte) 1);
        user.setStatus((byte) 1);
        user.setCreateTime(LocalDateTime.now());

        boolean success = userService.save(user);
        if (success) {
            return Result.success();
        }
        return Result.failure(400, "注册失败");
    }

    public static class RegisterRequest {
        private String username;
        private String password;
        private String studentId;
        private String realName;
        private String phone;

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getStudentId() { return studentId; }
        public void setStudentId(String studentId) { this.studentId = studentId; }
        public String getRealName() { return realName; }
        public void setRealName(String realName) { this.realName = realName; }
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
    }
}