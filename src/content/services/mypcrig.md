---
title: mypcrig
category: PC・GPU 選びのメディア
order: 6
kind: project
---

# mypcrig — PC・GPU 選びのメディア

## 概要

AI 開発、ゲーム、ノート PC、Mac、パーツなど用途ごとに、PC と GPU の選び方を載せるメディア。無料で読める。

2026年5月に「mypcrig.com」として公開し、記事は日本語で337本（2027年1月1日時点）。人が決めるのは編集の方針と公開後の確かめだけで、ほかの手順は AI に任せている。

## 使い方

用途（AI 開発、ゲーム、ノート PC、Mac、デスクトップ、パーツ）から記事を選ぶか、用途と予算を答えて構成の候補を出す診断を使う。ブラウザで動くローカル LLM の速度の計測ツールもある。

## 対象

ローカル LLM を動かす PC や、ゲーム用の PC・ノート PC を、予算の中で選びたい人

## 特徴

- 検索で表示はあるのに順位が低い語を拾って、次に書く記事を決めている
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
