const express = require('express');
const router = express.Router();
const authService = require('../services/authService');

// 登录
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const data = await authService.login(username, password);
        res.json({ code: 0, message: '登录成功', data });
    } catch (error) {
        res.status(401).json({ code: 401, message: error.message });
    }
});

// 注册
router.post('/register', async (req, res) => {
    try {
        const { username, password, email } = req.body;
        const data = await authService.register(username, password, email);
        res.json({ code: 0, message: '注册成功', data });
    } catch (error) {
        res.status(400).json({ code: 400, message: error.message });
    }
});

// 验证 token
router.post('/verify', (req, res) => {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ code: 401, message: '未提供token' });
    }

    const decoded = authService.verifyToken(token);
    if (decoded) {
        res.json({ code: 0, data: decoded });
    } else {
        res.status(401).json({ code: 401, message: 'token无效或已过期' });
    }
});

module.exports = router;