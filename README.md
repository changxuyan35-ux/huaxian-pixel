# 像素滑县 · 运河慢日子

以河南滑县文化为灵感的浏览器像素小游戏，包含古镇漫游、河岸跳跃闯关和烧鸡摊经营。原生 HTML、Canvas 和 JavaScript，无第三方运行依赖。

## 试玩

下载整个项目后双击 `index.html`；或在项目目录执行 `python -m http.server 8000`，访问 `http://localhost:8000`。进度保存在当前浏览器 localStorage，切换设备不会同步。浏览器阻止本地存储时仍可游玩，但进度不能持久保存。

## 玩法

- 古镇漫游：方向键 / WASD 移动，走近四位街坊按 E，收集四枚纪念章，每枚首次奖励 10 铜钱。
- 河岸闯关：空格、E、点击画面或跳跃按钮跳跃。坚持 30 秒通关，奖励 20 铜钱；拾取铜钱另计，碰撞后仍结算拾取收益。切换模式放弃当前挑战。
- 烧鸡小铺：12 铜钱进货 3 份，18 秒内按订单选择口味，每单收入 8 铜钱、口碑 +1。
- 手机使用画面下方的方向控制和操作按钮。

## GitHub Pages

将文件上传至仓库根目录，在仓库 Settings → Pages 中选择 Deploy from a branch，选择 main 分支、/(root) 目录并保存。页面地址通常为 `https://你的用户名.github.io/huaxian-pixel/`，以 GitHub 实际显示为准。

## 内容说明

地图、人物、对话及经营数值均为虚构创作，地图不代表实际方位。地方文化参考：

- [国家发展改革委：河南永济渠滑县段大运河保护传承利用实践](https://www.ndrc.gov.cn/xwdt/ztzl/dyhgjwhgy/202010/t20201021_1301698_ext.html)
- [滑县：文旅融合点燃经济发展新动能](https://www.hnhx.gov.cn/portal/xwzx/jjhx/webinfo/2025/02/1741283756598941.htm)
- [滑县大运河文化带建设提案](https://www.hnhx.gov.cn/portal/zwgk/jytabl/webinfo/2024/07/1723537024665653.htm)

美术由 Canvas 几何像素绘制，不使用外部图片、字体或追踪脚本。
