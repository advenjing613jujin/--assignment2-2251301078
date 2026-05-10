#!/bin/bash

# 一键提交脚本 - Assignment 2 井俱进 2251301078

echo "🎯 亚洲公共事务平台 Assignment 2 提交工具"
echo "👤 学生：井俱进 2251301078"
echo "📅 提交日期：$(date)"
echo ""

# 确保在正确目录
if [ ! -d "asia-pacific-platform" ]; then
    echo "❌ 错误：请在 asia-pacific-observatory 目录运行此脚本"
    exit 1
fi

# 显示项目信息
echo "📁 项目结构："
echo "   asia-pacific-platform/"
echo "   ├── frontend/          # React 前端"
echo "   ├── backend/           # Node.js 后端"
echo "   ├── prisma/            # 数据库"
echo "   └── docker-compose.yml # 部署配置"
echo ""

# 检查 Git 状态
echo "🔍 检查 Git 状态..."
git status --porcelain

if [ -n "$(git status --porcelain)" ]; then
    echo ""
    echo "📝 提交更改..."
    git add .
    git commit -m "Assignment 2: 亚洲公共事务平台 - 井俱进2251301078

- 完整全栈应用实现
- 玻璃拟态 UI 设计
- 18个亚太国家数据
- Prisma 数据库
- Docker 部署就绪

Co-Authored-By: 井俱进 2251301078"
    echo "✅ 提交完成"
fi

echo ""
echo "🚀 现在请按以下步骤完成 GitHub 提交："
echo ""
echo "1️⃣ 创建 GitHub 仓库："
echo "   - 访问 https://github.com"
echo "   - 点击 New repository"
echo "   - Repository name: 井俱进-assignment2-2251301078"
echo "   - Description: 亚洲公共事务平台 - Assignment 2"
echo "   - 选择 Public"
echo "   - 点击 Create repository"
echo ""
echo "2️⃣ 推送代码："
echo "   git remote add origin https://github.com/YOUR_USERNAME/井俱进-assignment2-2251301078.git"
echo "   git push -u origin jingjujin-assignment2-2251301078"
echo ""
echo "3️⃣ 创建 Pull Request（如果需要）："
echo "   - 访问你的仓库"
echo "   - 点击 New Pull Request"
echo "   - 设置 Base: vibe-coding/sp26-assignments"
echo "   - Head: jingjujin-assignment2-2251301078"
echo ""
echo "✅ 你的作业已经准备就绪！"

# 显示提交信息
echo ""
echo "📋 最新提交："
git log --oneline -1