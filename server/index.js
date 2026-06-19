require('dotenv').config();

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { analyzeReceiptImage } = require('./services/claudeService');

const app = express();

// フロントエンド(Vite開発サーバー)からのリクエストを許可する
app.use(cors());
app.use(express.json());

// レシート画像はメモリ上で保持し、ディスクには保存しない（最大10MB）
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// レシート画像を受け取り、Claude APIで解析した結果を返すエンドポイント
// ブラウザからAPIキーを使わせないよう、Claude呼び出しは必ずこのバックエンド経由で行う
app.post('/api/receipts/analyze', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: '画像ファイルが見つかりません' });
  }

  try {
    const base64Image = req.file.buffer.toString('base64');
    const result = await analyzeReceiptImage(base64Image, req.file.mimetype);
    res.json(result);
  } catch (error) {
    console.error('レシート解析エラー:', error);
    res.status(500).json({ error: 'レシートの解析に失敗しました' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`サーバーがポート${PORT}番で起動しました`);
});
