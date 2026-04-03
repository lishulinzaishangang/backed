const express = require('express');
const router = express.Router();
const buildingService = require('../services/buildingService');

// 获取所有建筑坐标（地图标记）
router.get('/markers', async (req, res) => {
    try {
        const data = await buildingService.getAllMarkers();
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
});

// 获取建筑列表
router.get('/', async (req, res) => {
    try {
        const { page = 1, pageSize = 10, keyword } = req.query;
        const data = await buildingService.getBuildings(
            parseInt(page),
            parseInt(pageSize),
            keyword
        );
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
});

// 获取建筑详情
router.get('/:id', async (req, res) => {
    try {
        const data = await buildingService.getBuildingDetail(req.params.id);
        res.json({ code: 0, data });
    } catch (error) {
        res.status(404).json({ code: 404, message: error.message });
    }
});

// 按坐标范围查询
router.get('/bounds', async (req, res) => {
    try {
        const { minLat, maxLat, minLng, maxLng } = req.query;
        const data = await buildingService.getBuildingsByBounds(minLat, maxLat, minLng, maxLng);
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
});

module.exports = router;