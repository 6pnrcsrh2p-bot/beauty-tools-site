#!/bin/bash

# Blanc Beauty Tools - 图片优化脚本
# 将所有 JPG 图片转换为 WebP 格式
# 使用方法: chmod +x optimize-images.sh && ./optimize-images.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IMAGES_DIR="$SCRIPT_DIR/images"

echo "========================================="
echo "Blanc Beauty Tools 图片优化脚本"
echo "========================================="
echo ""

# 检查 cwebp 是否安装
if ! command -v cwebp &> /dev/null; then
    echo "❌ 错误: cwebp 未找到"
    echo ""
    echo "请先安装 WebP 转换工具:"
    echo "  macOS:  brew install webp"
    echo "  Ubuntu: sudo apt-get install webp"
    echo "  Windows: 访问 https://developers.google.com/speed/webp/download"
    exit 1
fi

echo "✓ cwebp 已找到: $(which cwebp)"
echo "✓ 目标目录: $IMAGES_DIR"
echo ""

# 统计变量
total=0
converted=0
skipped=0
failed=0

# 遍历所有 JPG 文件
cd "$IMAGES_DIR" || exit 1

echo "开始转换图片..."
echo "----------------------------------------"

for file in *.jpg; do
    [ -e "$file" ] || continue
    
    total=$((total + 1))
    webp_file="${file%.jpg}.webp"
    
    if [ -f "$webp_file" ]; then
        echo "⊘ 跳过: $file (已存在 $webp_file)"
        skipped=$((skipped + 1))
    else
        echo -n "⟳ 转换: $file ... "
        
        if cwebp "$file" -o "$webp_file" -q 80 > /dev/null 2>&1; then
            original_size=$(ls -lh "$file" | awk '{print $5}')
            webp_size=$(ls -lh "$webp_file" | awk '{print $5}')
            echo "✓ 完成 ($original_size → $webp_size)"
            converted=$((converted + 1))
        else
            echo "✗ 失败"
            failed=$((failed + 1))
        fi
    fi
done

echo "----------------------------------------"
echo ""
echo "转换统计:"
echo "  总数: $total 张"
echo "  ✓ 转换成功: $converted 张"
echo "  ⊘ 已跳过: $skipped 张"
echo "  ✗ 转换失败: $failed 张"
echo ""

if [ $converted -gt 0 ]; then
    echo "✓ 优化完成！"
    echo ""
    echo "下一步:"
    echo "  1. 提交更改: git add images/*.webp"
    echo "  2. 提交: git commit -m 'optimize: 添加 WebP 图片格式'"
    echo "  3. 推送: git push"
    echo ""
    echo "为了启用 WebP 图片，请参考 IMAGE_OPTIMIZATION.md 中的使用说明。"
else
    echo "⚠ 未转换任何图片"
fi

exit $failed
