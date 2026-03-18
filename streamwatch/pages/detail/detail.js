// detail.js
Page({
  data: {
    id: null,
    type: null,
    detail: {},
    isFavorite: false
  },

  onLoad(options) {
    const { id, type } = options;
    this.setData({ id, type });
    this.loadDetail(id);
  },

  loadDetail(id) {
    // 模拟详情数据
    const mockDetail = {
      id: id,
      title: '怪奇物语 第五季',
      original_title: 'Stranger Things Season 5',
      release_date: '2025',
      runtime: 60,
      genres: '剧情 / 恐怖 / 科幻',
      vote_average: '8.7',
      imdb_rating: '8.9',
      douban_rating: '8.9',
      overview: '在 Hawkins 发生的致命事件后，朋友们分散在世界各地。 当一个新的威胁出现时，他们必须再次团聚......',
      backdrop_path: 'https://picsum.photos/750/500?random=100',
      poster_path: 'https://picsum.photos/300/450?random=101',
      platform: 'netflix',
      platformText: 'Netflix',
      cast: [
        { name: 'Millie Bobby Brown', character: 'Eleven', profile_path: 'https://picsum.photos/140/180?random=200' },
        { name: 'Finn Wolfhard', character: 'Mike', profile_path: 'https://picsum.photos/140/180?random=201' },
        { name: 'Winona Ryder', character: 'Joyce', profile_path: 'https://picsum.photos/140/180?random=202' },
        { name: 'David Harbour', character: 'Hopper', profile_path: 'https://picsum.photos/140/180?random=203' },
        { name: 'Noah Schnapp', character: 'Will', profile_path: 'https://picsum.photos/140/180?random=204' },
      ]
    };

    this.setData({ detail: mockDetail });
  },

  markFavorite() {
    this.setData({ isFavorite: !this.data.isFavorite });
    wx.showToast({
      title: this.data.isFavorite ? '已标记想看' : '已取消',
      icon: 'none'
    });
  }
});
