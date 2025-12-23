-- 新闻数据
INSERT INTO news (publish_date, title, description, img_url) VALUES 
('2024.05.20', 'OceanChain 主网正式上线', '去中心化数据层现已正式运行。为 Web3 生态系统提供无限扩展的数据基础设施。', 'https://placehold.co/800x400/001133/00FFF2/png?text=Mainnet+Launch'),
('2024.04.15', '与 Polygon 达成战略合作伙伴关系', '扩展跨链生态系统。双方将在数据互操作性和隐私计算领域展开深度合作。', 'https://placehold.co/800x400/001133/00FFF2/png?text=Polygon+Partnership'),
('2024.03.10', '成功完成 A 轮融资', '获得 1000 万美元融资，由顶级风投领投，助力 Web3 数据革命。', 'https://placehold.co/800x400/001133/00FFF2/png?text=Series+A+Funding');

-- 团队数据
INSERT INTO team (display_id, name, role, img_url, description) VALUES
('01', 'ALEX.K', '创始人 / CEO', 'https://placehold.co/400x600/001133/00FFF2/png?text=AK', 'Alex 是 OceanChain 的创始人兼首席执行官，在区块链技术和分布式数据领域拥有超过 10 年的经验。他曾领导多个成功的 Web3 项目上线。'),
('02', 'SARAH.J', '首席技术官', 'https://placehold.co/400x600/001133/00FFF2/png?text=SJ', 'Sarah 负责 OceanChain 的整体技术架构和研发路线。她是分布式共识算法方面的专家，此前曾在某顶级公链担任核心开发。'),
('03', 'MIKE.T', '首席开发', 'https://placehold.co/400x600/001133/00FFF2/png?text=MT', 'Mike 领导我们的开发团队，专注于智能合约的安全性和链上交互的高效性。他是一位极客，对 Rust 和高性能计算充满热情。'),
('04', 'LINA.W', '产品总监', 'https://placehold.co/400x600/001133/00FFF2/png?text=LW', 'Lina 拥有丰富的产品设计和用户体验经验。她致力于将复杂的 Web3 概念转化为简单直观的用户产品，推动 OceanChain 的大规模采用。'),
('05', 'DAVID.C', '设计主管', 'https://placehold.co/400x600/001133/00FFF2/png?text=DC', 'David 负责 OceanChain 的视觉语言和品牌形象。他的设计风格融合了科技感与极简主义，为我们的用户带来了独特的 Web3 视觉体验。');

-- 职位数据
INSERT INTO job (title, location, type, description, apply_url) VALUES
('高级 RUST 工程师', '远程办公', '全职', '我们正在寻找一名经验丰富的 Rust 工程师，负责开发高性能、高安全性的分布式账本底层。你需要深入理解 Rust 内存模型，并有异步编程经验。', 'mailto:hr@oceanchain.com?subject=Apply for Rust Engineer'),
('前端开发专家', '上海 / 远程', '全职', '你将负责 OceanChain 官网及 Web3 应用的开发。需要精通 React、Tailwind CSS，并对 WebGL/Three.js 等视觉动效技术有浓厚兴趣。', 'https://t.me/oceanchain_hr'),
('社区运营经理', '亚太地区', '兼职', '负责 OceanChain 在社交媒体和社区平台（Discord, Twitter, Telegram）的日常运营和活动策划。需要具备优秀的英文沟通能力和 Web3 行业洞察力。', 'https://discord.gg/oceanchain');