---
title: 用两条 Git 分支维护自己的 Firefly 博客
published: 2026-12-26
description: 主题作者发布更新后，怎样先看差异，再把合适的改动合入自己的博客？这是流星之境采用的做法。
category: 建站笔记
tags: [Firefly, Git, Astro]
image: /marks/branch.svg
---

这个博客从 [Firefly](https://github.com/CuteLeaf/Firefly) 起步。第一次运行时，示例文章、导航和布局都能直接使用。换上自己的内容之后，就有了一个实际问题：以后主题升级，哪些地方可能需要重新调整？

## 先把分支分工定清楚

在这个仓库中，`upstream` 指向原作者，`origin` 指向自己的 Fork。作者的主线叫 `master`，我的仓库也保留同名分支，日常修改则在 `main` 上完成。

| 分支 | 存放内容 |
| --- | --- |
| master | 只跟随上游主线的版本 |
| main | 自己的文章、主题设置和通过验证的更新 |

## 把两个分支放在两个目录

我用 Git Worktree 把 `main` 放在 `Cunchao-Blog`，把 `master` 放在旁边的 `Firefly-Upstream`。运行 `git worktree list` 就能看到两个目录各自对应的提交和分支。两个目录共用 Git 历史，各自安装依赖、生成 `dist`。这样可以同时打开个人版和原版，比较同一功能的表现。

## 每次更新先看差异

先保存本地工作，确认没有未提交的修改。以下命令只检查主线变化，不会把新代码合进当前页面。

```bash
git status -sb
git fetch --no-tags --filter=blob:none upstream master
git log --oneline master..upstream/master
git diff --name-status --no-renames master upstream/master
```

比如改动集中在导航和配置文件，就需要留意新字段的默认值。新版本引入了额外服务时，也要确认是否需要账号或密钥。

## 给更新留一次本地检查

在原版目录执行 `git merge --ff-only upstream/master`，检查依赖变化并重新构建。确认原版能正常运行后，在个人版目录执行 `git merge --no-ff --no-commit master`，先检查合并结果。两个目录都保持在各自的分支上，无需切换分支。

遇到冲突时，逐项核对配置和组件。文章、软件资料和自定义样式各有独立目录，这样更容易辨认个人改动。

最后依次执行 `pnpm check`、`pnpm type-check` 和 `pnpm build`。我会特别看首页能否打开、文章能否搜到、软件下载是否指向发布包。确认这些都正常，再推送个人主分支。

[Firefly 官方更新指南](https://docs-firefly.cuteleaf.cn/zh/guide/update.html)
