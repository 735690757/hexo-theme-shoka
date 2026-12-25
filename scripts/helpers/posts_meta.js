'use strict';

hexo.extend.helper.register('_posts_meta_json', function() {
  const ctx = this;
  const posts = ctx.site.posts.sort('date', -1).toArray();
  const { statics } = hexo.theme.config;
  const { post_asset_folder } = hexo.config;

  function resolveImageUrl(img, postPath) {
    if (!img) return null;
    if (img.startsWith('//') || img.startsWith('http')) return img;
    return ctx.url_for(statics + (post_asset_folder ? postPath : '') + img);
  }

  function getCover(post) {
    if (post.cover) return resolveImageUrl(post.cover, post.path);
    if (post.photos && post.photos.length > 0) return resolveImageUrl(post.photos[0], post.path);
    return null;
  }

  const data = posts.map(post => ({
    title: post.title || '',
    path: ctx.url_for(post.path),
    date: post.date.valueOf(),
    updated: post.updated ? post.updated.valueOf() : post.date.valueOf(),
    excerpt: (post.excerpt || post.description || '').replace(/<[^>]*>/g, '').substring(0, 200),
    categories: post.categories ? post.categories.toArray().map(c => c.name) : [],
    cover: getCover(post)
  }));

  return JSON.stringify(data);
});
