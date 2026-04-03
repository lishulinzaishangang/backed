




const buildingService = require('../services/buildingService');

// 获取建筑列表（支持分页和搜索）
exports.getBuildings = async (req, res) => {
    try {
        let { page = 1, pageSize = 10, keyword = '' } = req.query;
        const data = await buildingService.getBuildings(
            parseInt(page),
            parseInt(pageSize),
            keyword
        );
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
};

// 获取建筑详情
exports.getBuildingDetail = async (req, res) => {
    try {
        const data = await buildingService.getBuildingDetail(req.params.id);
        res.json({ code: 0, data });
    } catch (error) {
        res.status(404).json({ code: 404, message: error.message });
    }
};

// 添加建筑
exports.addBuilding = async (req, res) => {
    try {
        const { name, description, category, dynasty, latitude, longitude, address, images, construction_year, cultural_level } = req.body;
        const Building = require('../models/Building');
        const newBuilding = await Building.create({
            name,
            description,
            category,
            dynasty,
            latitude,
            longitude,
            address,
            images: images || [],
            construction_year,
            cultural_level,
            status: 1
        });
        res.json({ code: 0, message: '添加成功', data: newBuilding });
    } catch (error) {
        res.status(400).json({ code: 400, message: error.message });
    }
};

// 更新建筑
exports.updateBuilding = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const Building = require('../models/Building');
        const [updated] = await Building.update(updateData, { where: { id } });
        if (updated) {
            const updatedBuilding = await Building.findByPk(id);
            return res.json({ code: 0, message: '更新成功', data: updatedBuilding });
        }
        throw new Error('建筑不存在');
    } catch (error) {
        res.status(404).json({ code: 404, message: error.message });
    }
};

// 删除建筑
exports.deleteBuilding = async (req, res) => {
    try {
        const { id } = req.params;
        const Building = require('../models/Building');
        const deleted = await Building.destroy({ where: { id } });
        if (deleted) {
            return res.json({ code: 0, message: '删除成功' });
        }
        throw new Error('建筑不存在');
    } catch (error) {
        res.status(404).json({ code: 404, message: error.message });
    }
};