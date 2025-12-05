package com.oceanchain.backend.service;

import com.oceanchain.backend.pojo.Job;
import com.oceanchain.backend.pojo.News;
import com.oceanchain.backend.pojo.TeamMember;
import java.util.List;

public interface InfoService {
    List<News> getNews();
    List<TeamMember> getTeam();
    List<Job> getJobs();
}

