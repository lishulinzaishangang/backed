const { buildings } = require('../data/database');

// 获取所有建筑坐标（用于地图标记）
exports.getBuildingMarkers = (req, res) => {
    const markers = buildings.map(building => ({
        id: building.id,
        name: building.name,
        category: building.category,
        dynasty: building.dynasty,
        lat: building.location.lat,
        lng: building.location.lng,
        address: building.location.address
    }));

    res.json({
        code: 0,
        data: markers
    });
};

// 按地图边界查询建筑
exports.getBuildingsByBounds = (req, res) => {
    const { north, south, east, west } = req.query;

    // 如果没有提供边界参数，返回所有建筑
    if (!north && !south && !east && !west) {
        return res.json({
            code: 0,
            data: buildings
        });
    }

    // 转换参数为数字
    const bounds = {
        north: parseFloat(north),
        south: parseFloat(south),
        east: parseFloat(east),
        west: parseFloat(west)
    };

    // 筛选在边界内的建筑
    const filteredBuildings = buildings.filter(building => {
        const lat = building.location.lat;
        const lng = building.location.lng;

        return lat <= bounds.north &&
            lat >= bounds.south &&
            lng <= bounds.east &&
            lng >= bounds.west;
    });

    res.json({
        code: 0,
        data: filteredBuildings
    });
};

// 搜索建筑（地图搜索）
exports.searchBuildings = (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({
            code: 400,
            message: '请输入搜索关键词'
        });
    }

    const results = buildings.filter(building =>
        building.name.includes(q) ||
        building.description.includes(q) ||
        building.category.includes(q) ||
        building.dynasty.includes(q)
    );

    res.json({
        code: 0,
        data: {
            keyword: q,
            total: results.length,
            list: results
        }
    });
};