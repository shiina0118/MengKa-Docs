import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function markdownFiles(...dirs) {
  const files = [];
  for (const dir of dirs) {
    for (const entry of readdirSync(join(ROOT, dir), { recursive: true })) {
      const parts = String(entry).split(/[\\/]/);
      if (parts.some((part) => part.startsWith(".") || part === "node_modules")) continue;
      const path = join(ROOT, dir, String(entry));
      if (String(entry).endsWith(".md") && statSync(path).isFile()) files.push(path);
    }
  }
  return files;
}

const PUBLIC_FILES = markdownFiles("src", "snippets");
const API_FILES = markdownFiles("src/api");

function fences(text) {
  const out = [];
  const re = /```(\w*)[^\n]*\n([\s\S]*?)```/g;
  let match;
  while ((match = re.exec(text))) out.push({ lang: match[1], body: match[2] });
  return out;
}

test("已移除的账号定位字段不再出现", () => {
  const offenders = [];
  for (const file of PUBLIC_FILES) {
    const text = readFileSync(file, "utf8");
    for (const token of ["protocol_id", "protocolId"]) {
      if (text.includes(token)) offenders.push(`${file} 含 ${token}`);
    }
  }
  assert.deepEqual(offenders, [], "protocol_id / protocolId 已被 platform 取代，公开页面不应再出现");
});

test("protocol 不再被描述为对象或协议目录锚点", () => {
  const offenders = [];
  for (const file of PUBLIC_FILES) {
    const text = readFileSync(file, "utf8");
    for (const pattern of [/\[BotProtocol\]/, /#bot-protocol/, /protocol:\s*\{/, /protocol\.(id|type|version)\b/]) {
      if (pattern.test(text)) offenders.push(`${file} 匹配 ${pattern}`);
    }
  }
  assert.deepEqual(offenders, [], "protocol 是字符串账号属性，不应再以对象形式记录");
});

test("API 请求示例同时给出 self_id 与 platform", () => {
  const offenders = [];
  for (const file of API_FILES) {
    for (const { lang, body } of fences(readFileSync(file, "utf8"))) {
      if (lang !== "json") continue;
      if (!/"action"/.test(body) || !/"params"/.test(body) || !/"self_id"/.test(body)) continue;
      if (!/"platform"/.test(body)) offenders.push(file);
    }
  }
  assert.deepEqual(offenders, [], "带 self_id 的账号 API 请求示例必须同时传入 platform");
});

test("共享片段引用路径有效", () => {
  const offenders = [];
  for (const file of PUBLIC_FILES) {
    for (const match of readFileSync(file, "utf8").matchAll(/<!--\s*@include:\s*([^\s>]+?)\s*-->/g)) {
      const target = resolve(dirname(file), match[1]);
      if (!existsSync(target)) offenders.push(`${file} -> ${match[1]}`);
    }
  }
  assert.deepEqual(offenders, [], "@include 目标必须存在");
});

test("json 代码块可解析", () => {
  const offenders = [];
  for (const file of PUBLIC_FILES) {
    for (const { lang, body } of fences(readFileSync(file, "utf8"))) {
      if (lang !== "json") continue;
      try {
        JSON.parse(body);
      } catch (error) {
        offenders.push(`${file}: ${error.message}`);
      }
    }
  }
  assert.deepEqual(offenders, [], "json 代码块必须是合法 JSON");
});
