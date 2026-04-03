const express = require('express');
const router = express.Router();
const graphService = require('../services/graphService');

// 获取所有建筑
router.get('/buildings', async (req, res) => {
  try {
    const data = await graphService.getAllBuildings();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 获取关系
router.get('/relations', async (req, res) => {
  try {
    const data = await graphService.getAllRelations();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 获取统计
router.get('/statistics', async (req, res) => {
  try {
    const data = await graphService.getStatistics();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 搜索
router.get('/search', async (req, res) => {
  try {
    const { keyword } = req.query;
    const data = await graphService.search(keyword || '');
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;