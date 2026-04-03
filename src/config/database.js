const { Sequelize, DataTypes } = require('sequelize');

// 数据库连接配置（请修改为你的真实数据库信息）
const sequelize = new Sequelize('heritage_map', 'root', 'Aiit#123456', {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
    logging: false, // 关闭日志输出
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

// 测试连接
sequelize.authenticate()
    .then(() => console.log('✅ MySQL 数据库连接成功'))
    .catch(err => console.error('❌ 数据库连接失败:', err));

module.exports = { sequelize, DataTypes };