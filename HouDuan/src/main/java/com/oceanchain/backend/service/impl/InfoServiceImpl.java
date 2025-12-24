package com.oceanchain.backend.service.impl;

import com.oceanchain.backend.mapper.InfoMapper;
import com.oceanchain.backend.pojo.Job;
import com.oceanchain.backend.pojo.News;
import com.oceanchain.backend.pojo.TeamMember;
import com.oceanchain.backend.service.InfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InfoServiceImpl implements InfoService {

    @Autowired
    private InfoMapper infoMapper;

    @Override
    public List<News> getNews() {
        return infoMapper.selectAllNews();
    }

    @Override
    public List<TeamMember> getTeam() {
        return infoMapper.selectAllTeam();
    }

    @Override
    public List<Job> getJobs() {
        return infoMapper.selectAllJobs();
    }

    @Override
    public void addJob(Job job) {
        infoMapper.insertJob(job);
    }

    @Override
    public void updateJob(Job job) {
        infoMapper.updateJob(job);
    }

    @Override
    public void deleteJob(Long id) {
        infoMapper.deleteJob(id);
    }

    @Override
    public void addNews(News news) {
        infoMapper.insertNews(news);
    }

    @Override
    public void updateNews(News news) {
        infoMapper.updateNews(news);
    }

    @Override
    public void deleteNews(Long id) {
        infoMapper.deleteNews(id);
    }

    @Override
    public void addTeamMember(TeamMember member) {
        infoMapper.insertTeam(member);
    }

    @Override
    public void updateTeamMember(TeamMember member) {
        infoMapper.updateTeam(member);
    }

    @Override
    public void deleteTeamMember(Long dbId) {
        infoMapper.deleteTeam(dbId);
    }
}

