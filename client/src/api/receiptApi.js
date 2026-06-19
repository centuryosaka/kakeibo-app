// レシート画像をバックエンドに送信し、Claudeによる解析結果を取得する
export async function analyzeReceiptImage(file) {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch('/api/receipts/analyze', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'レシートの解析に失敗しました');
  }

  return response.json();
}
