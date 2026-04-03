const { sequelize, DataTypes } = require('../config/database');

const LibraryDoc = sequelize.define('LibraryDoc', {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING(200),
        allowNull: false,
        comment: '文档标题'
    },
    content: {
        type: DataTypes.TEXT,
        comment: '文档内容'
    },
    category: {
        type: DataTypes.STRING(50),
        comment: '分类'
    },
    dynasty: {
        type: DataTypes.STRING(50),
        comment: '朝代'
    },
    author: {
        type: DataTypes.STRING(100),
        comment: '作者'
    },
    file_url: {
        type: DataTypes.STRING(500),
        field: 'file_url',
        comment: '附件URL'
    },
    cover_image: {
        type: DataTypes.STRING(500),
        field: 'cover_image',
        comment: '封面图'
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
    tableName: 'library_docs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = LibraryDoc;