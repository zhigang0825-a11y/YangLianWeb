package com.oceanchain.backend.mapper;

import com.oceanchain.backend.pojo.Job;
import com.oceanchain.backend.pojo.News;
import com.oceanchain.backend.pojo.TeamMember;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface InfoMapper {
    List<News> selectAllNews();
    List<TeamMember> selectAllTeam();
    List<Job> selectAllJobs();
    
    // Job CRUD
    int insertJob(Job job);
    int updateJob(Job job);
    int deleteJob(Long id);

    // News CRUD
    int insertNews(News news);
    int updateNews(News news);
    int deleteNews(Long id);

    // Team CRUD
    int insertTeam(TeamMember teamMember);
    int updateTeam(TeamMember teamMember);
    int deleteTeam(Long dbId);
}
