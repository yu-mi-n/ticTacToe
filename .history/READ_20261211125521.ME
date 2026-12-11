# Tic-Tac-Toe（三目並べ）アプリ

React（TypeScript）と Spring Boot（Java）でフロントとバックを分けた構成で実装した三目並べ（Tic-Tac-Toe）Webアプリケーション（練習用）。  
単なるゲーム動作の実現だけでなく、**「UI描画とビジネスロジックの責任分離」「型安全なAPI通信」「サーバー側でのデータ整合性・排他制御」「統一されたエラーハンドリング」**といった、実務のWeb開発で求められる設計を取り入れ。

---

## 1. アーキテクチャ

フロントエンドとバックエンドの責務を明確に切り分け、REST API（JSON）を介して通信。

| 領域 | 担当技術 | 主な責務 |
| :--- | :--- | :--- |
| **フロントエンド** | React / TypeScript | ・盤面や手番、勝敗ステータスの画面描画<br>・ユーザー操作の受付と二重送信（連打）防止<br>・`fetch` を用いた非同期API通信とエラー表示 |
| **バックエンド** | Java / Spring Boot | ・盤面状態・手番・勝敗判定のゲームロジック管理<br>・不正な着手（埋まっているマスや決着後の操作）のバリデーション<br>・同時リクエストに対する排他制御・整合性の担保<br>・`@RestControllerAdvice` による統一エラーJSONの返却 |

---

## 2. 使用技術スタック

### Frontend
* **言語**: TypeScript
* **ライブラリ / ビルドツール**: React, Vite
* **通信**: Fetch API（カスタムクライアント・環境変数によるエンドポイント管理）
* **スタイリング**: CSS（コンポーネント単位でのスタイル分離）

### Backend
* **言語**: Java 21（または Java 17+）
* **フレームワーク**: Spring Boot 3.x（Spring Web）
* **データ表現**: Java `record`（不変なDTOによるレスポンス定義）
* **ビルドツール**: Gradle

---

## 3. ディレクトリ構成

```text
tic-tac-toe/
├── frontend/                     # React (TypeScript) アプリケーション
│   ├── src/
│   │   ├── components/           # Square, Board, Reset などのUIコンポーネント
│   │   ├── lib/                  # 共通APIクライアント・エラー型定義
│   │   ├── types/                # GameState などの型定義
│   │   ├── App.tsx               # 画面全体の状態管理・通信呼び出し
│   │   └── main.tsx              # エントリーポイント
│   ├── .env.example              # 環境変数テンプレート
│   └── package.json
│
└── backend/                      # Spring Boot (Java) アプリケーション
    ├── src/main/java/com/example/tictactoe/
    │   ├── common/
    │   │   └── error/            # 統一エラーハンドリング基盤 (ErrorResponse, GlobalExceptionHandler)
    │   ├── config/               # CORS設定
    │   ├── controller/           # REST API エンドポイント (/api/game)
    │   ├── dto/                  # リクエスト・レスポンス用 record クラス
    │   └── service/              # ゲーム進行・勝敗判定・排他制御ロジック
    ├── src/main/resources/
    │   └── application.properties
    └── build.gradle