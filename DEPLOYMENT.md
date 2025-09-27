# 部署配置说明

## Vercel部署

Vercel配置已包含在`vercel.json`文件中。

## Netlify部署

如果使用Netlify部署，请在项目根目录创建`netlify.toml`文件：

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Apache服务器

如果使用Apache服务器，请在项目根目录创建`.htaccess`文件：

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

## Nginx服务器

如果使用Nginx服务器，请使用以下配置：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 通用解决方案

无论使用哪种托管服务，关键是要确保：
1. 所有非API请求都被重定向到`index.html`
2. 静态资源（JS、CSS、图片等）能正常访问
3. API请求能正确代理到后端服务