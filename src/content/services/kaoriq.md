---
title: KaoriQ
category: AI駆動EC自動運用
order: 5
kind: project
---

# KaoriQ — 香水選びのメディア

## 概要

5問の診断で自分の香りのタイプ（シトラス・ウッディなど6つの系統）が分かり、香水の選び方・贈り方の記事を読めるメディア。無料で使える。

2026年5月に「kaoriq.com」として公開。記事は日本語287本・英語75本（2027年1月1日時点）。記事の企画、執筆、公開と、アクセスを見た次の記事の企画は、AI（Claude Code と社内の運用の仕組み）が回している。

## 使い方

診断の5問に答えると香りのタイプが出て、そのタイプに合う記事が並ぶ。記事は、選び方（ガイド）・香りの科学・香りにまつわる話の3つに分けている。

## 対象

自分に合う香水や、人に贈る香りを選びたい人

## 特徴

- 2026年12月に公開した記事は日本語で27本
- 診断の結果のページは X・LINE・Pinterest でシェアできる
- 香水の販売やアフィリエイトは、まだ置いていない

## 技術スタック

- LLMエージェント（Claude Code + harness-ops）
- Shopify Storefront / Admin API
- LLMO（Large Language Model Optimization）
- GA4 Data API（自動パフォーマンス観測）
- Astro + GitHub Pages（コンテンツ基盤）

## 実績サイト

- [kaoriq.com](https://kaoriq.com/)
