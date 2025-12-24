-- 先尝试创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS oceanchain_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 切换到该数据库
USE oceanchain_db;

-- 1. 新闻表
DROP TABLE IF EXISTS news;
CREATE TABLE news (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    publish_date VARCHAR(20),
    title VARCHAR(255),
    description TEXT,
    img_url VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO news (publish_date, title, description, img_url) VALUES 
('2024.05.20', 'OceanChain 主网正式上线', '去中心化数据层现已正式运行。为 Web3 生态系统提供无限扩展的数据基础设施。', 'https://placehold.co/800x400/001133/00FFF2/png?text=Mainnet+Launch'),
('2024.04.15', '与 Polygon 达成战略合作伙伴关系', '扩展跨链生态系统。双方将在数据互操作性和隐私计算领域展开深度合作。', 'https://placehold.co/800x400/001133/00FFF2/png?text=Polygon+Partnership'),
('2024.03.10', '成功完成 A 轮融资', '获得 1000 万美元融资，由顶级风投领投，助力 Web3 数据革命。', 'https://placehold.co/800x400/001133/00FFF2/png?text=Series+A+Funding');

-- 2. 团队表
DROP TABLE IF EXISTS team;
CREATE TABLE team (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    display_id VARCHAR(10),
    name VARCHAR(100),
    role VARCHAR(100),
    img_url VARCHAR(255),
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO team (display_id, name, role, img_url, description) VALUES
('01', 'ALEX.K', '创始人 / CEO', 'https://placehold.co/400x600/001133/00FFF2/png?text=AK', 'Alex 是 OceanChain 的创始人兼首席执行官，在区块链技术和分布式数据领域拥有超过 10 年的经验。'),
('02', 'SARAH.J', '首席技术官', 'https://placehold.co/400x600/001133/00FFF2/png?text=SJ', 'Sarah 负责 OceanChain 的整体技术架构和研发路线。她是分布式共识算法方面的专家。'),
('03', 'MIKE.T', '首席开发', 'https://placehold.co/400x600/001133/00FFF2/png?text=MT', 'Mike 领导我们的开发团队，专注于智能合约的安全性和链上交互的高效性。'),
('04', 'LINA.W', '产品总监', 'https://placehold.co/400x600/001133/00FFF2/png?text=LW', 'Lina 拥有丰富的产品设计和用户体验经验，推动 OceanChain 的大规模采用。'),
('05', 'DAVID.C', '设计主管', 'https://placehold.co/400x600/001133/00FFF2/png?text=DC', 'David 负责 OceanChain 的视觉语言和品牌形象，融合了科技感与极简主义。');

-- 3. 职位表
DROP TABLE IF EXISTS job;
CREATE TABLE job (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    location VARCHAR(100),
    type VARCHAR(50),
    description TEXT,
    apply_url VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO job (title, location, type, description, apply_url) VALUES
('高级 RUST 工程师', '远程办公', '全职', '负责开发高性能、高安全性的分布式账本底层。', 'mailto:hr@oceanchain.com'),
('前端开发专家', '上海 / 远程', '全职', '负责 OceanChain 官网及 Web3 应用的开发。', 'https://t.me/oceanchain_hr'),
('社区运营经理', '亚太地区', '兼职', '负责社交媒体和社区平台的日常运营和活动策划。', 'https://discord.gg/oceanchain');
