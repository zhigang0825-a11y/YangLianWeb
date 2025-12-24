package com.oceanchain.backend.controller;

import com.oceanchain.backend.pojo.LoginRequest;
import com.oceanchain.backend.pojo.Result;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public Result<String> login(@RequestBody LoginRequest loginRequest) {
        if ("yanglian".equals(loginRequest.getUsername()) && "@Aa554851558".equals(loginRequest.getPassword())) {
            // In a real app, generate JWT token here.
            return Result.success("Login Successful"); 
        } else {
            return Result.error("Invalid username or password");
        }
    }
}

