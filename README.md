# REBORN ホームページ更新ガイド

このホームページは GitHub Pages で公開する前提です。
画像は決まった場所に、決まったファイル名でアップロードすると自動で表示されます。

HTML や CSS を編集する必要はありません。

## SEOについて

このホームページには、検索エンジンやAI検索が内容を理解しやすいように、次のファイルと設定を入れています。

```text
robots.txt
sitemap.xml
llms.txt
```

公開URLは次の前提で設定しています。

```text
https://nomado2103-oss.github.io/reborn/
```

GitHubのリポジトリ名を `reborn` 以外にした場合は、`index.html`、`robots.txt`、`sitemap.xml`、`llms.txt` のURLも変更してください。

## 画像を置く場所

トップ画像:

```text
images/top-image.jpg
```

スタッフ写真:

```text
images/staff-photo.jpg
```

店舗写真:

```text
images/salon-photo.jpg
```

症例写真:

```text
images/cases/case-01.jpg
images/cases/case-02.jpg
images/cases/case-03.jpg
images/cases/case-04.jpg
images/cases/case-05.jpg
images/cases/case-06.jpg
images/cases/case-07.jpg
images/cases/case-08.jpg
images/cases/case-09.jpg
images/cases/case-10.jpg
```

Instagram表示用画像:

```text
images/instagram/post-01.jpg
images/instagram/post-02.jpg
images/instagram/post-03.jpg
```

メニュー画像:

```text
images/menu/facial.jpg
images/menu/hair-removal.jpg
images/menu/body-treatment.jpg
images/menu/body-care.jpg
images/menu/bust-care.jpg
```

## 画像の追加方法

1. GitHubでこのホームページのリポジトリを開きます。
2. `images` フォルダを開きます。
3. トップ画像、スタッフ写真、店舗写真は `images` フォルダにアップロードします。
4. 症例写真は `images` フォルダの中の `cases` フォルダにアップロードします。
5. Instagram表示用画像は `images` フォルダの中の `instagram` フォルダにアップロードします。
6. メニュー画像は `images` フォルダの中の `menu` フォルダにアップロードします。
7. ファイル名を上の一覧と同じ名前にします。
8. アップロード後、数分待ってからホームページを再読み込みします。

## 大事なルール

- ファイル名は半角英数字にしてください。
- 拡張子は `.jpg` にしてください。
- 大文字と小文字は区別されます。
- 例: `case-01.jpg` はOK、`case-1.jpg` や `Case-01.JPG` は表示されないことがあります。
- 画像がまだ入っていない場所は、自動でプレースホルダー表示になります。

## 症例写真を増やしたい場合

現在のページには `case-01.jpg` から `case-20.jpg` まで表示枠を用意しています。

11枚目以降を追加する場合は、次のように同じルールでアップロードしてください。

```text
images/cases/case-11.jpg
images/cases/case-12.jpg
images/cases/case-13.jpg
...
images/cases/case-20.jpg
```

## おすすめ画像サイズ

- トップ画像: 横長、幅 1600px 以上
- スタッフ写真: 縦長または正方形、幅 1200px 以上
- 店舗写真: 横長、幅 1600px 以上
- 症例写真: 縦長、幅 1000px 以上
- Instagram表示用画像: 正方形、幅 1000px 以上
- メニュー画像: 横長、幅 1200px 以上

画像が大きすぎるとページ表示が遅くなるため、1枚あたり 1MB から 2MB 程度までにすると扱いやすいです。
