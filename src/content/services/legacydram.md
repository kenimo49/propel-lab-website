---
title: legacydram
category: AI駆動キュレーションメディア
order: 7
kind: project
---

# legacydram — ウイスキーを人物から読むメディア

## 概要

ウイスキーの銘柄を、蒸留所をつくった人・ブレンダー・所有者の決断から読み解くメディア。無料で読める。

2026年5月に「legacydram.com」として公開。記事は日本語91本・英語93本（2027年1月1日時点）。記事の企画、執筆、公開は、AI（Claude Code と社内の運用の仕組み）が回している。

## 使い方

人物（People）・つくり方（Craft）・飲み比べ（Tasting）の3つから記事を選ぶ。飲み比べの記事にも、その味を決めた人とつくり方の話を入れている。

## 対象

銘柄の名前だけでなく、その味ができた理由まで知りたいウイスキー好き

## 特徴

- 2026年12月に公開した記事は6本（英語4本・日本語2本）
- 広告の文句、「ベスト◯選」の並べ記事、提供記事は載せない
- Amazon へのリンクはあるが、アソシエイトのタグはまだ付けていない

## 技術スタック

- LLMエージェント（Claude Code + harness-ops）
- context-forge人物・銘柄ナレッジDB（決断者の経歴・蒸留所の意思決定履歴）
- Astro v6 + Tailwind v4 + GitHub Pages（コンテンツ基盤）
- EN（一次）/ JA バイリンガル + hreflang
- Amazonアソシエイト（アフィリエイト自動化）

## 実績サイト

- [legacydram.com](https://legacydram.com/)
