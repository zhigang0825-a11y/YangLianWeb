package com.oceanchain.backend.pojo;

import lombok.Data;

@Data
public class News {
    // 数据库主键 (如果不展示给前端，可以加 @JsonIgnore)
    private Long id;
    
    // 前端需要的字段: date, title, desc, img
    private String date;
    private String title;
    private String desc;
    private String img;
}
