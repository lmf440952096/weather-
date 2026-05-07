# 天气预报查询项目使用文档

这是一个基于 React + TypeScript + Vite + Tailwind CSS 的天气预报查询应用，支持城市天气查询、当前位置天气、未来多日预报和常用城市收藏。

## 功能说明

- 城市查询：输入城市名称，查询当前天气。
- 定位天气：使用浏览器定位权限，查询当前位置天气。
- 未来预报：展示未来多日天气趋势。
- 城市收藏：收藏常用城市，支持快速再次查询。
- 本地缓存：天气数据会在本地短期缓存，减少重复请求。
- 异常提示：处理 API Key 缺失、城市不存在、定位失败、接口失败等场景。

## 环境要求

- Node.js 18 或更高版本
- npm
- OpenWeatherMap API Key

## 安装依赖

在项目根目录执行：

```bash
npm install
```

## 配置 API Key

项目使用 OpenWeatherMap API。先复制环境变量示例文件：

```bash
copy .env.example .env
```

然后编辑 `.env`：

```env
VITE_OPENWEATHER_API_KEY=你的_OpenWeatherMap_API_Key
```

注意：Vite 前端环境变量必须以 `VITE_` 开头，否则浏览器端无法读取。

## 启动开发服务

默认启动：

```bash
npm run dev
```

如果本机已有其他 Vite 项目占用 `5173` 端口，可以指定一个新端口：

```bash
npm run dev -- --host 127.0.0.1 --port 5280 --strictPort
```

启动后访问：

```text
http://127.0.0.1:5280/
```

## 构建生产版本

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

## 本地预览生产构建

```bash
npm run preview
```

## 代码检查

```bash
npm run lint
```

## 项目结构

```text
src/
  api/
    weather.ts              # OpenWeatherMap API 请求封装
  components/
    FavoriteCity/           # 收藏城市组件
    ForecastList/           # 未来预报列表组件
    Search/                 # 搜索和定位入口
    WeatherCard/            # 当前天气卡片
  context/
    WeatherProvider.tsx     # 收藏城市全局状态
    weather-context.ts      # Context 类型和实例
  hooks/
    useLocation.ts          # 浏览器定位 Hook
    useWeather.ts           # 天气查询 Hook
    useWeatherContext.ts    # 天气 Context Hook
  types/
    weather.ts              # 天气数据类型定义
  utils/
    format.ts               # 日期、温度、风速等格式化工具
  App.tsx                   # 应用主页面
  main.tsx                  # React 入口
  index.css                 # Tailwind 和全局样式
```

## 使用流程

1. 配置 `.env` 中的 `VITE_OPENWEATHER_API_KEY`。
2. 执行 `npm run dev` 启动项目。
3. 在页面输入城市名称，例如 `Shanghai`、`Beijing`。
4. 点击查询按钮查看当前天气和未来预报。
5. 点击定位按钮，允许浏览器定位后查看当前位置天气。
6. 在天气卡片中点击收藏城市，之后可从收藏区域快速查询。

## 常见问题

### 打开的页面是之前的项目

说明默认端口已经被其他项目占用。请使用独立端口启动：

```bash
npm run dev -- --host 127.0.0.1 --port 5280 --strictPort
```

然后访问 `http://127.0.0.1:5280/`。

### 页面提示 API Key 未配置

检查项目根目录是否存在 `.env` 文件，并确认内容为：

```env
VITE_OPENWEATHER_API_KEY=你的_OpenWeatherMap_API_Key
```

修改 `.env` 后需要重启开发服务。

### 城市查询失败

可以尝试使用英文城市名，例如：

- `Shanghai`
- `Beijing`
- `Guangzhou`
- `Shenzhen`

如果仍然失败，检查网络连接和 OpenWeatherMap API Key 是否有效。

### 定位失败

定位功能依赖浏览器权限和系统定位服务。请确认：

- 浏览器允许当前站点访问定位。
- 系统定位服务已开启。
- 当前页面通过 `localhost` 或 `127.0.0.1` 访问。

## 交付检查

交付前建议执行：

```bash
npm run lint
npm run build
```

两个命令都通过后，说明代码检查和生产构建均正常。
