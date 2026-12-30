<p align="center">
  <a href="https://nestjs.com/" target="_blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# qyy-code-lego NestJS Boilerplate

团队 NestJS 技术栈的公共库与模板工程（Monorepo）。它提供统一的请求处理、认证权限、配置、缓存、消息队列、文件管理等基础能力，以及配套的开发规范和 AI Skill。

**📖 文档站：<https://qyy-code-lego.github.io/nestjs-stack/>**

## 文档导航

开发规范和使用指南以文档站为入口，支持全文搜索。

| 我想…… | 看这里 |
| :-- | :-- |
| 第一次接触，先跑起来 | [快速上手](https://qyy-code-lego.github.io/nestjs-stack/guide/quickstart) |
| 在本仓库新增一个应用 | [新建工程](https://qyy-code-lego.github.io/nestjs-stack/guide/create-project) |
| 把公共能力接入已有工程 | [改造现有工程](https://qyy-code-lego.github.io/nestjs-stack/guide/transform-existing) |
| 查某个能力在哪个模块 | [模块速查](https://qyy-code-lego.github.io/nestjs-stack/guide/module-cheatsheet) |
| 了解工程结构和请求链路 | [工程结构](https://qyy-code-lego.github.io/nestjs-stack/specs/architecture) · [请求生命周期](https://qyy-code-lego.github.io/nestjs-stack/specs/request-lifecycle) |
| 写接口 | [DTO 校验](https://qyy-code-lego.github.io/nestjs-stack/specs/dto-validation) · [RESTful 风格](https://qyy-code-lego.github.io/nestjs-stack/specs/restful-style) · [响应与异常](https://qyy-code-lego.github.io/nestjs-stack/specs/response-error) · [身份与权限](https://qyy-code-lego.github.io/nestjs-stack/specs/auth-permission) |
| 写业务和数据层 | [模块组织](https://qyy-code-lego.github.io/nestjs-stack/specs/module-organization) · [Service 范式](https://qyy-code-lego.github.io/nestjs-stack/specs/service-paradigm) · [实体基类](https://qyy-code-lego.github.io/nestjs-stack/specs/entity-base) · [查询设计](https://qyy-code-lego.github.io/nestjs-stack/specs/sql-query) |
| 让 AI 按规范写代码 | [Skill 库](https://qyy-code-lego.github.io/nestjs-stack/skills/) · [Agent 接入说明](https://qyy-code-lego.github.io/nestjs-stack/agent/) |

仓库内的专题文档：

- [项目架构介绍](docs/development/intro.md)、[开发规范指南](docs/development/guide-line.md)
- [健康检查](docs/development/health-check.md)、[日志落盘](docs/development/log-file.md)、[请求日志](docs/development/request-log.md)
- [OSS 上传](docs/development/oss-upload.md)、[OSS Web SDK](libs/web/README.md)

## 工程结构

```text
apps/
  playground/    示例应用，含 Kafka、RabbitMQ、BullMQ 演示
libs/
  core/          通用技术组件：缓存、认证、MQ、日志、健康检查等
  common/        通用业务能力：Guard、共享服务、配置加载等
  entities/      数据库实体与 DDL
  web/           浏览器端 OSS 上传 SDK
skills/          AI Skill 源文件与安装脚本
docs/            开发文档
env/             各应用的环境变量模板
```

`libs/` 通过路径别名 `@qyy-code-lego/nestjs/{core,common,entities,web}` 引用。

## 快速开始

需要先准备 Node.js、pnpm、PostgreSQL、Redis 和 Kafka，缺少任何一个 playground 都无法启动。RabbitMQ 只用于消息演示，连不上时会持续重试，不影响 HTTP 服务。

```bash
# 1. 安装依赖
pnpm install

# 2. 创建环境配置，并按本地环境修改数据库、Redis、Kafka 等连接信息
cp env/playground.env.example env/playground.env

# 3. 启动示例应用（监听文件变化）
pnpm dev:play
```

按模板配置，应用监听 `http://localhost:2400`，端口由 `PORT` 控制。直接访问返回 401“缺少令牌”，说明服务已正常启动。建表语句在 [`libs/entities/DDL`](libs/entities/DDL)。

### 调试

`pnpm dev:play` 会在 9232 端口开启调试：

- VS Code：运行仓库自带的 `Debug Attach Playground` 配置
- Chrome：打开 `chrome://inspect`，在 Configure 中添加 `localhost:9232`

## 常用命令

| 命令 | 说明 |
| :-- | :-- |
| `pnpm dev:play` | 启动 playground，监听文件变化并开启调试 |
| `pnpm build` | 编译 Web SDK 和 playground |
| `pnpm test` | 运行单元测试 |
| `pnpm lint` | 运行 ESLint 并自动修复 |
| `pnpm format` | 用 Prettier 格式化代码 |
| `pnpm skills:list` | 列出所有 Skill |
| `pnpm skills:validate` | 校验 Skill 格式与索引 |

## 在 AI 工具中使用

**安装 Skill：** 在业务工程根目录执行，路径换成本仓库在该工程中的实际位置。

```bash
node <本仓库路径>/skills/bin/install-skills.mjs --target=claude-code
```

`--target` 可选 `claude-code`、`copilot`、`gemini`、`codex`、`trae` 或 `all`，详见 [Skill 说明](skills/README.md)。

**在线检索：** 不安装 Skill 时，可以让 Agent 从 [llms.txt](https://qyy-code-lego.github.io/nestjs-stack/llms.txt) 开始，再通过 [agent/index.json](https://qyy-code-lego.github.io/nestjs-stack/agent/index.json) 找到对应规范的原文。
