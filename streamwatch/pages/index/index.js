// index.js
const app = getApp();

Page({
  data: {
    currentPlatform: 'all',
    currentCategory: 'popular',
    posterList: [],
    page: 1,
    hasMore: true,
    isLoading: false
  },

  onLoad() {
    this.loadData();
  },

  onShow() {
    // 每次显示时刷新
    this.setData({ posterList: [], page: 1, hasMore: true });
    this.loadData();
  },

  // 切换平台
  switchPlatform(e) {
    const platform = e.currentTarget.dataset.platform;
    this.setData({ 
      currentPlatform: platform,
      posterList: [],
      page: 1,
      hasMore: true
    });
    this.loadData();
  },

  // 切换分类
  switchCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ 
      currentCategory: category,
      posterList: [],
      page: 1,
      hasMore: true
    });
    this.loadData();
  },

  // 加载数据
  loadData() {
    if (this.data.isLoading || !this.data.hasMore) return;
    
    this.setData({ isLoading: true });

    // 模拟数据（实际项目中替换为 TMDB API 调用）
    const mockData = this.generateMockData();
    
    setTimeout(() => {
      this.setData({
        posterList: [...this.data.posterList, ...mockData],
        page: this.data.page + 1,
        isLoading: false,
        hasMore: this.data.page < 5 // 模拟最多5页
      });
    }, 500);
  },

  // 生成模拟数据
  generateMockData() {
    const platforms = ['netflix', 'disney', 'hbo', 'apple', 'amazon'];
    const platformTexts = {
      netflix: 'Netflix',
      disney: 'Disney+',
      hbo: 'HBO',
      apple: 'Apple TV+',
      amazon: 'Prime'
    };
    
    const movies = [
      { title: '怪奇物语 第五季', id: 1 },
      { title: '头脑特工队 2', id: 2 },
      { title: '辐射', id: 3 },
      { title: '帝国玫瑰', id: 4 },
      { title: '杀死 Butt 杰', id: 5 },
      { title: '泳者之心', id: 6 },
      { title: '猩球崛起 4', id: 7 },
      { title: '布里奇顿 第四季', id: 8 },
      { title: '夜魔侠：重生', id: 9 },
      { title: '疯狂的麦克斯', id: 10 },
      { title: '企鹅人', id: 11 },
      { title: '雪国列车 第五季', id: 12 },
    ];

    const startIdx = (this.data.page - 1) * 6;
    const result = [];

    for (let i = 0; i < 6; i++) {
      const idx = (startIdx + i) % movies.length;
      const platform = platforms[(startIdx + i) % platforms.length];
      const vote = (7 + Math.random() * 2).toFixed(1);
      
      result.push({
        id: movies[idx].id + startIdx,
        title: movies[idx].title,
        media_type: 'movie',
        poster_path: `https://picsum.photos/300/450?random=${startIdx + i}`,
        vote_average: vote,
        platform: platform,
        platformText: platformTexts[platform]
      });
    }

    // 平台过滤
    if (this.data.currentPlatform !== 'all') {
      return result.filter(item => item.platform === this.data.currentPlatform);
    }

    return result;
  },

  // 上拉加载
  onReachBottom() {
    this.loadData();
  },

  // 跳转详情
  goToDetail(e) {
    const { id, type } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}&type=${type}`
    });
  }
});
