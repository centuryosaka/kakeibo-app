import { useRef, useState } from 'react';
import { analyzeReceiptImage } from '../api/receiptApi';

// レシート画像をアップロードし、解析結果を親コンポーネントへ渡す
export function ReceiptUploadForm({ onAnalyzed }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError('');
    try {
      const result = await analyzeReceiptImage(file);
      onAnalyzed(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      // 同じファイルを連続して選択できるよう入力値をリセットする
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="upload-form">
      <label className="upload-label">
        レシート画像をアップロード
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isLoading}
        />
      </label>
      {isLoading && <p className="status-message">解析中です...</p>}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
