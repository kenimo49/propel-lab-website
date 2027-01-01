---
title: mypcrig
category: AI駆動コンテンツメディア
order: 6
kind: project
---

# mypcrig — PC・GPU 選びのメディア

## 概要

AI 開発、ゲーム、ノート PC、Mac、パーツなど用途ごとに、PC と GPU の選び方を載せるメディア。無料で読める。

2026年5月に「mypcrig.com」として公開。記事は日本語で337本（2027年1月1日時点）。記事の企画、執筆、公開と、Search Console と GA4 の数字を見た次の記事の企画は、AI（Claude Code と社内の運用の仕組み）が回している。人が見るのは方針と、公開後の確かめ。

## 使い方

用途（AI 開発、ゲーム、ノート PC、Mac、デスクトップ、パーツ）から記事を選ぶか、用途と予算を答えて構成の候補を出す診断を使う。ブラウザで動くローカル LLM の速度の計測ツールもある。

## 対象

ローカル LLM を動かす PC や、ゲーム用の PC・ノート PC を、予算の中で選びたい人

## 特徴

- 2026年12月に公開した記事は24本。表示はあるのに順位が低い検索語を拾って、次に書く記事を決めている
- 提供記事は載せない。勧める基準は性能と値段だけにしている
- Amazon へのリンクにはアソシエイトのタグが付いている（広告であることを記事に書いている）

## 技術スタック

- LLMエージェント（Claude Code + harness-ops）
- GA4 Data API + Search Console API（双方向フィードバック）
- iris-lab実機ベンチマーク（自前データ差別化）
- Astro v6 + Tailwind v4 + GitHub Pages（コンテンツ基盤）
- Amazon Creators API + 楽天 OpenAPI（アフィリエイト自動化、Phase 1から）

## 実績サイト

- [mypcrig.com](https://mypcrig.com/)
