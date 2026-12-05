export const appUrl = 'https://app.balnana.com';
export const playUrl = 'https://play.google.com/store/apps/details?id=com.balnana.app';
export const sourceUrl = 'https://github.com/willie6666/balnana';
export const donateUrl = 'https://ko-fi.com/c/4fac5eeb95';

/** The promo video, served from public/video, and the same cut on YouTube. */
export const promoVideos = {
	en: { src: '/video/balnana-en.mp4', poster: '/video/balnana-en.jpg', youtube: 'https://youtu.be/Qn3hQ1eWXco' },
	'zh-Hant': { src: '/video/balnana-zh-Hant.mp4', poster: '/video/balnana-zh-Hant.jpg', youtube: 'https://youtu.be/gkhmNuHG7_M' },
} as const;
