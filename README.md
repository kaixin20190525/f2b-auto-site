# Static Website Package

这个文件夹是一个可直接上传 GitHub 和 Cloudflare Pages 的纯静态网站项目。

## 文件结构

```text
/
  index.html
  style.css
  script.js
  assets/
```

## 本地预览

直接双击打开：

```text
index.html
```

不需要 Node.js、不需要 Vite、不需要本地服务器。

## ZIP 打包说明

请压缩以下文件和文件夹：

```text
index.html
style.css
script.js
assets/
```

压缩时不要多包一层父级目录。ZIP 打开后第一层应该直接看到：

```text
index.html
style.css
script.js
assets/
```

## GitHub 手动拖拽上传

1. 打开 GitHub
2. 新建仓库，例如：

```text
f2b-auto-site
```

3. 进入仓库页面
4. 点击 `Add file`
5. 点击 `Upload files`
6. 拖入以下内容：

```text
index.html
style.css
script.js
assets/
```

7. Commit message 填写：

```text
init f2b auto site
```

8. 点击 `Commit changes`

## Cloudflare Pages 自动部署说明

1. 打开 Cloudflare Dashboard
2. 进入 `Workers & Pages`
3. 点击 `Create application`
4. 选择 `Pages`
5. 选择 `Connect to Git`
6. 选择 GitHub 仓库：

```text
f2b-auto-site
```

7. 配置：

```text
Framework preset: None
Build command: 留空
Build output directory: /
```

8. 点击 `Save and Deploy`

## 绑定 f2b.world

部署完成后：

1. 进入 Cloudflare Pages 项目
2. 点击 `Custom domains`
3. 点击 `Set up a custom domain`
4. 输入：

```text
f2b.world
```

5. 按 Cloudflare 提示完成 DNS 配置

之后 GitHub 仓库每次更新，Cloudflare Pages 会自动重新部署。

## 生成目标

```text
生成网站 → 下载 ZIP → 上传 GitHub → Cloudflare Pages 自动部署 → f2b.world 上线
```
