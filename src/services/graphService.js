const { sequelize } = require('../config/database');
const { QueryTypes } = require('sequelize');

class GraphService {
  // 获取所有建筑
  async getAllBuildings() {
    return await sequelize.query(
      `SELECT id, name, dynasty, city, category, description, latitude, longitude 
       FROM buildings_graph 
       ORDER BY dynasty`,
      { type: QueryTypes.SELECT }
    );
  }

  // 获取建筑之间的关系
  async getAllRelations() {
    return await sequelize.query(
      `SELECT source_id, target_id, relation_name 
       FROM building_relationships`,
      { type: QueryTypes.SELECT }
    );
  }

  // 获取统计
  async getStatistics() {
    const total = await sequelize.query(
      `SELECT COUNT(*) as total FROM buildings_graph`,
      { type: QueryTypes.SELECT }
    );
    
    const dynastyStats = await sequelize.query(
      `SELECT dynasty, COUNT(*) as count FROM buildings_graph 
       WHERE dynasty IS NOT NULL AND dynasty != ''
       GROUP BY dynasty ORDER BY count DESC`,
      { type: QueryTypes.SELECT }
    );
    
    return {
      totalBuildings: total[0].total,
      dynasties: dynastyStats
    };
  }

  // 搜索
  async search(keyword) {
    return await sequelize.query(
      `SELECT id, name, dynasty, city, category, description 
       FROM buildings_graph 
       WHERE name LIKE :keyword OR dynasty LIKE :keyword OR city LIKE :keyword
       LIMIT 30`,
      { replacements: { keyword: `%${keyword}%` }, type: QueryTypes.SELECT }
    );
  }
}

module.exports = new GraphService();