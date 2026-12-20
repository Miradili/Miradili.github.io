# 米尔阿迪力 · 柯译

个人主页，也是「柯译 · 汉柯双向翻译」微信小程序的官网式说明页。

- 线上地址：https://miradili.github.io/
- 站点内容：柯译产品介绍 · 柯语学习资料 · 用户协议 / 隐私政策 / 会员服务协议

## 目录结构

```
index.html            首页（产品介绍 + 导航）
learn.html            柯语学习（场景会话 / 常用句 / 词汇 / 谚语，可搜索、可复制）
vip.html              柯译会员服务协议
privacy.html          柯译隐私政策
terms.html            用户协议与免责声明
assets/style.css      全站样式（颜色 / 字号 / 圆角 / 间距都在顶部变量里）
assets/learn-data.js  柯语学习示例题库（44 常用句 + 4 话题×8 句；完整版在小程序）
assets/learn.js       柯语学习页的渲染与搜索
assets/logo.jpg       柯译分享卡（品牌图）
assets/shot-*.jpg     小程序界面截图（已裁掉调试浮层）
robots.txt / sitemap.xml   给搜索引擎用
.nojekyll            告诉 GitHub Pages 不要用 Jekyll 处理
```

## 本地预览

直接用浏览器打开 `index.html` 即可。也可以起一个本地服务：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 怎么改内容

- 改首页文字：`index.html`
- 改协议：`vip.html` / `privacy.html` / `terms.html`
- 换截图：把新图片放进 `assets/`，在 `index.html` 里改对应的 `src`
- 改样式（颜色、字体、圆角）：`assets/style.css` 顶部的变量
- 柯语题库：`assets/learn-data.js`（由小程序 `data/learn.js` 导出，格式：`topics` / `starters` / `vocab` / `idioms`）

## 发布

仓库 Settings → Pages → Source 选 **Deploy from a branch**，分支 `main`，目录 `/ (root)`。
提交到 `main` 后约 1 分钟自动生效。
