# 信竞历史图册

[在线浏览图册](https://bantmetor.github.io/xinjing-history-atlas/)

一部交互式架空历史地图集。从公元前5276年的徽庄出发，沿时间轴追踪各地文明的兴衰，直到公元703年10月。黑帆共和国夺取汐诺，昆里解体，徽末十七国割据。彧崇在谢湾建彧时仅有市区与四县。三年间，远东联邦合兵，南疆夏、宋、齐、梁、陈迭兴，彧军最终西进灭陈，流泉和竹港仍在西邻手中。

点击地图右下角缩放栏上方的四角按钮进入纯地图模式。再次点击右下角按钮或按 Esc 恢复界面。切换时保留视野、播放进度和地图标注偏好。

- 点选疆域，查看政权沿革、统治者和城市。滚轮缩放，拖动平移。
- 点击“世界”查看全图，使用复位键回到信竞。点击年份跳转，点击公屏事件查看当时疆域。
- 公屏可按全球、信竞及周边、西方、东南、西南、北方筛选，全部地区共用一条时间轴。

## 离线使用

下载 [完整单文件网页](docs/index.html) 后在浏览器打开，无需服务器。

## 构建与发布

使用 Python 3.11 或更高版本，在仓库根目录运行以下命令。

~~~sh
python -m pip install -r requirements.txt
python publish.py
~~~

构建会更新本地图册，并将相同内容写入 docs/index.html。GitHub Pages 从 main 分支的 docs 目录发布。

## 回归测试

安装 Playwright 并确保本机已安装 Microsoft Edge。在构建后执行以下命令。

~~~sh
python -m pip install playwright
cd 卷一制作资料
python test_story.py
python check_merged.py
~~~
