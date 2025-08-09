# Monorepo 项目使用指南

## 项目介绍
这是一个使用 pnpm + monorepo + changeset 技术栈构建的 npm 包项目，包含三个核心包：core、utils 和 web。每个包都有特定的功能，并使用 rollup 进行打包。

## 技术栈说明

### pnpm
pnpm 是一个快速、节省磁盘空间的包管理器。它使用硬链接和符号链接来避免重复安装依赖，同时支持 monorepo 工作流。

### monorepo
monorepo 是一种项目管理方式，将多个相关的项目放在同一个代码仓库中。这样可以共享代码、统一构建流程和依赖管理。

### changeset
changeset 是一个用于管理版本和变更日志的工具。它可以帮助我们跟踪各个包的变更，并自动生成变更日志和更新版本号。

### rollup
rollup 是一个 JavaScript 模块打包器，专注于生成更小、更高效的代码。它使用 ES 模块语法，支持 tree-shaking，可以移除未使用的代码。

## 各个包的作用

### core 包
core 包包含项目的核心功能。
- `add(a: number, b: number): number`: 加法函数
- `multiply(a: number, b: number): number`: 乘法函数

### utils 包
utils 包包含一些实用工具函数。
- `formatNumber(num: number): string`: 格式化数字
- `isEmpty(value: any): boolean`: 检查值是否为空

### web 包
web 包包含 Web 相关组件，依赖于 core 和 utils 包。
- `Calculator` 类: 提供加法和乘法的格式化计算功能
  - `addAndFormat(a: number, b: number): string`: 加法计算并格式化结果
  - `multiplyAndFormat(a: number, b: number): string`: 乘法计算并格式化结果

## 为什么选择 rollup
1. **更小的包体积**：rollup 支持 tree-shaking，可以移除未使用的代码，生成更小的包。
2. **更高效的代码**：rollup 生成的代码更简洁，执行效率更高。
3. **支持 ES 模块**：rollup 原生支持 ES 模块，符合现代 JavaScript 的发展方向。
4. **易于配置**：rollup 的配置文件简洁明了，易于理解和维护。
5. **适合库开发**：对于 npm 包和库的开发，rollup 是一个理想的选择。

## 发布步骤

1. **安装依赖**
   ```bash
   pnpm install
   ```

2. **构建所有包**
   ```bash
   pnpm run build -r
   ```

3. **创建变更集**
   ```bash
   pnpm changeset
   ```
   按照提示选择要更新的包和更新类型（patch、minor、major）。

4. **应用变更集**
   ```bash
   pnpm changeset version
   ```
   这会更新包的版本号并生成变更日志。

5. **发布包**
   ```bash
   pnpm publish -r --access public
   ```
   这会发布所有更新过的包到 npm。

## 开发命令

- 安装依赖: `pnpm install`
- 构建所有包: `pnpm run build -r`
- 构建单个包: `pnpm run build --filter @monore/core`
- 创建变更集: `pnpm changeset`
- 更新版本: `pnpm changeset version`
- 发布包: `pnpm publish -r --access public`