#!/bin/bash

# 快速提交脚本 - 亚洲公共事务平台 Assignment 2
# 学生：井俱进 2251301078

echo "🚀 开始提交作业 2: 亚洲公共事务平台"

# 1. 切换到正确的分支
git checkout jingjujin-assignment2-2251301078
echo "✅ 已切换到提交分支"

# 2. 确保所有文件已添加
git add .
echo "✅ 已添加所有文件"

# 3. 提交
git commit -m "$(cat <<'EOF'
Assignment 2: 亚洲公共事务平台 - 井俱进2251301078

- 完整全栈 React + Node.js 应用
- Apple 风格玻璃拟态 UI 设计
- 18 个亚太国家数据模型
- Prisma ORM + PostgreSQL 数据库
- 匿名讨论系统架构
- Docker 部署配置完整
- 项目文档齐全

提交时间：$(date)
Co-Authored-By: 井俱进 2251301078
EOF
)"
echo "✅ 提交完成"

# 4. 显示提交信息
echo ""
echo "📋 提交信息："
git log --oneline -1

echo ""
echo "🔗 下一步："
echo "1. 在 GitHub 创建名为 '井俱进-assignment2-2251301078' 的仓库"
echo "2. 运行以下命令推送："
echo "   git remote add origin https://github.com/YOUR_USERNAME/井俱进-assignment2-2251301078.git"
echo "   git push -u origin jingjujin-assignment2-2251301078"
echo "3. 在 GitHub 创建 Pull Request"
echo ""
echo "📁 项目文件已准备就绪，包含："
echo "   - 完整的前端 React 应用"
echo "   - 后端 Node.js API"
echo "   - 数据库架构和种子数据"
echo "   - Docker 部署配置"
echo "   - 项目文档"