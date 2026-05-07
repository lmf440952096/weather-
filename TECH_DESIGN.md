# 天气预报项目 技术设计

## 1. 技术栈
- 框架：React + TypeScript + Vite
- 样式：Tailwind CSS
- 数据源：OpenWeatherMap API
- 状态管理：React Context + Hooks
- 本地存储：LocalStorage
- 请求：fetch / axios

## 2. 项目目录结构
weather-forecast/
├── public/
├── src/
│   ├── api/              # API 请求封装
│   │   └── weather.ts
│   ├── components/       # 业务组件
│   │   ├── Search/
│   │   ├── WeatherCard/
│   │   ├── ForecastList/
│   │   └── FavoriteCity/
│   ├── hooks/            # 自定义 Hooks
│   │   ├── useLocation.ts
│   │   └── useWeather.ts
│   ├── types/            # TS 类型定义
│   │   └── weather.ts
│   ├── utils/            # 工具函数
│   │   └── format.ts
│   ├── context/          # 全局状态
│   │   └── WeatherContext.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env                  # API Key
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js

## 3. 模块设计
- API 模块：当前天气、预报、经纬度天气
- 组件：搜索、天气卡片、预报列表、收藏城市
- Hooks：定位、天气数据请求
- 类型：天气接口类型定义

## 4. 异常处理
- 请求失败提示
- 定位失败降级
- 城市无效提示
- API 异常处理

