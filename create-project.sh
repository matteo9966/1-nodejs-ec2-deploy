#!/bin/bash
npm init -y
npm install --save-dev typescript @types/node ts-node
npx tsc --init

# install hono
npm create hono@latest .
npm i -g @vercel/ncc # for building