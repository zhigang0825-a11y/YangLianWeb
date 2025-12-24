package com.oceanchain.backend.pojo;

import lombok.Data;

@Data
public class TeamMember {
    // 数据库内部主键
    private Long dbId;
    
    // 前端需要的字段: name, role, id (如 '01'), img, desc
    private String name;
    private String role;
    private String id; // Display ID like '01'
    private String img;
    private String desc;
}
