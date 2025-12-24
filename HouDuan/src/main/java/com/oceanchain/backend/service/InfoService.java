package com.oceanchain.backend.service;

import com.oceanchain.backend.pojo.Job;
import com.oceanchain.backend.pojo.News;
import com.oceanchain.backend.pojo.TeamMember;
import java.util.List;

public interface InfoService {
    List<News> getNews();
    List<TeamMember> getTeam();
    List<Job> getJobs();
    
    // Job CRUD
    void addJob(Job job);
    void updateJob(Job job);
    void deleteJob(Long id);

    // News CRUD
    void addNews(News news);
    void updateNews(News news);
    void deleteNews(Long id);

    // Team CRUD
    void addTeamMember(TeamMember member);
    void updateTeamMember(TeamMember member);
    void deleteTeamMember(Long dbId);
}

