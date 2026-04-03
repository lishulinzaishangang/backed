const jwt = require('jsonwebtoken');

// 使用与 authService 相同的密钥
const JWT_SECRET = 'heritage-map-secret-key-2024';

const auth = (req, res, next) => {
  // 获取 token
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ success: false, message: '未登录，请先登录' });
  }
  
  try {
    // 验证 token
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id; // authService 中使用的是 id
    next();
  } catch (error) {
    console.error('Token 验证失败:', error.message);
    return res.status(401).json({ success: false, message: 'token 无效或已过期' });
  }
};

module.exports = auth;