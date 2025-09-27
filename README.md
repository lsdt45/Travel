# 昆明旅游计划网站

这是一个使用React、TypeScript和Vite构建的单页应用，展示昆明四日游的详细计划。

## 项目结构

- `src/` - 前端源代码
- `api/` - 后端API代码
- `public/` - 静态资源
- `dist/` - 构建后的生产文件

## 开发

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
# 启动前端和后端开发服务器
npm run dev

# 仅启动前端开发服务器
npm run client:dev

# 仅启动后端开发服务器
npm run server:dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 部署

### Vercel部署

项目已包含`vercel.json`配置文件，可直接导入Vercel进行部署。

### 其他托管服务

请参考`DEPLOYMENT.md`文件获取其他托管服务的配置说明。

## 路由配置

本项目使用React Router进行路由管理，已配置通配符路由处理404页面，确保SPA应用在各种托管环境下正常工作。

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React Icons