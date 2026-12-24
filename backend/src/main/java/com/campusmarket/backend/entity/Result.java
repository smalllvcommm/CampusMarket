package com.campusmarket.backend.entity;

import com.alibaba.fastjson2.JSONObject;
import com.alibaba.fastjson2.JSONWriter;
import org.slf4j.MDC;

import java.util.Optional;

/**
 * 响应结果实体类
 * @param id
 * @param code 状态码
 * @param msg  响应信息
 * @param data 响应数据
 * @param <T>  响应数据类型
 */
public record Result<T> (long id, int code, String msg, T data) {
    // 接口处理成功，并且需要向前端返回业务数据时使用
    public static <T> Result<T> success(T data) {
        return new Result<>(requestId(), 200, "请求成功", data);
    }
    // 接口处理成功，不需要向前端返回业务数据时使用
    public static <T> Result<T> success() {
        return success(null);
    }
    // 接口处理失败，向前端返回状态码和响应信息
    public static <T> Result<T> failure(int code, String msg) {
        return new Result<>(requestId(), code, msg, null);
    }
    // 已登录但是没有权限，
    public static <T> Result<T> forbidden(String msg) {
        return failure(403, msg);
    }
    // 未登录，登录状态过期吗，或者携带的令牌无效、过期，需要重新登录认证
    public static <T> Result<T> unauthorized(String msg) {
        return failure(401, msg);
    }

    /**
     * 快速将当前对象实体转换为JSON字符串格式
     * @return JSON字符串
     */
    public String asJsonString() {
        return JSONObject.toJSONString(this, JSONWriter.Feature.WriteNulls);
    }

    /**
     * 获取当前请求ID方便快速定位错误
     * @return ID
     */
    private static long requestId() {
        String requestId = Optional.ofNullable(MDC.get("reqId")).orElse("0");
        return Long.parseLong(requestId);
    }

}
