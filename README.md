# 花のUV模様図鑑 | Flower UV Atlas

紫外線も感じる鳥には、花のどこに違いが見えるのでしょうか。12種類の花を「人の色覚」「鳥の色覚」「左右比較」「並べる」の4つの表示で見比べられるWeb図鑑です。

[図鑑を開く](https://nha6ki.github.io/flower-uv-atlas/) · [写真・カメラで試す](https://nha6ki.github.io/flower-uv-atlas/lab/camera.html)

## 表示の読み方

「鳥の色覚」では、同じ種類の花の反射UV写真や研究資料から推定した模様を、アオガラの色覚モデルを使って疑似色で示します。模様には個体差があります。普通のカメラで撮影した花の紫外線反射率を測定したり、鳥が実際に感じる色を再現したりすることはできません。

写真とカメラ映像はブラウザ内で処理します。カメラの利用にはブラウザでの許可が必要です。

## 出典と利用条件

- 図鑑の写真とサムネイルは iNaturalist の [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 素材を使用し、切り抜き、リサイズ、表示時の疑似色変換を行っています。
- 花の識別には [Pl@ntNet MobileNetV4 Conv-S](https://huggingface.co/PlantNet/mobilenetv4-conv-s-plantclef2024)（Apache License 2.0）を使用し、入力サイズの変更、重みの量子化、WebAssembly対応、分類部分の変更を行っています。
- 各花のUV資料は図鑑の各項目に掲載しています。参照した反射UV写真と学習用の原画像は同梱していません。

撮影者名、原資料へのリンクとモデルのライセンス全文は [CREDITS.txt](lab/CREDITS.txt) をご覧ください。素材ごとの利用条件はサイトの「利用条件・クレジット」でも確認できます。

## Web版 v0.26.0

ビルド不要の静的サイトです。GitHub Pages では main ブランチのルートを公開先に設定します。ローカルで試すにはこのディレクトリで `python3 -m http.server 8000 --bind 127.0.0.1` を実行し、ブラウザで `http://127.0.0.1:8000/` を開きます。
