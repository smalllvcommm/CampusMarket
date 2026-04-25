package com.campusmarket.backend.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

/**
 * 自定义的JSON登录过滤器，用于处理JSON格式的登录请求
 */
public class JsonAuthenticationFilter extends UsernamePasswordAuthenticationFilter {

    public JsonAuthenticationFilter(AuthenticationManager authenticationManager) {
        super(authenticationManager);
        setFilterProcessesUrl("/api/auth/login");
    }

    @Override
    public Authentication attemptAuthentication(HttpServletRequest request, HttpServletResponse response) throws AuthenticationException {
        // 检查是否是JSON格式的请求
        if (request.getContentType() != null && request.getContentType().contains("application/json")) {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(request.getInputStream(), StandardCharsets.UTF_8))) {
                // 读取请求体
                StringBuilder sb = new StringBuilder();
                String line;
                while ((line = reader.readLine()) != null) {
                    sb.append(line);
                }
                String body = sb.toString();
                
                // 手动解析JSON，避免使用fastjson2
                String username = extractValue(body, "username");
                String password = extractValue(body, "password");
                
                // 创建认证令牌
                UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(username, password);
                return getAuthenticationManager().authenticate(authenticationToken);
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        }
        // 如果不是JSON格式的请求，使用默认的处理方式
        return super.attemptAuthentication(request, response);
    }
    
    /**
     * 手动解析JSON字符串，提取指定字段的值
     * @param json JSON字符串
     * @param field 字段名
     * @return 字段值
     */
    private String extractValue(String json, String field) {
        int start = json.indexOf("\"" + field + "\":");
        if (start == -1) {
            return null;
        }
        start = json.indexOf("\"", start + field.length() + 3);
        int end = json.indexOf("\"", start + 1);
        if (end == -1) {
            return null;
        }
        return json.substring(start + 1, end);
    }
}
