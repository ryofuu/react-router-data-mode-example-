# React Router Data Mode Example

React Router v7のデータモード（loader/action）を使用したサンプルアプリケーションです。
BrowserRouterとMemoryRouterを併用し、モーダル表示やネストルーティングを実装しています。

https://github.com/user-attachments/assets/51024d31-ee5f-4660-8878-a30465ecbb1c

## 技術スタック

- React 19
- React Router 7
- TypeScript
- Vite
- Biome (フォーマッター)

## 初期構築手順

```bash
pnpm install
pnpm dev
```

## プロジェクト構成

```
src/
├── components/       # 共通コンポーネント
│   └── Modal.tsx    # モーダルコンポーネント
├── repositories/    # データリポジトリ
│   ├── group.repository.ts
│   └── user.repository.ts
├── routes/          # ルートコンポーネント
│   ├── root.tsx
│   ├── users.tsx
│   ├── user-detail.tsx
│   ├── user-new.tsx
│   ├── settings.tsx
│   └── settings/
│       ├── groups.tsx
│       └── groups.$id.edit.tsx
├── browser-router.ts # BrowserRouterの設定
├── memory-router.ts  # MemoryRouterの設定（モーダル用）
└── main.tsx         # エントリーポイント
```

## 機能

- ユーザー一覧・詳細表示
- ユーザー作成（モーダル）
- グループ管理（設定画面）
- グループ編集（ネストモーダル）
- React RouterのLoader/Actionパターンを使用したデータ取得・更新
