# kiyo-janken-hokkaido

## ビルド環境構築手順

### NPMインストール

https://nodejs.org/ja/download

バージョンを確認

```shell
node -v
npm -v
```

### PHPインストール

https://www.php.net/downloads.php

バージョンを確認

```shell
php -v
```

### Composerインストール

https://getcomposer.org/download/

バージョンを確認

```shell
composer -V
```

### Composerパッケージインストール

```shell
composer install
```

### NPMパッケージインストール

```shell
npm ci
```

### 開発環境のテーマフォルダの指定

- .env.exampleを参考に、.envファイルを作成し、パラメーターを変更

### ビルド/デプロイ

開発ビルド・デプロイ

```shell
npm run build:dev
```

ウォッチ（開発ビルド）

```shell
npm run dev
```

本番ビルド・デプロイ

```shell
npm run build
```

ウォッチ（本番ビルド）

```shell
npm run watch:prod
```
