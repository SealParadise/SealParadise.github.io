# SealParadise

Seal 的个人博客，使用 Markdown 和本地脚本生成静态网页。站点直接从仓库根目录提供服务。阅读、搜索、切换主题和打开附件都使用站内资源。

## 在本地预览

需要 Node.js 22.12 或更高版本。第一次使用或更新依赖后，在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

浏览器打开 [本地博客](http://127.0.0.1:4173/)。修改 `content/` 或 `scripts/` 并保存后，脚本会重新构建，刷新浏览器即可查看。按 `Ctrl+C` 停止服务。需要更换端口时可运行 `PORT=4174 npm run dev`。

如果只想查看已经生成的网页，可运行 `npm run preview`。站内链接以 `/` 开头，预览时请通过本地服务访问。

## 在海风岬散步

从页脚的[散步图](http://127.0.0.1:4173/walk/)开始。点地图上的地名可以直接过去。转罗盘能换条路，也能按顺序自选三站。点路线票上的站名出发，页面上方会出现三站路牌，随时可以收起。

| 走哪一条 | 途中可以试试 |
| --- | --- |
| [早班邮差](http://127.0.0.1:4173/walk/#via=dawn.daisy.post) | 等日出，摸摸海豹，再去邮局寄一张卡 |
| [借半天闲](http://127.0.0.1:4173/walk/#via=pond.books.tide) | 钓一封信，在书馆捡枫叶，拆个漂流瓶 |
| [寄一颗星星](http://127.0.0.1:4173/walk/#via=light.sky.post) | 点灯塔，连出一个星座，把星光票贴在明信片上 |

「复制路线」把三个地点的编号写进 `#via=`。沿途页面的 `?walk=` 只带三个地点和当前站序，不记录访问历史。保存散步图时，纸票上的二维码指向 `content/site.yml` 中的公开站址。新路线要等网站发布后，才能在其他设备扫码打开。

地点、路牌和链接在 [itinerary.js](assets/itinerary.js)，推荐路线在 [walk.mjs](scripts/walk.mjs)，地图由 [island.mjs](scripts/island.mjs) 和 [island.css](assets/island.css) 绘制。请保留已有地点的 `id`，以便旧票继续使用。

## 观星台和日出

在[观星台](http://127.0.0.1:4173/observatory/)点亮星星，或沿星星拖动。也可以用键盘，或选「帮我连线」。每个星座有一段短笺和一枚能寄出的邮票。随时能保存一张 1440 × 2160 像素的星图。只在当前浏览器的 `seal.sky.<id>` 下保存已经点亮的星座，存储不可用时可在本页继续玩。

碰一碰月亮，就能[和小海豹等日出](http://127.0.0.1:4173/observatory/#dawn=Seal)。拖动滑杆可以停在喜欢的晨光里，保存 2048 × 1540 像素的图片。系统开启「减少动态效果」时可以直接切换深夜和清晨。「听海」只在点下后合成三阵海浪，约 22 秒，关窗或切到后台会停。分享用的昵称写在 `#dawn=` 后，拿到链接的人都能看到，请勿填写隐私信息。

在 [observatory.yml](content/observatory.yml) 编辑线索和短笺，在 [constellations.mjs](scripts/constellations.mjs) 修改星点与连线。构建时会重新生成 [星光票](assets/art/stars/)。[日出绘制](assets/dawn-scene.js)、[星图印刷](assets/star-print.js)和[海浪声](assets/surf.js)各自在使用时加载。

## 奚书馆与阅读

- [海豹书单](http://127.0.0.1:4173/library/)的六本书由 [library.yml](content/library.yml) 编排。窗边有一片藏着来信的枫叶。「抽张借书卡」会从文章里不重复地抽取，抽完一轮再洗牌。保存的纸书签带有原文二维码。
- [全部馆藏](http://127.0.0.1:4173/library/#catalog)支持按课程、标题、关键词和阅读形式筛选。想短读时可以只看 10 页以内的 PDF。文章里的「同课连读」按课程排序，期末复习放在末尾。可在文章头部用 `series` 指定分组，用 `lesson` 填写这一篇的短标题。已有课程的短标题也可以在 [lessons.yml](content/lessons.yml) 集中维护。
- 长文的「全文目录」可以筛选小节，点右侧的链环复制该节的公开链接。书灯能调字号、字体和纸色，选好的样式只保存在本机的 `seal.reading`。放大插图后可以滑动、按左右方向键翻图，或回到这张图所在的正文。
- 在文章里点「夹书签」，选一片花叶，记下小节或手动填写 PDF 页码。下次从[我的书架](http://127.0.0.1:4173/library/#shelf)继续。书签及寄语保存在当前站点的 `localStorage`，键名为 `seal.library.<文章路径>`。只保存自己夹过的书签。PDF 跳页使用 `#page=`，实际效果取决于设备上的 PDF 阅读器。
- 换浏览器或清理站点数据前，可用「书签搬家」下载 JSON，再到另一台设备选择备份文件。确认后只补上本机缺少的书签。同一篇文章以本机记录为准，馆藏之外的链接会跳过。文件含明文寄语，请妥善保管。导入导出全程在浏览器内完成。

## 节日漂流瓶

节日和节气当天，首页海面会漂来装着纪念邮票的玻璃瓶。白天和夜里都能捡，遇上同一天的节日就一起来。比如 2027 年 8 月 8 日会有七夕、猫咪日和立秋三只瓶子。平日也能从海豹邮局的「节日票」打开邮册。票下标着下一次靠岸的日期，随时点邮票都能玩。分享地址栏里的链接就能邀请朋友打开同一册或同一个彩蛋。

| 邮册 | 收录的节日 | 拆一只瓶子 |
| --- | --- | --- |
| [四季初遇](https://sealparadise.github.io/?festival) | 元旦、春节、元宵节、植树节、儿童节、端午节、七夕、中秋节、国庆节、圣诞季 | [推圆中秋的月亮](https://sealparadise.github.io/?festival=moon) |
| [岁时风物](https://sealparadise.github.io/?festival=seasons) | 腊八节、小年、立春、龙抬头、上巳节、清明节、夏至、中元节、重阳节、冬至 | [擦开小年的窗花](https://sealparadise.github.io/?festival=xiaonian) |
| [写给你](https://sealparadise.github.io/?festival=letters) | 情人节、妇女节、愚人节、劳动节、青年节、母亲节、父亲节、友谊日、教师节、感恩节 | [找出假扮雪球的海豹](https://sealparadise.github.io/?festival=april) |
| [海风奇遇](https://sealparadise.github.io/?festival=wonders) | 海豹日、地球日、读书日、博物馆日、海洋日、猫咪日、邮政日、程序员节、万圣夜、平安夜 | [给浮冰上的海豹点名](https://sealparadise.github.io/?festival=seal) |
| [二十四节气](https://sealparadise.github.io/?festival=terms) | 从立春到大寒，每一季一行，左右箭头按节气顺序翻页 | [称一称春分的昼夜](https://sealparadise.github.io/?festival=chunfen) |

每完成一项就能收藏一枚邮票。点「贴邮票寄信」会带上邮票、风景和两行可改写的祝福。进度保存在当前浏览器的 `localStorage`，键名为 `seal.festival.<id>`。禁用存储时，本页仍能玩、集邮和进入邮局。收信人无需集邮就能拆信。

### 节气册与收藏奖励

在[节气册](https://sealparadise.github.io/?festival=terms)点「翻看邮票背面」，每收一枚就能多读到一个字。「岁时风物」中的立春、清明、夏至、冬至与节气册共用原来的邮票和记录。五本节日邮册共有 60 枚不同的邮票。

| 季节 | 一 | 二 | 三 | 四 | 五 | 六 |
| --- | --- | --- | --- | --- | --- | --- |
| 春 | [立春](https://sealparadise.github.io/?festival=lichun) | [雨水](https://sealparadise.github.io/?festival=yushui) | [惊蛰](https://sealparadise.github.io/?festival=jingzhe) | [春分](https://sealparadise.github.io/?festival=chunfen) | [清明](https://sealparadise.github.io/?festival=qingming) | [谷雨](https://sealparadise.github.io/?festival=guyu) |
| 夏 | [立夏](https://sealparadise.github.io/?festival=lixia) | [小满](https://sealparadise.github.io/?festival=xiaoman) | [芒种](https://sealparadise.github.io/?festival=mangzhong) | [夏至](https://sealparadise.github.io/?festival=summer) | [小暑](https://sealparadise.github.io/?festival=xiaoshu) | [大暑](https://sealparadise.github.io/?festival=dashu) |
| 秋 | [立秋](https://sealparadise.github.io/?festival=liqiu) | [处暑](https://sealparadise.github.io/?festival=chushu) | [白露](https://sealparadise.github.io/?festival=bailu) | [秋分](https://sealparadise.github.io/?festival=qiufen) | [寒露](https://sealparadise.github.io/?festival=hanlu) | [霜降](https://sealparadise.github.io/?festival=shuangjiang) |
| 冬 | [立冬](https://sealparadise.github.io/?festival=lidong) | [小雪](https://sealparadise.github.io/?festival=xiaoxue) | [大雪](https://sealparadise.github.io/?festival=daxue) | [冬至](https://sealparadise.github.io/?festival=winter) | [小寒](https://sealparadise.github.io/?festival=xiaohan) | [大寒](https://sealparadise.github.io/?festival=dahan) |

- 集齐 24 枚节气票，即可在节气册选择年份，保存一张 2480 × 3508 像素的 PNG 年历。每年冬至过后默认选下一年。日期按公历从一月排到十二月，彩色圆点标出节气。
- 原来四册各集齐十枚可保存当册版张，集齐这四册可保存四十枚合辑。集齐全站 60 枚还可以保存完整合辑。

### 靠岸日历

第一册保留原有的节日时段和分享链接。

| 北京时间 | 漂流瓶 | 分享参数 |
| --- | --- | --- |
| 12 月 31 日至 1 月 2 日 | 元旦放烟花 | `?festival=newyear` |
| 除夕至正月初六 | 春节翻福字 | `?festival=spring` |
| 正月十五 | 元宵猜灯谜 | `?festival=lantern` |
| 3 月 12 日 | 植树节浇水 | `?festival=tree` |
| 6 月 1 日 | 儿童节戳泡泡 | `?festival=kids` |
| 五月初五 | 端午划龙舟 | `?festival=dragon` |
| 七月初七 | 七夕牵星星 | `?festival=qixi` |
| 八月十五 | 中秋推月亮 | `?festival=moon` |
| 10 月 1 日至 7 日 | 国庆拼山海 | `?festival=national` |
| 12 月 24 日至 30 日 | 圣诞季点彩灯 | `?festival=christmas` |

小年在腊月廿三、廿四都会出现。母亲节和父亲节分别取五月第二个、六月第三个星期日，感恩节取十一月第四个星期四。海豹日采用[中国科普网介绍的 3 月 1 日](https://www.zgkpw.org.cn/newspaper/content_306185.html)，程序员节定在 10 月 24 日。平安夜和圣诞季在 12 月 24 日一起靠岸。

[日历](assets/festival-calendar.js)按北京时间零点更新。农历和节气已按[香港天文台公历与农历对照表](https://www.hko.gov.hk/tc/gts/time/conversion.htm)核对，覆盖 2020 至 2100 年，闰月不重复触发。范围外仍显示公历节日。站点运行时无需请求外部日历。

### 修改漂流瓶

在 [content/festivals.yml](content/festivals.yml) 修改标题、提示、祝福和关联风景。请保留已有的 `id`、所属册和顺序。用 `?festival=<id>` 分享单个节日或整册。在本地可从[节日邮册](http://127.0.0.1:4173/?festival)开始预览。

打开漂流瓶时，[互动代码](assets/festival-stage.js)才会加载对应的插画。四册原有场景分别在[四季初遇](assets/festival-art.js)、[岁时风物](assets/festival-seasons.js)、[写给你](assets/festival-letters.js)和[海风奇遇](assets/festival-wonders.js)中，共用[基础图形](assets/festival-drawing.js)与[道具](assets/festival-props.js)。新增的[节气场景](assets/festival-terms.js)与[邮票](assets/festival-term-art.js)共用服饰和挂饰。[年历](assets/festival-year.js)只在保存时加载。修改插画后运行 `npm run build` 更新 [assets/art/festivals/](assets/art/festivals/) 下的邮票，再用 `npm test` 检查日历、插画和旧信件兼容性。

## 雏菊花环

去[白天的海风岬](https://sealparadise.github.io/?daisy)，找找那只橙色的小蝴蝶。点它或摸摸小海豹的头，每次都会开花。摸到第三次，留意左上角的另一只小海豹。再摸一次或按 Esc 可以摘下花环。用键盘也可以选中小海豹，按回车或空格。

花环编好后，同一标签页的浅色页面会在站标上保留一朵小雏菊。这个标记只写入 `sessionStorage` 的 `seal.daisy`，浏览器禁用存储时仍能在当前页面玩。分享白天的链接不会覆盖读者保存的主题偏好。开启「减少动态效果」后，花朵会直接出现。

在 [content/site.yml](content/site.yml) 的 `daisies` 里依次编辑三句回应。花和蝴蝶由[首页模板](scripts/meadow.mjs)绘制，[交互](assets/meadow.js)和[样式](assets/meadow.css)仅在首页加载。如果更换海岸插画，需分别校准宽屏和手机的 `.pat` 坐标，让原点对准鼻尖。

## 晚安灯塔

在首页点右上角的月亮切到深色模式，或直接去[夜晚的海风岬](https://sealparadise.github.io/?lighthouse)。点灯塔读一封晚安回信，再点海上的白帆船，看看天空。点海豹座可以去观星台亲手连星星。点「再闪一下」可以换封信，点「收起」或按 Esc 回到首页问候。分享夜景链接不会更改对方保存的主题偏好。

在 [content/site.yml](content/site.yml) 的 `goodnights` 里编辑短笺，每组依次写问候和正文。[交互](assets/lighthouse.js)和[样式](assets/lighthouse.css)仅在首页加载，灯光使用原有的两幅夜景图。若更换插画，请同步调整样式里灯塔和帆船的坐标。开启系统的「减少动态效果」后，可以直接看到回信和星座。

## 海豹邮局

邮局共有 4 枚风景票、9 枚虎溪鱼票、60 枚节日票和 8 枚星光票。可以直接从[书馆的窗边](http://127.0.0.1:4173/postcards/?scene=library)或[一枚海豹座邮票](http://127.0.0.1:4173/postcards/?sky=seal)开始。

点首页的「海豹邮局」或打开[本地邮局](http://127.0.0.1:4173/postcards/)。先拆开「小海豹的来信」，也可以直接选风景、写留言、贴邮票。点「换一句」能借用一段与风景相配的短笺，试过之后还可以换回原文。盖上邮戳后，可保存宽 1600 像素的 PNG，或复制链接交给收信人。对方打开链接后可以拆信、保存和写回信。

从文章末尾点「寄张明信片」，会自动捎上这篇文章。收信人可以直接点开原文，保存的图片上还会印出原文二维码。二维码由构建脚本用 `uqr` 根据 `content/site.yml` 的公开站址生成，只包含文章地址。点鱼笺下方的「把这尾鱼贴上明信片」，会带上鱼票、两行短笺和对应的文章。此前在同一浏览器、同一站点钓到的鱼，也能从「虎溪鱼票」里选。

**分享与隐私**　邮局不需要账号或后台。称呼、署名、留言、日期和所选内容编码在链接的 `#` 之后，网站不会保存信件或代发消息。链接没有加密，任何拿到链接的人都能阅读和修改内容，请勿填写隐私信息。未保存的草稿会在刷新后丢失。本地预览生成的链接只能在本机使用，发布后请在公开站点生成分享链接。

在 [content/postcards.yml](content/postcards.yml) 编辑风景、短笺、邮票及关联文章。大图和小图分别为 [assets/art/postcards/](assets/art/postcards/) 下的 `<id>.webp` 和 `<id>-small.webp`，预览还会使用构建前生成的多档缩略图。旧信件通过风景、鱼和星座的 `id` 以及邮票的 `stamp` 找图，修改时请保留这些标识。未启用 JavaScript 时，邮局会展示四张插画、短笺和原文链接。

## 虎溪小钓

点首页海豹的「去钓鱼吗？」或打开[本地钓场](http://127.0.0.1:4173/fishing/)。点一下水面选位置，看到浮漂下沉、出现感叹号时再点一下。也可以用空格键、抛竿按钮，或开启自动收竿。右上角切换博客主题就能夜钓。

每条鱼都会带来一篇旧文。第一次遇见它的日期会印在鱼笺上，记录只保存在当前浏览器的 `seal.fishing.` 前缀下。前九次成功收竿不会重复，集齐后可以在鱼笺册里保存整张《虎溪九鱼图》。不启用 JavaScript 时，页面直接展示鱼笺和文章链接。

在 [content/fishing.yml](content/fishing.yml) 中编辑鱼名、两行短笺和文章路径。`id` 对应[鱼的插画](assets/art/fishing/)和读者的收藏记录。第一条鱼指向《虎溪谷物语》策划书，最后一条在集齐其余八条后出现。修改后运行构建和检查，打开钓场试一次抛竿、查看鱼笺并下载图片。

## 写文章

1. 运行 `npm run new -- spring-walk "春日散步"`，在 `content/drafts/` 创建带当天日期的 Markdown 草稿。这里的文件不会被构建或纳入 Git。
2. 编辑草稿。文件头填写标题、分类和标签，正文从二级标题开始。`summary` 是首页导读，留空时自动取正文开头。`cover` 填写 `assets/art/` 中的 WebP 文件名，省略扩展名。
3. 写好后把文件移到 [content/posts](content/posts/)。在运行 `npm run dev` 时，刷新首页就能看到新文。其他情况下可运行 `npm run build`。
4. 运行 `npm test`，检查页面是否与源码同步，核对站内链接、锚点、图片和附件。

举例来说，`2026-03-21-spring-walk.md` 对应的地址是 `/2026/03/21/spring-walk/`。保持文件名的日期与文章头部的日期一致。发表后修改标题不会改变链接，重命名文件则会改变链接。

```markdown
---
title: 春日散步
date: "2026-03-21T10:00:00+08:00"
category: 随笔
tags: [生活, 春天]
cover: tree
summary: 路过山坡，发现第一朵开花的玉兰。
---

## 山路

午后沿着树荫走到山顶。
```

**图片和附件** 可以放进同名的文章网址目录。例如在 `2026/03/21/spring-walk/` 放入 `tree.jpg` 后，正文中使用 `![山坡上的玉兰](tree.jpg)`。在头部加入 `pdf: notes.pdf`，即可展示同目录的 PDF。可选的 `pages: 8` 标记总页数，文件大小由构建脚本计算。预览使用浏览器的 PDF 阅读器，也可直接打开或下载。

**长标题与互动示例** 可用 `titleParts` 列出希望在窄屏上保持完整的词组，拼起来应与标题一致。设置 `demo: true` 后，只有这篇文章会加载同目录的 `demo.css` 和 `demo.js`。例如[多智能体系统一文](content/posts/2026-12-28-llm-multi-agent-systems.md)用[值班台](2026/12/28/llm-multi-agent-systems/demo.js)把开头的两张合影变成实验，按[候选名单](2026/12/28/llm-multi-agent-systems/rosters.js)判断任务是否完成。末尾的引用是 07 号的回信。关闭 JavaScript 后仍可阅读图片、推导和回信。

## 修改站点

| 文件 | 用途 |
| --- | --- |
| [content/site.yml](content/site.yml) | 站名、首页诗句、作者资料、项目、技能、联系方式和友链 |
| [content/posts](content/posts/) | 文章源文件。7 篇旧长文保留 `format: html`，以便完整保存原有代码、表格和标题锚点 |
| [library.mjs](scripts/library.mjs)、[library.js](assets/library.js) 和 [marks.js](assets/marks.js) | 奚书馆、馆藏、书签和本机存储。备份读写见 [backup.js](assets/backup.js) |
| [reader.js](assets/reader.js)、[outline.js](assets/outline.js)、[lamp.js](assets/lamp.js) 和 [loupe.js](assets/loupe.js) | 文章目录、小节链接、书灯和插图放大 |
| [observatory.mjs](scripts/observatory.mjs)、[observatory.js](assets/observatory.js) 和 [dawn.js](assets/dawn.js) | 观星、收藏、日出和分享 |
| [walk.mjs](scripts/walk.mjs)、[walk.js](assets/walk.js) 和 [walk-print.js](assets/walk-print.js) | 散步路线、交互地图和印刷版 |
| [scripts/postcards.mjs](scripts/postcards.mjs)、[assets/postcards.js](assets/postcards.js) 和 [assets/postcards.css](assets/postcards.css) | 海豹邮局的页面、交互和样式。分享链接与图片导出分别见 [postcard-data.js](assets/postcard-data.js) 和 [postcard-print.js](assets/postcard-print.js) |
| [scripts/fishing.mjs](scripts/fishing.mjs)、[assets/fishing.js](assets/fishing.js) 和 [assets/fishing.css](assets/fishing.css) | 虎溪小钓的页面、交互和样式。湖面动画和图片导出分别见 [fishing-scene.js](assets/fishing-scene.js) 和 [fishing-card.js](assets/fishing-card.js) |
| [assets/art](assets/art/) | 站点插画、日夜背景和文章封面。[插画清单与生成提示词](content/illustrations.md) |
| [assets/style.css](assets/style.css) 和 [assets/article.css](assets/article.css) | 整站排版、配色与文章阅读样式 |
| [scripts](scripts/) | 内容解析、模板、构建、预览与检查脚本 |
| `2023/`、`2024/` 等年份目录 | 文章的网页、插图和 PDF 原件，请保留附件文件 |

生成器会更新根目录首页、各级 `index.html`、`404.html`、`search.xml`、`atom.xml`、`sitemap.xml` 和 `robots.txt`，也会生成节日邮册片段 `assets/festival-panel.html`、邮票和二维码数据 `assets/book-codes.json`、`assets/routes/*.json`。应修改文章源文件及模板，手工改动生成的网页会在下次构建时被覆盖。若删除或移动文章源文件，重新构建会清理旧站点地图中对应的生成页面，保留图片和附件。

搜索可按 `⌘ K`、`Ctrl K` 或 `/` 打开，支持标题、日期、分类、标签、课程小标题、导读和文章正文。多个关键词用空格分隔，按方向键选择，回车打开，`Esc` 关闭。正文命中会显示相关小节，可直接跳转。输入「早安」「地图」「书签」可以去对应的站点。PDF 文件内部文字和代码块不在索引中。404 页也会根据旧链接的日期、题名和附件名提供建议，读者自己选择去向。

## 控制打开网页时的下载量

首页和钓场根据屏幕和主题各选择一张背景图，支持时优先 AVIF，并保留 WebP。常用拉丁字符先用较小的 Nunito 字体。前三张封面直接写在页面中，后续封面接近视口再加载。搜索索引、节日邮册、放大镜、书灯、保存图片所需的二维码都等用到时才请求。文章附件始终由读者主动打开。

首页、邮局和带全文目录的长文把必要样式放进 HTML，省去首次打开时等待样式表的往返。连续阅读时，这会让每篇长文多带一份样式。归档、列表和 PDF 文章页继续复用单独缓存的样式表。修改 [样式清单](scripts/layout.mjs) 后重新运行构建。`npm run dev` 会跟踪清单中的样式文件。

已有文章和插图只需常规构建。新增或替换图片时，装好 libwebp 的 `cwebp` 后可以按需执行以下命令。

```sh
npm run thumbnails
npm run figures
npm run build
npm test
```

- [thumbnails.mjs](scripts/thumbnails.mjs) 为封面和风景生成多档 WebP，存放在 [assets/thumbs/](assets/thumbs/)。文件名带原图摘要，更换原图后不会沿用旧缩略图。
- [figures.mjs](scripts/figures.mjs) 保留文章内的 PNG 原件，为至少 64 KiB 的普通 8 位静态 PNG 尝试无损 WebP。只有文件减少一半以上才写入 [assets/figures/](assets/figures/)。没有生成衍生图时，页面仍能显示原图。
- 更换首页或钓场大图时，更新 `assets/art/` 下的 WebP 原件后，使用 `npm run landscapes` 重新编码同尺寸的 AVIF。只更换某一幅也可以单独运行，例如 `npm run landscapes -- coast-small fishing/day`。这一步需要 `dwebp` 和 `avifenc`。请先看过桌面和手机的文字对比度与细节再发布。
- 字体原件保留在 [assets/fonts/](assets/fonts/)。若更新原件，可用 FontTools 的 `pyftsubset` 和 [style.css](assets/style.css) 首条 `unicode-range` 所列码位重新生成 `nunito-basic.woff2`。字体授权文件请一并保留。

### 在本机复测

`npm test` 只需要 Node.js 和项目依赖。另有两条可选命令，通过开发依赖 `playwright-core` 调用本机安装的 Chrome。若浏览器不在默认位置，可以设置环境变量 `CHROME_PATH` 指向可执行文件。命令会启动临时本地服务，不访问线上博客。

```sh
npm run test:browser
npm run speed
npm run speed -- --slow --runs 3 / '/?lighthouse'
```

浏览器检查会以手机、桌面两种宽度操作真实页面，包括搜索、夹书签、走散步路线、连星、钓鱼、打开节日、保存图片和检查按需加载。还会在 320 像素宽度下关闭 JavaScript，检查封面、书目、地图、星座故事、鱼图鉴与明信片能否显示。

测速默认对首页进行 5 轮冷启动，手机为 390 × 844、3 倍像素密度，桌面为 1440 × 930、1 倍像素密度。下行 4 Mbps、延迟 90 ms、CPU 降速 4 倍，`--slow` 改为 1.6 Mbps、180 ms 和 6 倍。结果取各项的中位数，KiB 统计本地 gzip 压缩后的响应体，图片和字体按文件大小计。FCP 是首次内容绘制，LCP 是最大内容绘制，CLS 衡量布局偏移。

要比较两个版本，把旧站的静态文件放在另一个目录，例如 `.cache/previous/`，让两个版本使用相同的节日日历和网络条件交替加载。

```sh
npm run speed -- --before .cache/previous --runs 7 --date 2026-12-29 / '/?lighthouse'
```

可在末尾加入更多站内路径。需要原始样本时用 `npm run --silent speed -- --json`。本机模拟适合比较同一设备上的两版页面，线上耗时还受访客设备、缓存和 CDN 影响。

以后换了封面或加了小功能，想控制首页的下载量时，可以单独指定上限。例如，下面的命令分别用 260 KiB 和 340 KiB 检查手机和桌面首页。只填一个数时两种宽度共用这个上限。

```sh
npm run speed -- --max-kib 260,340 / '/?lighthouse'
```

上限只检查当前版本的响应体字节数中位数。超出时会列出接近中位数的一轮中最大的四个资源，并返回退出码 1。省略 `--max-kib` 就只做测量。

## 发布到 GitHub Pages

本地构建、检查和预览都不会推送或发布。准备上线时，先运行以下命令并核对改动。

```sh
npm run build
npm test
git status --short
```

发布时应把源文件、生成的静态网页、附件和空文件 `.nojekyll` 一同提交到仓库的 `main` 分支。只有决定更新公开网站后再推送。此站沿用 `main` 根目录的布局，目标地址为 [sealparadise.github.io](https://sealparadise.github.io/)。使用 [从分支发布](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 时选择 `main` 和 `/ (root)`。根目录的 [`.nojekyll`](https://docs.github.com/zh/pages/getting-started-with-github-pages/creating-a-github-pages-site#static-site-generators) 让 Pages 直接使用本地生成的网页。

推送前检查公开信息，尤其是个人介绍、联系方式、图片和 PDF。仓库内的源文件也可能被访问，敏感信息请保留在仓库之外。

## 来源与许可

旧站来自本仓库的 `f77d821`。本版沿用文章地址、原有署名和 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 声明，单独声明的内容除外。Nunito 字体随站点提供，授权见 [OFL](assets/fonts/OFL.txt)。
