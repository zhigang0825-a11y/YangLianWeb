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
// @CrossOrigin 已移除，由全局配置 WebConfig 接管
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

    // --- Job Management ---

    @org.springframework.web.bind.annotation.PostMapping("/jobs")
    public Result<String> addJob(@org.springframework.web.bind.annotation.RequestBody Job job) {
        infoService.addJob(job);
        return Result.success("Job added successfully");
    }

    @org.springframework.web.bind.annotation.PutMapping("/jobs")
    public Result<String> updateJob(@org.springframework.web.bind.annotation.RequestBody Job job) {
        infoService.updateJob(job);
        return Result.success("Job updated successfully");
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/jobs/{id}")
    public Result<String> deleteJob(@org.springframework.web.bind.annotation.PathVariable Long id) {
        infoService.deleteJob(id);
        return Result.success("Job deleted successfully");
    }

    // --- News Management ---

    @org.springframework.web.bind.annotation.PostMapping("/news")
    public Result<String> addNews(@org.springframework.web.bind.annotation.RequestBody News news) {
        infoService.addNews(news);
        return Result.success("News added successfully");
    }

    @org.springframework.web.bind.annotation.PutMapping("/news")
    public Result<String> updateNews(@org.springframework.web.bind.annotation.RequestBody News news) {
        infoService.updateNews(news);
        return Result.success("News updated successfully");
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/news/{id}")
    public Result<String> deleteNews(@org.springframework.web.bind.annotation.PathVariable Long id) {
        infoService.deleteNews(id);
        return Result.success("News deleted successfully");
    }

    // --- Team Management ---

    @org.springframework.web.bind.annotation.PostMapping("/team")
    public Result<String> addTeam(@org.springframework.web.bind.annotation.RequestBody TeamMember member) {
        infoService.addTeamMember(member);
        return Result.success("Team member added successfully");
    }

    @org.springframework.web.bind.annotation.PutMapping("/team")
    public Result<String> updateTeam(@org.springframework.web.bind.annotation.RequestBody TeamMember member) {
        infoService.updateTeamMember(member);
        return Result.success("Team member updated successfully");
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/team/{id}")
    public Result<String> deleteTeam(@org.springframework.web.bind.annotation.PathVariable Long id) {
        infoService.deleteTeamMember(id);
        return Result.success("Team member deleted successfully");
    }
}

