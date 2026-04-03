const { Building, Material, LibraryDoc } = require('../models');
const { Op } = require('sequelize');

class BuildingService {
    // 获取所有建筑坐标（地图标记）
    async getAllMarkers() {
        const buildings = await Building.findAll({
            where: { status: 1 },
            attributes: ['id', 'name', 'category', 'dynasty', 'latitude', 'longitude', 'address']
        });
        return buildings;
    }

    // 获取建筑列表（分页）
    async getBuildings(page, pageSize, keyword) {
        const where = { status: 1 };
        if (keyword) {
            where[Op.or] = [
                { name: { [Op.like]: `%${keyword}%` } },
                { description: { [Op.like]: `%${keyword}%` } }
            ];
        }

        const offset = (page - 1) * pageSize;
        const { count, rows } = await Building.findAndCountAll({
            where,
            limit: pageSize,
            offset,
            order: [['created_at', 'DESC']]
        });

        return {
            list: rows,
            total: count,
            page,
            pageSize
        };
    }

    // 获取建筑详情（包含资料）
    async getBuildingDetail(id) {
        const building = await Building.findOne({
            where: { id, status: 1 },
            include: [
                {
                    model: Material,
                    as: 'materials',
                    where: { status: 1 },
                    required: false
                }
            ]
        });

        if (!building) {
            throw new Error('建筑不存在');
        }

        // 获取关联的营造文库文档
        const relatedDocs = await LibraryDoc.findAll({
            where: {
                status: 1,
                [Op.or]: [
                    { title: { [Op.like]: `%${building.name}%` } },
                    { content: { [Op.like]: `%${building.name}%` } }
                ]
            },
            limit: 5
        });

        return {
            ...building.toJSON(),
            relatedDocs
        };
    }

    // 根据坐标范围查询
    async getBuildingsByBounds(minLat, maxLat, minLng, maxLng) {
        const where = { status: 1 };

        if (minLat && maxLat && minLng && maxLng) {
            where.latitude = { [Op.between]: [minLat, maxLat] };
            where.longitude = { [Op.between]: [minLng, maxLng] };
        }

        return await Building.findAll({ where });
    }
}

module.exports = new BuildingService();