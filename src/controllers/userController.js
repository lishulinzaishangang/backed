

const User = require('../models/User');
const authService = require('../services/authService');

// 获取当前用户信息
exports.getCurrentUser = async (req, res) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ code: 401, message: '未提供 token' });
        }

        const decoded = authService.verifyToken(token);
        if (!decoded) {
            return res.status(401).json({ code: 401, message: 'token 无效或已过期' });
        }

        const user = await User.findOne({
            where: { id: decoded.id, status: 1 },
            attributes: ['id', 'username', 'email', 'role', 'avatar']
        });

        if (!user) {
            return res.status(404).json({ code: 404, message: '用户不存在' });
        }

        res.json({ code: 0, data: user });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
};

// 获取所有用户（管理员功能）
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username', 'email', 'role', 'status', 'created_at']
        });
        res.json({ code: 0, data: users });
    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
};