const Building = require('./Building');
const Material = require('./Material');
const LibraryDoc = require('./LibraryDoc');
const User = require('./User');

// 定义关联关系
Building.hasMany(Material, { foreignKey: 'building_id', as: 'materials' });
Material.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });

module.exports = {
    Building,
    Material,
    LibraryDoc,
    User
};