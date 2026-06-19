const Anthropic = require('@anthropic-ai/sdk');

// ANTHROPIC_API_KEY は環境変数から自動的に読み込まれる
const client = new Anthropic();

// レシートを自動分類する際に使用するカテゴリ一覧
const CATEGORIES = ['食費', '日用品', '外食', '交通費', '医療', '娯楽', 'その他'];

// 解析結果として受け取りたいJSONの構造（structured outputs用スキーマ）
const RECEIPT_SCHEMA = {
  type: 'object',
  properties: {
    date: {
      type: 'string',
      description: '購入日（YYYY-MM-DD形式）。レシートに記載がない場合は読み取れる範囲で推測する',
    },
    store: {
      type: 'string',
      description: '店舗名。読み取れない場合は空文字列',
    },
    items: {
      type: 'array',
      description: 'レシートに記載された商品の一覧',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: '商品名' },
          price: { type: 'number', description: '金額（円、税込み）' },
          category: {
            type: 'string',
            enum: CATEGORIES,
            description: '商品の支出カテゴリ',
          },
        },
        required: ['name', 'price', 'category'],
        additionalProperties: false,
      },
    },
  },
  required: ['date', 'store', 'items'],
  additionalProperties: false,
};

/**
 * レシート画像（base64）をClaudeに渡して構造化データを抽出する
 * @param {string} base64Image - 画像データ（base64文字列）
 * @param {string} mediaType - 画像のMIMEタイプ（image/png など）
 * @returns {Promise<{date: string, store: string, items: Array}>}
 */
async function analyzeReceiptImage(base64Image, mediaType) {
  const response = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 2048,
    output_config: {
      format: {
        type: 'json_schema',
        schema: RECEIPT_SCHEMA,
      },
    },
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mediaType,
              data: base64Image,
            },
          },
          {
            type: 'text',
            text:
              'このレシート画像を読み取り、購入日・店舗名・商品ごとの名称・金額・カテゴリをJSONで抽出してください。' +
              `カテゴリは次の中から最も適切なものを選んでください: ${CATEGORIES.join('、')}。`,
          },
        ],
      },
    ],
  });

  // output_config.format指定時、最初のテキストブロックは必ず有効なJSON文字列になる
  const textBlock = response.content.find((block) => block.type === 'text');
  if (!textBlock) {
    throw new Error('Claudeからの応答にテキストが含まれていません');
  }

  return JSON.parse(textBlock.text);
}

module.exports = { analyzeReceiptImage, CATEGORIES };
