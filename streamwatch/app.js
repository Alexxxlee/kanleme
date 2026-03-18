// app.js
App({
  onLaunch() {
    // 小程序启动
    console.log('看了么 启动');
  },
  globalData: {
    userInfo: null,
    // TMDB API Key (免费版有使用限制)
    tmdbApiKey: 'YOUR_TMDB_API_KEY',
    baseUrl: 'https://api.themoviedb.org/3',
    imageBaseUrl: 'https://image.tmdb.org/t/p'
  }
});
