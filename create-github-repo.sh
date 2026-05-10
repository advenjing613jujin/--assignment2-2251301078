#!/bin/bash

# GitHub 仓库创建和自动提交脚本
# 用于井俱进的 Assignment 2 提交

echo "🚀 开始创建 GitHub 仓库并提交作业..."

# 配置信息
REPO_NAME="井俱进-assignment2-2251301078"
USERNAME="jingjujin" # 替换为你的 GitHub 用户名
DESCRIPTION="亚洲公共事务平台 - Assignment 2 - 井俱进 2251301078"

echo "📝 提交信息："
echo "   仓库名: $REPO_NAME"
echo "   用户名: $USERNAME"
echo "   描述: $DESCRIPTION"
echo ""

# 1. 创建 GitHub 仓库（需要手动操作）
echo "⚠️  请按以下步骤手动创建 GitHub 仓库："
echo "1. 访问 https://github.com"
echo "2. 点击右上角 '+' → 'New repository'"
echo "3. Repository name: $REPO_NAME"
echo "4. Description: $DESCRIPTION"
echo "5. 选择 Public（公开）"
echo "6. 不要勾选 'Add a README file'"
echo "7. 点击 'Create repository'"
echo ""

# 2. 等待用户确认仓库创建
read -p "仓库创建完成后按回车继续..."

# 3. 添加远程仓库
echo "🔗 添加远程仓库..."
git remote add origin https://github.com/$USERNAME/$REPO_NAME.git

if [ $? -eq 0 ]; then
    echo "✅ 远程仓库添加成功"
else
    echo "❌ 远程仓库可能已存在，继续推送..."
fi

# 4. 推送代码
echo "📤 推送代码到 GitHub..."
git push -u origin jingjujin-assignment2-2251301078

if [ $? -eq 0 ]; then
    echo "✅ 代码推送成功！"

    # 5. 创建 Pull Request 提示
    echo ""
    echo "🔗 接下来创建 Pull Request："
    echo "1. 访问: https://github.com/$USERNAME/$REPO_NAME"
    echo "2. 点击 'New Pull Request'"
    echo "3. 如果需要："
    echo "   - Base repository: vibe-coding/sp26-assignments"
    echo "   - Head branch: jingjujin-assignment2-2251301078"
    echo "4. 标题: Assignment 2 - 井俱进 2251301078"
    echo "5. 描述: Complete Asia-Pacific Public Affairs Platform implementation"
    echo "6. 点击 'Create Pull Request'"

    echo ""
    echo "🎉 提交完成！你的作业已经成功提交到 GitHub！"
else
    echo "❌ 推送失败，请检查："
    echo "   - GitHub 用户名是否正确"
    echo "   - 仓库是否已创建"
    echo "   - 是否有网络连接"
fi