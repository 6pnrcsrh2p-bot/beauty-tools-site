# 图片优化指南

## 概述
本指南说明如何为 Blanc Beauty Tools 网站优化图片为 WebP 格式并添加响应式 srcset 支持。

## 前提条件
- `cwebp` 工具（Google WebP 编码器）
- macOS: `brew install webp`
- Linux: `sudo apt-get install webp`
- Windows: 从 https://developers.google.com/speed/webp/download 下载

## 优化步骤

### 1. 转换所有 JPG 图片为 WebP
```bash
cd images/
for file in *.jpg; do
  cwebp "$file" -o "${file%.jpg}.webp" -q 80
done
```

### 2. 检查生成的 WebP 文件
```bash
ls -lh *.webp
```

### 3. 文件应该存储在 images/ 目录中
- 原始格式：`images/product-name.jpg` (保留作为后备)
- WebP 格式：`images/product-name.webp` (新格式，更小)

## HTML 中的使用

### 示例 1: 使用 picture 元素（推荐）
```html
<picture>
  <source srcset="images/product-name.webp" type="image/webp">
  <source srcset="images/product-name.jpg" type="image/jpeg">
  <img src="images/product-name.jpg" alt="描述" loading="lazy">
</picture>
```

### 示例 2: 使用 img srcset（简化）
```html
<img 
  src="images/product-name.jpg"
  srcset="images/product-name.webp 1x, images/product-name.jpg 1x"
  alt="描述"
  loading="lazy">
```

## 预期节省
- JPG to WebP 平均节省 25-35% 文件大小
- 示例：
  - 原始: `hero-brushes-collection.jpg` (200KB) → WebP (130KB) 节省 35%
  - 原始: `product-professional-foundation-brush.jpg` (80KB) → WebP (55KB) 节省 31%

## 当前需要优化的关键图片

### 首页 (index.html)
- `images/hero-brushes-collection.jpg` - 英雄图片（1920x1080）
- `images/category-*.jpg` - 分类图片（3张）

### 产品页 (products.html)
- `images/product-professional-foundation-brush.jpg`
- `images/product-large-powder-brush.jpg`
- 等所有产品卡片图片

### 产品详情页 (product-detail.html)
- 主产品图片及缩略图

### 关于页 (about.html)
- `images/factory-workshop.jpg` - 工厂图片
- `images/blanc-beauty-tools-our-story.jpg` - 故事图片

## 性能影响

### 转换前
- 总图片大小：~8-10MB
- 首次加载时间：3-4 秒

### 转换后（预期）
- 总图片大小：~5-6MB
- 首次加载时间：2-3 秒
- 节省：20-30% 的加载时间

## 部署到 Netlify
1. 完成所有 WebP 转换后
2. 提交到 Git: `git add images/*.webp`
3. `git commit -m "optimize: 添加 WebP 图片格式优化"`
4. `git push` - Netlify 自动部署

## 浏览器支持
- WebP 支持：Chrome 23+, Edge 18+, Firefox 65+, Safari 16+
- 后备方案：原始 JPG 格式（100% 兼容）

## 自动化脚本

创建 `optimize-images.sh`:
```bash
#!/bin/bash
cd "$(dirname "$0")/images"

echo "转换图片为 WebP 格式..."
for file in *.jpg; do
  if [ ! -f "${file%.jpg}.webp" ]; then
    echo "转换: $file -> ${file%.jpg}.webp"
    cwebp "$file" -o "${file%.jpg}.webp" -q 80
  else
    echo "跳过: ${file%.jpg}.webp 已存在"
  fi
done

echo "完成！请更新 HTML 文件以使用 WebP 格式。"
```

运行方式：
```bash
chmod +x optimize-images.sh
./optimize-images.sh
```

## 检查优化效果

使用在线工具检查图片优化：
- https://lighthouse.now.sh/ - Google Lighthouse
- https://gtmetrix.com/ - GT Metrix
- https://www.webpagetest.org/ - WebPage Test

## 常见问题

Q: 能否使用在线工具自动转换？
A: 是的！使用 CloudFlare、Imagify 或 Smush.it 等服务

Q: 转换后文件能兼容所有浏览器吗？
A: 是的，添加 JPG 作为后备方案

Q: 需要删除原始 JPG 吗？
A: 不需要，保留原始文件作为后备
