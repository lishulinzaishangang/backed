const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Building = require('../models/Building');
const LibraryDoc = require('../models/LibraryDoc');
const auth = require('../middleware/auth');

// 获取当前用户信息
router.get('/current', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select('-password')
      .populate('favorites.buildings', 'name dynasty location')
      .populate('favorites.library', 'title category');
    
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: '服务器错误' });
  }
});

// 更新用户资料
router.put('/profile', auth, async (req, res) => {
  try {
    const { nickname, avatar, bio } = req.body;
    const user = await User.findById(req.userId);
    
    if (nickname !== undefined) user.profile.nickname = nickname;
    if (avatar !== undefined) user.profile.avatar = avatar;
    if (bio !== undefined) user.profile.bio = bio;
    
    await user.save();
    res.json({ success: true, message: '资料更新成功', data: user.profile });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新失败' });
  }
});

// 修改密码
router.put('/password', auth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.userId);
    
    const bcrypt = require('bcryptjs');
    const isValid = await bcrypt.compare(oldPassword, user.password);
    if (!isValid) {
      return res.status(400).json({ success: false, message: '原密码错误' });
    }
    
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    
    res.json({ success: true, message: '密码修改成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '修改失败' });
  }
});

// 获取收藏列表
router.get('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('favorites.buildings', 'name dynasty location image')
      .populate('favorites.library', 'title category author coverImage');
    
    res.json({ 
      success: true, 
      data: {
        buildings: user.favorites.buildings,
        library: user.favorites.library
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取失败' });
  }
});

// 添加收藏
router.post('/favorites/:type/:id', auth, async (req, res) => {
  try {
    const { type, id } = req.params;
    const user = await User.findById(req.userId);
    
    if (type === 'building') {
      if (user.favorites.buildings.includes(id)) {
        return res.status(400).json({ success: false, message: '已经收藏过了' });
      }
      const building = await Building.findById(id);
      if (!building) {
        return res.status(404).json({ success: false, message: '建筑不存在' });
      }
      user.favorites.buildings.push(id);
    } else if (type === 'library') {
      if (user.favorites.library.includes(id)) {
        return res.status(400).json({ success: false, message: '已经收藏过了' });
      }
      const doc = await LibraryDoc.findById(id);
      if (!doc) {
        return res.status(404).json({ success: false, message: '文档不存在' });
      }
      user.favorites.library.push(id);
    } else {
      return res.status(400).json({ success: false, message: '类型错误' });
    }
    
    await user.save();
    res.json({ success: true, message: '收藏成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '收藏失败' });
  }
});

// 取消收藏
router.delete('/favorites/:type/:id', auth, async (req, res) => {
  try {
    const { type, id } = req.params;
    const user = await User.findById(req.userId);
    
    if (type === 'building') {
      user.favorites.buildings = user.favorites.buildings.filter(
        item => item.toString() !== id
      );
    } else if (type === 'library') {
      user.favorites.library = user.favorites.library.filter(
        item => item.toString() !== id
      );
    } else {
      return res.status(400).json({ success: false, message: '类型错误' });
    }
    
    await user.save();
    res.json({ success: true, message: '取消收藏成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '取消失败' });
  }
});

// 记录浏览历史
router.post('/history/:type/:id', auth, async (req, res) => {
  try {
    const { type, id } = req.params;
    const user = await User.findById(req.userId);
    
    user.browseHistory = user.browseHistory.filter(
      item => !(item.type === type && item.itemId.toString() === id)
    );
    
    user.browseHistory.unshift({
      type: type,
      itemId: id,
      viewedAt: new Date()
    });
    
    if (user.browseHistory.length > 50) {
      user.browseHistory = user.browseHistory.slice(0, 50);
    }
    
    await user.save();
    res.json({ success: true, message: '记录成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '记录失败' });
  }
});

// 获取浏览历史
router.get('/history', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    const historyData = [];
    for (let item of user.browseHistory) {
      if (item.type === 'building') {
        const building = await Building.findById(item.itemId).select('name dynasty location');
        if (building) {
          historyData.push({
            type: 'building',
            item: building,
            viewedAt: item.viewedAt
          });
        }
      } else if (item.type === 'library') {
        const doc = await LibraryDoc.findById(item.itemId).select('title category author');
        if (doc) {
          historyData.push({
            type: 'library',
            item: doc,
            viewedAt: item.viewedAt
          });
        }
      }
    }
    
    res.json({ success: true, data: historyData });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取失败' });
  }
});

// 获取所有用户（管理员功能）
router.get('/all', auth, async (req, res) => {
  try {
    console.log('获取所有用户，当前用户 ID:', req.userId);
    const users = await User.findAll({
      attributes: ['id', 'username', 'email', 'role', 'status', 'created_at']
    });
    console.log('用户列表数据:', users);
    res.json({ code: 0, data: users });
  } catch (error) {
    console.error('获取用户列表失败:', error);
    res.status(500).json({ code: 500, message: error.message || '获取用户列表失败' });
  }
});

// 删除用户（管理员功能）
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    console.log('删除用户 ID:', id, '当前用户 ID:', req.userId);
    
    // 检查是否是管理员
    const currentUser = await User.findByPk(req.userId);
    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({ code: 403, message: '需要管理员权限' });
    }
    
    const deleted = await User.destroy({ where: { id } });
    if (deleted) {
      res.json({ code: 0, message: '删除成功' });
    } else {
      res.status(404).json({ code: 404, message: '用户不存在' });
    }
  } catch (error) {
    console.error('删除用户失败:', error);
    res.status(500).json({ code: 500, message: error.message || '删除失败' });
  }
});

module.exports = router;