# お天気アプリ

都市名の検索や現在地から、現在の天気（気温・天候・湿度・風速）を確認できる Web アプリです。React + TypeScript で、非同期データ処理と型安全な状態設計、アクセシビリティを重視して実装しました。

## デモ

**公開URL**: https://react-weather-app-kappa-neon.vercel.app/

![お天気アプリのスクリーンショット](./docs/screenshot.png)

## 使用技術

- **言語 / フレームワーク**: TypeScript, React 19
- **ビルド**: Vite
- **データ取得**: TanStack Query（手書き実装からの置き換え）
- **バリデーション**: Zod v4（API・localStorage の境界検証）
- **スタイリング**: Tailwind CSS v4
- **アイコン**: lucide-react
- **API**: [Open-Meteo](https://open-meteo.com/)（Forecast API / Geocoding API・APIキー不要）
- **Lint**: ESLint

## 主な機能

- 都市名による天気検索（Geocoding API で座標に変換して取得）
- 現在地の天気表示（Geolocation API）
- お気に入り都市の保存・呼び出し・削除（localStorage に永続化）
- 通信状態（読み込み中 / 成功 / エラー）の明示的な表示
- WMO 天気コードのラベル・アイコン変換

## 技術的なこだわり

このアプリでは「動くものを作る」だけでなく、**なぜその設計にしたか**を意識して実装しました。

### 1. 型による安全な状態管理（discriminated union）

通信状態を `idle / loading / success / error` の discriminated union で表現し、「loading なのに data がある」といった**ありえない状態の組み合わせを型レベルで排除**しました。`status` を判別子にすることで、各分岐内で TypeScript が型を正しく絞り込み、その状態にしか存在しないプロパティにのみ安全にアクセスできます。

### 2. 実行時の境界検証（Zod）

TypeScript の型はコンパイル時に消えるため、**外部 API や localStorage では型注釈だけでは不十分**です。そこで Zod の `safeParse` を使い、データの入口でランタイム検証を行いました。これにより、API が仕様変更したりデータが破損していても、UI の奥で予期しない `undefined` になる前に検知できます。型（`z.infer`）と検証を同じスキーマから導出することで、型と検証ロジックの二重管理も防いでいます。

### 3. データ取得ロジックの手書き → TanStack Query への置き換え

状態管理・データ取得・競合状態の制御を、まず `useState` + `useEffect` + `AbortController` で**手書きして仕組みを理解した上で**、TanStack Query に置き換えました。

- **手書き版**（`src/hooks/useWeather.manual.ts` に学習記録として保存）: 状態遷移・取得トリガー・古いリクエストのキャンセルをすべて自前で実装
- **ライブラリ版**（現行）: `useQuery` に置き換え、キャッシュ・自動リトライ・自動的なリクエストキャンセル・`staleTime` によるチューニングを獲得。状態管理コードを大幅に削減

「ライブラリを使える」だけでなく、**なぜライブラリを使うのかを、手書きとの比較を通して理解している**ことを重視しました。

### 4. アクセシビリティ

- `aria-live="polite"` による動的な検索結果の読み上げ通知
- `role="alert"` によるエラーの即時通知
- キーボードのみで完結する操作

スクリーンリーダー（NVDA / Windows ナレーター）で実際に動作を検証しました。

## 学んだこと・今後の改善点

**学んだこと**

- 「型は実行時を保証しない」ことを踏まえた、ランタイム検証の重要性
- 非同期処理特有の競合状態と、その制御手法
- ライブラリを導入する前に、まず仕組みを手書きで理解することの価値

**今後の改善点**

- 数日分の天気予報表示（Open-Meteo の `daily` パラメータを利用）
- ユニットテストの追加（Vitest / React Testing Library）
- ローディング時のスケルトン UI
- 日本語での都市名検索への対応：
  現状、Open-Meteo の Geocoding API は英語・ローマ字入力（例: "Tokyo"）には対応しているが、日本語入力（例: "東京"）ではヒットしにくい。
  日本語→英語の変換を挟むか、日本語に強い別の Geocoding サービスへの切り替え、または複数候補から選べる検索候補UIの追加を検討したい。

## セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/maple-mind/react-weather-app.git
cd react-weather-app

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

## ディレクトリ構成

```
src/
  api/         外部APIとの通信（weather.ts / geocoding.ts）
  schemas/     Zod スキーマと型定義
  types/       状態を表す型（WeatherState など）
  hooks/       カスタムフック（useWeather / useFavorites）
  lib/         純粋なロジック・ヘルパー（weatherCode / favorites / getCurrentPosition）
  components/  UI コンポーネント（WeatherCard / SearchForm）
  App.tsx
```