# EAT 互动页面

这是从 SVG 视觉稿转换并拆分后的静态网页项目，可直接用于 GitHub Pages 部署。

## 目录结构

```
repository root/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
    ├── images/
    │   └── frame-15.png
    └── svg/
        └── 页面使用的 SVG 资源
```

## GitHub Pages 部署

1. 将本目录内的全部文件上传到 GitHub 仓库根目录。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择对应分支和根目录 `/(root)`，保存即可。

本项目不依赖构建工具或第三方库，`index.html` 可直接打开预览。
