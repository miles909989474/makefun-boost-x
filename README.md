# make.fun Boost X 赏金

[![make.fun](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/miles909989474/makefun-boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/miles909989474/makefun-boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

Play code 为 `makefun-moss-sofa-sunbeam`。

[replies.md](replies.md) 包含四条英文回复草稿和对应的原帖链接。手动发布后，将真实回复链接填入 [POSTS.json](POSTS.json) 的 `posts` 数组。初始内容为 `{"posts":[]}`。

## 导出

使用支持直接运行 TypeScript 的 Node.js（已用 v24.22.1 测试），无需安装依赖。

```sh
node main.ts
```

`main.ts` 从 `MAKEFUN_BOT_DIR`（默认脚本所在目录）读取 `POSTS.json`，按原样复制到 `MAKEFUN_OUTPUT_DIR`（默认 `/output`）下的同名文件。脚本会自动创建输出目录并覆盖已有的同名文件。失败时向标准错误输出原因，退出码为 1。

## 本地验证

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POSTS.json out/POSTS.json
```

`cmp` 退出码为 0 表示两个文件逐字节一致。
