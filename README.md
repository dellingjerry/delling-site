# DELLING 官网（静态站）

DELLING 汽车零部件源头工厂官网，纯静态站点（HTML + CSS + 原生 JS），支持中文、English、العربية 三语。

## 目录结构

```
index.html          中文首页
products.html       产品中心
about.html          关于我们
quality.html        品质管控
cases.html          合作案例
news.html           新闻动态
contact.html        联系我们
en/                 英文站（7 页，结构对应中文）
ar/                 阿语站（7 页，RTL 布局）
css/style.css       全站样式（含 RTL 规则）
js/main.js          交互脚本
assets/             图片与视频资源
```

## 本地预览

```bash
python -m http.server 8080
```

浏览器访问 http://localhost:8080

## 说明

- 全站无表单、无电话，联系方式为 WhatsApp / 邮箱 / 地址
- 产品图片为工厂实拍，不含电池类配件
- 三语页面通过顶部 CN / EN / AR 按钮互链
