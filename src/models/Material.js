const { sequelize, DataTypes } = require('../config/database');

const Material = sequelize.define('Material', {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    building_id: {
        type: DataTypes.BIGINT,
        field: 'building_id',
        comment: '关联的建筑ID'
    },
    title: {
        type: DataTypes.STRING(200),
        allowNull: false,
        comment: '资料标题'
    },
    content: {
        type: DataTypes.TEXT,
        comment: '资料内容'
    },
    type: {
        type: DataTypes.STRING(20),
        comment: '类型：document/paper/book/report'
    },
    author: {
        type: DataTypes.STRING(100),
        comment: '作者'
    },
    source: {
        type: DataTypes.STRING(200),
        comment: '来源'
    },
    file_url: {
        type: DataTypes.STRING(500),
        field: 'file_url',
        comment: '附件URL'
    },
    view_count: {
        type: DataTypes.INTEGER,
        field: 'view_count',
        defaultValue: 0,
        comment: '浏览次数'
    },
    status: {
        type: DataTypes.TINYINT,
        defaultValue: 1
    }
}, {
    tableName: 'materials',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Material;