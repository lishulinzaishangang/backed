


const authService = require('../services/authService');

// 登录
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const data = await authService.login(username, password);
        res.json({ code: 0, message: '登录成功', data });
    } catch (error) {
        res.status(401).json({ code: 401, message: error.message });
    }
};

// 注册
exports.register = async (req, res) => {
    try {
        const { username, password, email } = req.body;
        const data = await authService.register(username, password, email);
        res.json({ code: 0, message: '注册成功', data });
    } catch (error) {
        res.status(400).json({ code: 400, message: error.message });
    }
};

// 退出登录
exports.logout = (req, res) => {
    res.json({
        code: 0,
        message: '退出成功'
    });
};