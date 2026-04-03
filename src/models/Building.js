const { sequelize, DataTypes } = require('../config/database');

const Building = sequelize.define('Building', {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: '建筑名称'
    },
    description: {
        type: DataTypes.TEXT,
        comment: '详细描述'
    },
    category: {
        type: DataTypes.STRING(50),
        comment: '分类'
    },
    dynasty: {
        type: DataTypes.STRING(50),
        comment: '朝代'
    },
    latitude: {
        type: DataTypes.DECIMAL(10, 6),
        comment: '纬度'
    },
    longitude: {
        type: DataTypes.DECIMAL(10, 6),
        comment: '经度'
    },
    address: {
        type: DataTypes.STRING(255),
        comment: '详细地址'
    },
    images: {
        type: DataTypes.TEXT,
        comment: '图片URL列表，JSON格式',
        get() {
            const raw = this.getDataValue('images');
            if (!raw) return [];
            try {
                return JSON.parse(raw);
            } catch {
                return [];
            }
        },
        set(value) {
            this.setDataValue('images', JSON.stringify(value));
        }
    },
    construction_year: {
        type: DataTypes.STRING(50),
        field: 'construction_year',
        comment: '建造年份'
    },
    cultural_level: {
        type: DataTypes.STRING(50),
        field: 'cultural_level',
        comment: '文保等级'
    },
    status: {
        type: DataTypes.TINYINT,
        defaultValue: 1,
        comment: '状态：0删除，1正常'
    }
}, {
    tableName: 'buildings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Building;