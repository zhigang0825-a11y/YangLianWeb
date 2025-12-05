package com.oceanchain.backend.pojo;

import lombok.Data;

@Data
public class Job {
    private Long id;
    
    // 前端需要的字段: title, loc, type
    private String title;
    private String loc;
    private String type;
}
