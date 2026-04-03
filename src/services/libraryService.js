const { LibraryDoc } = require('../models');
const { Op } = require('sequelize');

class LibraryService {
    // 获取营造文库列表
    async getAllDocs(page, pageSize, category, keyword) {
        const where = { status: 1 };

        if (category) {
            where.category = category;
        }
        if (keyword) {
            where[Op.or] = [
                { title: { [Op.like]: `%${keyword}%` } },
                { content: { [Op.like]: `%${keyword}%` } }
            ];
        }

        const offset = (page - 1) * pageSize;
        const { count, rows } = await LibraryDoc.findAndCountAll({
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

    // 获取文档详情（增加浏览次数）
    async getDocDetail(id) {
        const doc = await LibraryDoc.findOne({ where: { id, status: 1 } });

        if (!doc) {
            throw new Error('文档不存在');
        }

        // 增加浏览次数
        doc.view_count += 1;
        await doc.save();

        return doc;
    }

    // 获取热门文档
    async getHotDocs() {
        return await LibraryDoc.findAll({
            where: { status: 1 },
            order: [['view_count', 'DESC']],
            limit: 10
        });
    }

    // 获取所有分类
    async getCategories() {
        const categories = await LibraryDoc.findAll({
            where: { status: 1 },
            attributes: ['category'],
            group: ['category']
        });
        return categories.map(c => c.category).filter(Boolean);
    }
}

module.exports = new LibraryService();