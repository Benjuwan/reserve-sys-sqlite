## Reserve-Sys-SQLite
[reserve-sys](https://github.com/Benjuwan/reserve-sys)リポジトリの派生ver（`prisma`×`SQLite`）    
任意の部屋数を用意するとともに、各部屋ごとの予約を視覚的に把握及び管理・編集できる「会議室予約システムUI」です。  
`prisma`×`SQLite`で予約内容をビルトインのデータベースに保存・管理する仕様にしています。  

- `src/types/rooms-atom.ts`  
部屋数と予約可能時間の設定ファイル

> [!NOTE]
> 近い将来 cloudflare D1 を使ったものに変更（リファクタリング）する予定

### 仕様紹介
以下の仕様に関しては[reserve-sys](https://github.com/Benjuwan/reserve-sys)リポジトリと同様です。    

- 予約内容の重複禁止  
他の方が先に予約している場合は受け付けません。
- 予約時間外は受付不可  
「`timeBlockBegin`時～`timeBlockEnd`時（※）」の時間帯で予約できます。各部屋ごとのタイムテーブルには当日分の予約内容が反映されます。  
※：`src/types/rooms-atom.ts`の`timeBlockBegin`と`timeBlockEnd`から値を取得
- 過去の予約内容は随時削除  当日以前の過去予約内容は削除（※）されます。  
※：`src/components/schedule/calendar/hooks/useRemovePastSchedule.ts`での`deleteReservation`処理にて実行

#### 予約方法
<img width="948" alt="スケジュール欄の日付にあるアイコンをクリック" src="https://github.com/user-attachments/assets/38353bee-9797-4b3d-a228-70ec86d01b84" />

- スケジュール欄の日付にあるアイコンをクリック

---
<img width="916" alt="表示されたフォーム内の所定項目を選択及び入力" src="https://github.com/user-attachments/assets/8401cc6b-8379-4afb-beff-29a13f8857c2" />

- 表示されたフォーム内の所定項目を選択及び入力

---
<img width="817" alt="登録完了" src="https://github.com/user-attachments/assets/50cf9e66-6519-453a-b325-f67e5a7c4e7a" />

- 登録完了

#### 予約内容の変更
<img width="816" alt="スケジュール欄の日付にある編集したいタスクをクリックすると上記画面が表示される" src="https://github.com/user-attachments/assets/fb824b3a-98a1-49f4-bc5c-b3149d2e20b3" />

- スケジュール欄の日付にある**編集したいタスクをクリック**すると上記画面が表示される

---
<img width="802" alt="表示されたフォーム内の所定項目を選択及び入力（編集）" src="https://github.com/user-attachments/assets/b91c0144-22fe-45de-b387-3ab4702c635a" />

- 表示されたフォーム内の所定項目を選択及び入力（編集）

---
<img width="804" alt="06" src="https://github.com/user-attachments/assets/426a007f-560b-4792-a674-fe07986a98c2" />

- 編集完了

---

## 技術構成
- @eslint-react/eslint-plugin@5.30.10
- @eslint/js@10.0.1
- @next/eslint-plugin-next@16.5.3
- @prisma/adapter-better-sqlite3@7.10.1
- @prisma/client@7.10.1
- @types/node@26.6.12
- @types/react-dom@19.3.0
- @types/react@19.3.4
- @types/uuid@10.0.0
- eslint-plugin-react-hooks@7.1.1
- eslint@10.17.0
- globals@17.15.1
- jotai@3.1.1
- next@16.5.3
- prisma@7.10.1
- react-dom@19.3.1
- react@19.3.1
- typescript-eslint@8.77.0
- typescript@6.0.3
- uuid@14.0.3

### overrides 設定について
- `postcss`: `^8.5.18`
- `@prisma/config`: `{ "effect": "^3.22.1" }`（`@prisma/config@7.10.1` がピン留めする `effect@3.20.0` の ReDoS 脆弱性 GHSA-7589-6fvf-x4pw 解消のため 3.x 系修正版へ上書き適用。親パッケージである `@prisma/config` が `effect@3.22.1` 以降に追従した段階で削除予定）
- `mysql2`: `^3.24.5`（Prisma CLI 内部の間接依存における脆弱性 GHSA-3f6p-5ww8-9rcr 解消のため適用。親パッケージである Prisma が mysql2 3.24.x 以降に追従した段階で削除予定）

---

> [!NOTE]
> - `npm audit`で定期的に脆弱性のチェックを行う
> - `npm update`で定期的に（互換性を維持した）更新を行う
>   - `^`（キャレット：「指定されたバージョンからメジャーバージョンを変更しない範囲で最新のバージョンまでを許容」する機能を示す記号）が付いていても油断せず定期的にチェックする  例：`"next": "^14.2.12"`の場合、14.2.12以上 15.0.0未満のバージョンが許容される
> - `npm outdated`で表示される`Current`と`Wanted`の内容が等しいのが望ましい
> - 特定ライブラリを最新にするには`npm install ライブラリ名@latest`コマンドを実行する

### アップデートや更新後に読み込みエラーが発生する場合は以下を実施
`npm audit fix`または`npm update`後にエラーが発生してサイトが表示されない場合は`npx prisma generate`を実施する。
```bash
# Prismaクライアントを更新してスキーマを反映
npx prisma generate
```

## セットアップ（起動）に必要な作業
- `.env.local`を用意
```bash
# NEXT_PUBLIC を前置した環境変数はクライアントサイドに露出する 
NEXT_PUBLIC_API_URL=http://localhost:3000/
```

- `npm install`時に以下のような警告が出た場合、使用中の npm の ver仕様によって未承認の依存パッケージのスクリプトをブロックしている。パッケージ名やバージョンは環境により異なる。
```text
npm warn install-scripts 4 packages had install scripts blocked because they are not covered by allowScripts:
npm warn install-scripts   prisma@7.10.0 (preinstall: node scripts/preinstall-entry.js)
npm warn install-scripts   better-sqlite3@12.11.1 (install: prebuild-install || node-gyp rebuild --release)
npm warn install-scripts   unrs-resolver@1.12.2 (postinstall: node postinstall.js)
npm warn install-scripts   @prisma/engines@7.10.0 (postinstall: node scripts/postinstall.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
```
警告に表示されたパッケージのうち、以下のPrisma関連パッケージを承認して`better-sqlite3`を再ビルドする
```bash
npm install-scripts approve better-sqlite3 prisma @prisma/engines
npm rebuild better-sqlite3
```

- `Prisma`クライアントを更新してスキーマを反映（`npx prisma generate`を実行）
```bash
# 1. Prisma migration を実行してテーブルを作成
npx prisma migrate dev --name init

# 2. または、マイグレーションを実行せずに同期だけさせる
npx prisma db push

# 3. Prisma Clientを再生成
npx prisma generate
```

## 備考
- `prisma studio`  
`GUI`でテーブル操作できる機能
```bash
# npx prisma studio で起動
npx prisma studio
```

- `prisma`のアップデートコマンド  
```bash
npm i --save-dev prisma@latest
npm i @prisma/client@latest 
```

## Prisma × SQLite の設定（初期セットアップ）方法
- [Prisma × SQLite | memo.md](./memo.md#prisma--sqlite)
- [Prismaの設定 | Next.js（v15）× Prisma × SQLite で会議室予約システムを作ってみた](https://qiita.com/benjuwan/items/c4341ca41758b076a385#prisma%E3%81%AE%E8%A8%AD%E5%AE%9A)

## データベースの仕様（テーブル）更新
登録内容を変更したい場合、以下フローを実行する必要がある。
- `prisma/schema.prisma`  
`model`オブジェクトの内容を編集（登録内容を追加・削除）
- `prisma/schema.prisma`の`model`オブジェクト編集後、以下のコマンドをターミナルに打つ
```bash
# マイグレーションファイルを作成し、データベースに変更を適用
npx prisma migrate dev --name what_you_changed # --name 以降は任意の命名

# Prismaクライアントを更新して新しいスキーマを反映
npx prisma generate
```

> [!NOTE]
> - `prisma/dev.db-journal`  
> `dev.db-journal`という設定中のデータベース（今回は`SQLite`）の内部処理用ファイルが自動的に生成・削除されるが無視して構わない。  
> `dev.db-journal`は`SQLite`が自動的に管理する`SQLite`のトランザクションログファイルで、データベース操作の一時的な記録を保持している。

### その他の更新・修正が必要なファイル
※以下の更新・修正は本リポジトリにおいてのみ適用されるもので一般的なものではありません。
- `src/app/components/schedule/todoItems/ts/todoItemType.ts`  
登録内容の型情報を編集
- `src/app/components/schedule/todoItems/TodoForm.tsx`
    - `todoItems`ステートの初期値である`initTodoItems`オブジェクトを編集（オブジェクトに当該登録内容であるプロパティ・キーを追加・削除）
    - （変更した）当該登録内容に関する入力フォームを（`src/app/components/schedule/todoItems/utils`配下に）用意または調整
- `src/app/api/reservations/`配下の`Route Handlers`の登録内容を編集  
（※[前述の`prisma`データベース更新フロー](#データベースの仕様テーブル更新)が済んでいないと進まないので注意）
    - `POST`, `PUT`に関する`data`オブジェクト内を編集（例：プロパティ・キーの追加など）  
    ※`data`オブジェクト編集後に型エラーが表示される場合は一旦`VSCode`を閉じてみる
