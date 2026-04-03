const { users } = require('../data/database');

// 获取用户列表
exports.getUserList = (req, res) => {
    const userList = users.map(user => ({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
    }));

    res.json({
        code: 0,
        data: userList
    });
};

// 删除用户
exports.deleteUser = (req, res) => {
    const { userId } = req.params;

    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            code: 404,
            message: '用户不存在'
        });
    }

    // 不能删除自己
    if (userId === req.userId) {
        return res.status(400).json({
            code: 400,
            message: '不能删除当前登录用户'
        });
    }

    users.splice(userIndex, 1);

    res.json({
        code: 0,
        message: '删除成功'
    });
};

// 更新用户
exports.updateUser = (req, res) => {
    const { userId } = req.params;
    const { username, email, role } = req.body;

    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            code: 404,
            message: '用户不存在'
        });
    }

    if (username) user.username = username;
    if (email) user.email = email;
    if (role && role !== user.role) {
        user.role = role;
    }

    res.json({
        code: 0,
        message: '更新成功',
        data: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    });
};