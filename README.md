# SealParadise

[Seal 的个人博客](https://sealparadise.github.io/)，收录课程笔记、实验报告和项目实践。站点使用 Node.js 从 Markdown 文件生成静态网页，由 GitHub Pages 托管。

- 按日期浏览[文章归档](https://sealparadise.github.io/archives/)，或到[奚书馆](https://sealparadise.github.io/library/)按课程选读、查看书签。按 `/` 搜索，也可以[订阅更新](https://sealparadise.github.io/atom.xml)。
- 归档页的[海风慢车](https://sealparadise.github.io/train/)给你留了靠窗的位子。擦亮车窗，沿途读六篇旧文。集齐六颗星，还有一班夜车。在雾上画一笔，把链接发给朋友，对方就能看见你落笔的顺序。保存的车票上有通往原文的二维码。
- 打开[海风岬散步图](https://sealparadise.github.io/walk/)，去[虎溪小钓](https://sealparadise.github.io/fishing/)，在[观星台](https://sealparadise.github.io/observatory/)等日出，再到[海豹邮局](https://sealparadise.github.io/postcards/)寄张明信片。
- 点点[友链](https://sealparadise.github.io/friends/)里碰鼻尖的海豹，就能找到[海风照相亭](https://sealparadise.github.io/booth/)。也可以在散步图上选好三站，沿途拍一组三连照。挑一格存成一对头像，或用浏览器打印，沿虚线剪下相纸和头像。
- 点散步图南边的小船，登上[海风号](https://sealparadise.github.io/voyage/)。转动航道，帮小白把信送到灯塔。八封回信各夹着一篇旧文。下次登船，会从第一个没盖章的港口继续。拉一拉[纸剧场](https://sealparadise.github.io/voyage/theatre/)的纸条，还能让小船靠岸。用一张 A4 纸就能把它带回家。

书签、收藏、慢车星星和收到的邮戳保存在当前浏览器。照相亭只拍插画，无需打开摄像头。分享链接中的明信片内容、雾窗画和日出昵称对持有链接的人可见，请勿填写隐私信息。

## 本地预览

需要 Node.js 22.12 或更高版本。在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开 [本地博客](http://127.0.0.1:4173/)。修改文章或模板后，脚本会自动构建，刷新页面即可查看。只预览已生成的网页可运行 `npm run preview`。

## 写文章

1. 运行 `npm run new -- spring-walk "春日散步"`，在 `content/drafts/` 创建草稿。草稿不参与构建，也不会提交到 Git。
2. 填写标题、分类、标签和摘要，正文从二级标题开始。文件名中的日期须与文章日期一致。
3. 将写好的 Markdown 文件移入 [content/posts/](content/posts/)。插图和 PDF 放在对应的文章目录，例如 `2026-03-21-spring-walk.md` 的附件放在 `2026/03/21/spring-walk/`。在文章头部用 `pdf` 指定 PDF 文件名。

### 封面与照片

把横向封面放在 [assets/art/posts/](assets/art/posts/)，在文章头部填写 `cover: posts/文件名`，省略 `.webp`。默认居中裁切。可用 `coverFocus: [93, 46]` 指定横向和纵向的百分比位置，数值越大越靠右、越靠下。两侧主体都需要保留时，加上 `coverWide: true`，让手机列表和同课连读的小图采用 4∶3。选图时可参考[插画清单](content/illustrations.md)。

更换封面后，在安装了 `cwebp` 的电脑上运行 `npm run thumbnails`，再构建网站。列表和网格按显示宽度选图，有 768 像素版本时最多取到这一档。借书卡预览优先用 480 像素版本，保存纸书签时读取原图。缩图按内容命名，连同原图和生成页一起发布。

旧版 HTML 正文中的大幅 JPEG 照片可用 `<img src="photo.jpg" data-photo alt="照片说明">` 标记，在构建前运行 `npm run figures`。两篇文章引用同一照片时可共用一份 1280 像素预览，放大或打开原图时读取原文件。PNG 图表只做原尺寸无损转换。缺少可用缩图时，网站仍能用原文件构建。

站点资料和友链在 [content/site.yml](content/site.yml)，书单和互动文案在 [content/](content/)，页面模板在 [scripts/](scripts/)，样式、前端脚本和插画在 [assets/](assets/)。直接修改生成的 HTML 会在下次构建时被覆盖。

海风号的海图、回信和旧文链接都在 [content/voyages.yml](content/voyages.yml)。修改时请保留港口的 `id`，以便已有邮戳和分享链接继续生效。`npm test` 会检查每张海图能否收齐信件并抵达灯塔。

慢车的站名、故事和旧文链接在 [content/train.yml](content/train.yml)。六站按文章发表月份排列，最后是夜班车。修改时请保留车站的 `id`，以便以前的星星和雾窗画还能找到原来的风景。

## 构建与发布

```sh
npm run build
npm test
git status --short
```

安装 Chrome 后，还可以用 `npm run test:browser` 检查页面交互，用 `npm run speed` 测量首页加载速度。执行 `npm run speed -- --grid --slow / /page/5/` 可以复测弱网下的首页和第 5 页网格。

确认改动后，将源文件、生成的网页、资源和附件一起提交并推送到 `main`。GitHub Pages 从仓库根目录发布，请保留 [`.nojekyll`](.nojekyll)。

## 许可

除另有说明外，文章采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 许可。Nunito 字体采用 [SIL Open Font License](assets/fonts/OFL.txt)。
