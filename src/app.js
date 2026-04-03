const express = require('express');
const cors = require('cors');
const { sequelize } = require('./config/database');

// 导入路由
const buildingRoutes = require('./routes/buildingRoutes');
const libraryRoutes = require('./routes/libraryRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const graphRoutes = require('./routes/graphRoutes');

// 导入模型（确保数据库表被创建）
const Building = require('./models/Building');
const User = require('./models/User');
const Material = require('./models/Material');
const LibraryDoc = require('./models/LibraryDoc');


const app = express();
const PORT = process.env.PORT || 8080;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use('/api/map', buildingRoutes);
app.use('/api/buildings', buildingRoutes);
app.use('/api/library', libraryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/graph', graphRoutes);

// 测试接口
app.get('/api/health', async (req, res) => {
    try {
        await sequelize.authenticate();
        res.json({ code: 0, message: '服务运行正常，数据库连接成功' });
    } catch (error) {
        res.json({ code: 0, message: '服务运行正常，但数据库连接失败', error: error.message });
    }
});

// 同步数据库（开发环境用）
sequelize.sync({ alter: true }).then(() => {
  console.log('✅ 数据库同步完成，表已创建');
}).catch(err => {
  console.error('❌ 数据库同步失败:', err);
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`🚀 后端服务已启动：http://localhost:${PORT}`);
    console.log(`📊 测试地址：http://localhost:${PORT}/api/health`);
    console.log(`🏛️ 建筑列表：http://localhost:${PORT}/api/buildings`);
    console.log(`📚 文库列表：http://localhost:${PORT}/api/library/docs`);
    console.log(`🔐 登录接口：http://localhost:${PORT}/api/auth/login`);
});