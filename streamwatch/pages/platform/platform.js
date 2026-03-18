// platform.js
Page({
  goToPlatform(e) {
    const platform = e.currentTarget.dataset.platform;
    // 这里应该跳转到筛选页面，暂时返回首页筛选
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
});
