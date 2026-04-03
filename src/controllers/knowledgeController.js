const { buildings } = require('../data/database');

// 获取知识导图数据（分类统计、朝代统计等）
exports.getKnowledgeMap = (req, res) => {
    // 按分类统计
    const categoryStats = {};
    const dynastyStats = {};

    buildings.forEach(building => {
        // 分类统计
        if (building.category) {
            categoryStats[building.category] = (categoryStats[building.category] || 0) + 1;
        }

        // 朝代统计
        if (building.dynasty) {
            dynastyStats[building.dynasty] = (dynastyStats[building.dynasty] || 0) + 1;
        }
    });

    // 转换为数组格式
    const categories = Object.keys(categoryStats).map(name => ({
        name,
        count: categoryStats[name],
        buildings: buildings.filter(b => b.category === name).map(b => ({
            id: b.id,
            name: b.name,
            description: b.description
        }))
    }));

    const dynasties = Object.keys(dynastyStats).map(name => ({
        name,
        count: dynastyStats[name],
        buildings: buildings.filter(b => b.dynasty === name).map(b => ({
            id: b.id,
            name: b.name,
            description: b.description
        }))
    }));

    res.json({
        code: 0,
        data: {
            totalBuildings: buildings.length,
            categories,
            dynasties,
            timeline: getTimelineData()  // 时间线数据
        }
    });
};

// 获取所有分类
exports.getCategories = (req, res) => {
    const categories = {};

    buildings.forEach(building => {
        if (building.category) {
            if (!categories[building.category]) {
                categories[building.category] = [];
            }
            categories[building.category].push({
                id: building.id,
                name: building.name,
                description: building.description
            });
        }
    });

    res.json({
        code: 0,
        data: categories
    });
};

// 获取朝代分布数据
exports.getDynasties = (req, res) => {
    const dynasties = {};

    buildings.forEach(building => {
        if (building.dynasty) {
            if (!dynasties[building.dynasty]) {
                dynasties[building.dynasty] = [];
            }
            dynasties[building.dynasty].push({
                id: building.id,
                name: building.name,
                description: building.description
            });
        }
    });

    res.json({
        code: 0,
        data: dynasties
    });
};

// 辅助函数：生成时间线数据
function getTimelineData() {
    // 简化版时间线，实际项目可以根据建筑的年代来生成
    const timelineMap = {
        '秦朝': { period: '公元前221-206年', buildings: [] },
        '汉朝': { period: '公元前202-公元220年', buildings: [] },
        '唐朝': { period: '618-907年', buildings: [] },
        '宋朝': { period: '960-1279年', buildings: [] },
        '元朝': { period: '1271-1368年', buildings: [] },
        '明朝': { period: '1368-1644年', buildings: [] },
        '清朝': { period: '1636-1912年', buildings: [] }
    };

    buildings.forEach(building => {
        if (timelineMap[building.dynasty]) {
            timelineMap[building.dynasty].buildings.push({
                id: building.id,
                name: building.name,
                description: building.description
            });
        }
    });

    return Object.keys(timelineMap)
        .filter(dynasty => timelineMap[dynasty].buildings.length > 0)
        .map(dynasty => ({
            dynasty,
            period: timelineMap[dynasty].period,
            buildings: timelineMap[dynasty].buildings
        }));
}