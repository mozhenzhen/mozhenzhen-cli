# 参与贡献 / Contributing

欢迎为 **模真真（Mozhenzhen）** 官方命令行验真工具 `mozhenzhen-cli` 贡献代码与文档！

## 设计原则 / Engineering Principles

1. **零外部依赖**：仅使用 Node.js ≥ 18 内置模块（如原生 `fetch`、`node:fs`、`node:readline/promises`、`node:test`），不引入第三方运行期依赖，确保源码轻量可审计。
2. **安全与隐私优先**：
   - 任何本机配置读取必须显式触发、过滤占位符，并在发送前展示脱敏预览与 `[y/N]` 确认。未指定模型时，查询列表和发起验真分别确认。提示真实调用费用，默认取消，非交互环境未传 `--yes` 时禁止发送。
   - 严禁将 API Key 写入磁盘、临时文件、日志或测试用例的真实凭据。
   - 保持与模真真免密钥只读 MCP（`mozhenzhen-skill`）的严格隔离。
3. **品牌与验真口径**：
   - 中文使用「模真真」，英文使用 `Mozhenzhen`；产品文案统一使用「中转服务商」或「中转站」。
   - 验真表述遵循「多轮独立采样」「官方基准样本」「身份不符」「无法判断」，不对底层型号作无依据猜测。

## 本地开发与测试 / Local Development & Testing

```bash
git clone https://github.com/mozhenzhen/mozhenzhen-cli.git
cd mozhenzhen-cli
node bin/mzz.mjs --help
npm test
```

提交 Pull Request 前请确保：

- `npm test` 在 Node.js ≥ 18 下全部通过。
- 新增功能或解析逻辑配有对应单元测试（`test/cli.test.mjs`）。
- 文档改动同步保持链接有效与脱敏规范。
