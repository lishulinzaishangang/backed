const { sequelize, DataTypes } = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        comment: '用户名'
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: '密码（加密）'
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        comment: '邮箱'
    },
    role: {
        type: DataTypes.STRING(20),
        defaultValue: 'user',
        comment: '角色：admin, user'
    },
    avatar: {
        type: DataTypes.STRING(255),
        comment: '头像 URL'
    },
    status: {
        type: DataTypes.TINYINT,
        defaultValue: 1,
        comment: '状态：0 禁用，1 正常'
    }
}, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = User;
