const express = require('express');
const router = express.Router();
const libraryService = require('../services/libraryService');

// 获取文库列表（侧边栏）
router.get('/docs', async (req, res) => {
    try {
        const { page = 1, pageSize = 20, category, keyword } = req.query;
        const data = await libraryService.getAllDocs(
            parseInt(page),
            parseInt(pageSize),
            category,
            keyword
        );
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
});

// 获取文档详情
router.get('/docs/:id', async (req, res) => {
    try {
        const data = await libraryService.getDocDetail(req.params.id);
        res.json({ code: 0, data });
    } catch (error) {
        res.status(404).json({ code: 404, message: error.message });
    }
});

// 获取热门文档
router.get('/hot', async (req, res) => {
    try {
        const data = await libraryService.getHotDocs();
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
});

// 获取分类列表
router.get('/categories', async (req, res) => {
    try {
        const data = await libraryService.getCategories();
        res.json({ code: 0, data });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
});

module.exports = router;