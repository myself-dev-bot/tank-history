# 坦克发展史 · 静态网站

**版本：** 2026-12-08  
**入口：** `index.html`（直接双击打开，离线可用）

## 页面结构

```
网站/
├── index.html                 # 母页面：坦克发展史
├── world/index.html           # 世界坦克（11 个国家，含中国）
├── world/china/
│   ├── index.html             # 中国国家页：发展主线 + 子型号目录 + 12 个型号
│   ├── type-59/
│   │   ├── index.html         # 型号主页：概览 + 两个子页面入口
│   │   ├── content.html       # 子页面 1：型号详解（结构/表现/数据）
│   │   └── gallery.html       # 子页面 2：高清大图
│   ├── type-62/ … type-100/
│   └── vt-1/ vt-4/ vt-5/
├── compare.html               # 对比系统：12 中国 + 14 外国
├── world/<country>/index.html # 国家发展史：主线/时间线/型号谱系/重点型号
├── world/<country>/<model>/index.html # 现役外国型号页：精确档案/结构/长处短处/来源
├── methodology.html           # 研究方法与数据口径
├── gallery/index.html         # 总图包：按型号汇总全部高清图
└── assets/
    ├── css/style.css
    ├── js/site.js             # 导航 + 灯箱
    ├── js/compare.js          # 对比看板
    ├── js/hero-carousel.js    # 首页代表车型随机轮播
    ├── js/variant-menu.js     # 子型号下拉目录
    ├── js/dossier.js          # 中国型号“研究档案”渲染
    ├── data/research.js       # 12 个中国型号的精确档案数据
    ├── data/featured.js       # 首页代表车型数据
    ├── data/variants.js       # 子型号目录数据
    ├── data/tanks.js          # 对比数据（站点内嵌）
    ├── data/tanks.json        # 同一份数据，给外部系统
    └── images/
        ├── history/           # 19 个历史型号图（M4/M48/M60、T-54/55、Centurion 等）
        └── world/             # 11 个现役外国型号图
```

## 每个型号族页的两个子页面

1. **型号详解**：`content.html`  
   一句话定位、结构解剖、综合表现（长处/短处）、关键数据、迭代关系、图片来源。
2. **高清大图**：`gallery.html`  
   该型号全部图片，点击进入灯箱，键盘 ←/→ 翻页，Esc 关闭。

## 对比系统

`compare.html` 支持：
- 搜索型号/国家/关键词；
- 仅中国 / 仅外国 / 全部；
- 按世代筛选；
- 点击表头排序；
- 点击行选择 2–4 辆，底部显示重量/功率/单位功率/速度/主炮对比条；
- 中国型号名可点击回到型号页。

数据在 `assets/data/tanks.js`（站点）和 `assets/data/tanks.json`（外部系统）。字段说明见 `assets/data/tanks.json` 的结构；新增型号按同样字段追加即可。

## 图片与水印

- 图片来自 Wikimedia Commons / 公开报道，只使用无水印、可确认型号的图。
- **高清标准：** 1600 px 以上优先；1200–1600 px 可用但标注；低于 1200 px 标“低清/公开图有限”。
- **原图缺失时留空，不用其他型号/带水印图替代。** VT-1 / MBT-2000 目前公开网络未找到无水印、可确认型号的原图，页面已留空并显示“原图暂缺”。
- 已删除带摄影师署名的图：VT-5 孟加拉图（©Nafis Fuad Ayon）、MBT-2000 两张（©Shadman al Samee）。
- 99B 的一张阅兵图因左上角有模糊遮挡块，已删除，未放入正文/图库。
- 低清例外：VT-5 637×420、80-II 640×400、Sho't 900×954、100 式 1015×676、Leopard 2A7V 1024×768 等；页面已标注，不用低清图冒充高清。
- 其余主力型号多为 1600–5472 px；Leopard 2A8 为 1600×1066。
- 外国型号图片只要求“型号正确”；Leopard 2A8、Leclerc 系列、Challenger 3 ATD、Altay T1 等代表图已在页面注明具体差异。


## 如何扩展“世界坦克”

1. 在 `world/` 下按国家建文件夹（如 `world/usa/`）。
2. 每个型号族复制中国型号的三页结构：`index.html`、`content.html`、`gallery.html`。
3. 在 `assets/data/tanks.js` / `tanks.json` 追加数据，`country` 写国家名，`url` 指向新页面。
4. 在 `world/index.html` 加国家/型号入口。

## 已知边界

- 这是公开资料整理，不是情报数据库；99B/100/VT-4B 的参数大量未公开。
- 对比表里的“装甲/APS/信息化”是定性描述，不是等效厚度或拦截概率。
- 世界坦克已建 11 个国家发展史页（含中国）+ 12 个中国型号页 + 14 个外国型号页（含技术验证） + 19 个历史型号谱系条目；历史型号可继续拆成独立页。
- 美国首页按“技术概念”列 AbramsX（2022 技术验证车），现役最新仍是 M1A2 SEPv3；俄罗斯按“技术代际”列 T-14 Armata（产量有限），T-90M 是现役主力。
