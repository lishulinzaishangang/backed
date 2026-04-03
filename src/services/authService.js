const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = 'heritage-map-secret-key-2024';
const JWT_EXPIRES_IN = '24h';

class AuthService {
    // 用户登录
    async login(username, password) {
        const user = await User.findOne({ where: { username, status: 1 } });

        if (!user) {
            throw new Error('用户不存在');
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            throw new Error('密码错误');
        }

        // 生成 JWT
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        return {
            token,
            userInfo: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        };
    }

    // 用户注册
    async register(username, password, email) {
        // 检查用户名是否已存在
        const existingUser = await User.findOne({ where: { username } });
        if (existingUser) {
            throw new Error('用户名已存在');
        }

        // 加密密码
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password: hashedPassword,
            email,
            role: 'user',
            status: 1
        });

        return {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        };
    }

    // 验证 token
    verifyToken(token) {
        try {
            return jwt.verify(token, JWT_SECRET);
        } catch (error) {
            return null;
        }
    }
}

module.exports = new AuthService();