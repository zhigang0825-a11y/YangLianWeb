package com.oceanchain.backend.controller;

import com.oceanchain.backend.pojo.Job;
import com.oceanchain.backend.pojo.News;
import com.oceanchain.backend.pojo.TeamMember;
import com.oceanchain.backend.pojo.Result;
import com.oceanchain.backend.service.InfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // 允许前端跨域访问
public class InfoController {

    @Autowired
    private InfoService infoService;

    @GetMapping("/news")
    public Result<List<News>> getNews() {
        List<News> list = infoService.getNews();
        return Result.success(list);
    }

    @GetMapping("/team")
    public Result<List<TeamMember>> getTeam() {
        List<TeamMember> list = infoService.getTeam();
        return Result.success(list);
    }

    @GetMapping("/jobs")
    public Result<List<Job>> getJobs() {
        List<Job> list = infoService.getJobs();
        return Result.success(list);
    }
}

