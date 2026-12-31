#!/bin/sh
echo "============================================="
echo "欢迎使用 VanBlog 博客系统"
echo "Github: https://github.com/mereithhh/vanblog"
echo "Version(Env): ${VAN_BLOG_VERSION}"
echo "============================================="



HOSTNAME=0.0.0.0 PORT=3001 node start.js &
PORT=10000 node proxy.js
