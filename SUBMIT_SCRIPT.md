# GitHub 提交脚本

## 在 GitHub 创建仓库后，运行以下命令：

```bash
# 1. 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/井俱进-assignment2-2251301078.git

# 2. 推送代码到 GitHub
git push -u origin jingjujin-assignment2-2251301078

# 3. 创建 Pull Request（访问 GitHub 页面完成）
```

## 详细步骤：

### 1. Fork 和 Clone（如果需要）
如果这是需要 Fork 官方仓库的课程：
```bash
# Fork 官方仓库到你的 GitHub 账户
# 然后克隆你的 fork
git clone https://github.com/YOUR_USERNAME/sp26-assignments.git
cd sp26-assignments

# 将项目文件复制到 assignment2 目录
cp -r /Users/jingjujin/asia-pacific-observatory/* assignment2/

# 提交并推送
git add assignment2/
git commit -m "Assignment 2: 亚洲公共事务平台 - 井俱进2251301078"
git push origin main
```

### 2. 创建 Pull Request
1. 访问你的 GitHub 仓库
2. 点击 "New Pull Request"
3. 设置：
   - Base repository: vibe-coding/sp26-assignments (如果是课程仓库)
   - Head branch: jingjujin-assignment2-2251301078
4. 标题：`Assignment 2 - 井俱进 2251301078`
5. 描述：Complete Asia-Pacific Public Affairs Platform implementation
6. 点击 "Create Pull Request"

## 注意事项：
- 确保仓库是 Public（公开的）
- 提交前检查所有文件是否已提交
- 在截止时间前提交