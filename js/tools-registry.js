/* ============================================
   Tools Registry — Central Data Store
   Add a new tool here, and it auto-appears on
   home, all-tools, categories, search, and sitemap.
   ============================================ */

const CATEGORIES = {
  text: {
    name: 'Text Tools',
    icon: '⌨️',
    color: 'cat-text',
    description: 'Word counter, case converter, text sorter and more text utilities.'
  },
  developer: {
    name: 'Developer Tools',
    icon: '👨‍💻',
    color: 'cat-developer',
    description: 'JSON formatter, Base64, UUID generator and developer utilities.'
  },
  seo: {
    name: 'SEO Tools',
    icon: '📈',
    color: 'cat-seo',
    description: 'Meta tag generator, slug generator and SEO optimization tools.'
  },
  image: {
    name: 'Image Tools',
    icon: '🖼️',
    color: 'cat-image',
    description: 'Image resizer, compressor, converter and image utilities.'
  },
  pdf: {
    name: 'PDF Tools',
    icon: '📄',
    color: 'cat-pdf',
    description: 'Convert images to PDF, PDF to images and more PDF tools.'
  },
  misc: {
    name: 'Misc Tools',
    icon: '🎲',
    color: 'cat-misc',
    description: 'Password generator, QR code generator and miscellaneous utilities.'
  }
};

const TOOLS = [
  // ---- Text Tools ----
  {
    id: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, sentences, paragraphs and reading time of any text instantly.',
    category: 'text',
    icon: '📝',
    url: '/tools/text/word-counter.html',
    popular: true,
    tags: ['word', 'count', 'text', 'paragraph', 'sentence']
  },
  {
    id: 'character-counter',
    name: 'Character Counter',
    description: 'Count characters with and without spaces. Track character limits easily.',
    category: 'text',
    icon: '🔤',
    url: '/tools/text/character-counter.html',
    popular: true,
    tags: ['character', 'count', 'spaces', 'limit']
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    description: 'Convert text to uppercase, lowercase, title case, sentence case and more.',
    category: 'text',
    icon: '🔠',
    url: '/tools/text/case-converter.html',
    popular: true,
    tags: ['case', 'uppercase', 'lowercase', 'title', 'convert']
  },
  {
    id: 'text-sorter',
    name: 'Text Sorter',
    description: 'Sort lines of text alphabetically, by length, or in reverse order.',
    category: 'text',
    icon: '📋',
    url: '/tools/text/text-sorter.html',
    popular: false,
    tags: ['sort', 'alphabetical', 'lines', 'order']
  },
  {
    id: 'remove-duplicates',
    name: 'Remove Duplicate Lines',
    description: 'Remove duplicate lines from your text. Keep unique lines only.',
    category: 'text',
    icon: '🧹',
    url: '/tools/text/remove-duplicates.html',
    popular: false,
    tags: ['duplicate', 'remove', 'unique', 'lines']
  },
  {
    id: 'typing-test',
    name: 'Typing Test',
    description: 'Test your typing speed and accuracy with WPM and accuracy tracking.',
    category: 'text',
    icon: '⚡',
    url: '/tools/text/typing-test.html',
    popular: true,
    tags: ['typing', 'speed', 'wpm', 'test', 'accuracy']
  },
  {
    id: 'keyboard-tester',
    name: 'Keyboard Tester',
    description: 'Test every key on your keyboard. Visual feedback for each keypress.',
    category: 'text',
    icon: '🎹',
    url: '/tools/text/keyboard-tester.html',
    popular: false,
    tags: ['keyboard', 'test', 'key', 'press']
  },

  // ---- Developer Tools ----
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format, validate and beautify your JSON data with syntax highlighting.',
    category: 'developer',
    icon: '{ }',
    url: '/tools/developer/json-formatter.html',
    popular: true,
    tags: ['json', 'format', 'beautify', 'validate', 'minify']
  },
  {
    id: 'base64-encode-decode',
    name: 'Base64 Encode/Decode',
    description: 'Encode text to Base64 or decode Base64 back to text instantly.',
    category: 'developer',
    icon: '🔐',
    url: '/tools/developer/base64-encode-decode.html',
    popular: true,
    tags: ['base64', 'encode', 'decode', 'convert']
  },
  {
    id: 'url-encoder-decoder',
    name: 'URL Encoder/Decoder',
    description: 'Encode or decode URLs and query parameters for safe web usage.',
    category: 'developer',
    icon: '🔗',
    url: '/tools/developer/url-encoder-decoder.html',
    popular: false,
    tags: ['url', 'encode', 'decode', 'percent']
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    description: 'Generate random UUID v4 identifiers. Bulk generation supported.',
    category: 'developer',
    icon: '🆔',
    url: '/tools/developer/uuid-generator.html',
    popular: false,
    tags: ['uuid', 'guid', 'generate', 'random', 'unique']
  },
  {
    id: 'timestamp-converter',
    name: 'Timestamp Converter',
    description: 'Convert Unix timestamps to human-readable dates and vice versa.',
    category: 'developer',
    icon: '🕐',
    url: '/tools/developer/timestamp-converter.html',
    popular: false,
    tags: ['timestamp', 'unix', 'date', 'time', 'convert', 'epoch']
  },

  // ---- SEO Tools ----
  {
    id: 'meta-tag-generator',
    name: 'Meta Tag Generator',
    description: 'Generate SEO-optimized meta tags for your website with live preview.',
    category: 'seo',
    icon: '🏷️',
    url: '/tools/seo/meta-tag-generator.html',
    popular: true,
    tags: ['meta', 'tag', 'seo', 'html', 'head']
  },
  {
    id: 'slug-generator',
    name: 'Slug Generator',
    description: 'Convert any text to a URL-friendly slug for better SEO.',
    category: 'seo',
    icon: '🔗',
    url: '/tools/seo/slug-generator.html',
    popular: false,
    tags: ['slug', 'url', 'seo', 'friendly', 'permalink']
  },
  {
    id: 'keyword-density',
    name: 'Keyword Density Checker',
    description: 'Analyze keyword density and frequency in your text content.',
    category: 'seo',
    icon: '🔍',
    url: '/tools/seo/keyword-density.html',
    popular: false,
    tags: ['keyword', 'density', 'frequency', 'seo', 'analysis']
  },
  {
    id: 'robots-txt-generator',
    name: 'Robots.txt Generator',
    description: 'Generate a robots.txt file for your website to control crawlers.',
    category: 'seo',
    icon: '🤖',
    url: '/tools/seo/robots-txt-generator.html',
    popular: false,
    tags: ['robots', 'txt', 'seo', 'crawl', 'bot']
  },
  {
    id: 'sitemap-generator',
    name: 'Sitemap Generator',
    description: 'Create an XML sitemap for your website to improve search indexing.',
    category: 'seo',
    icon: '🗺️',
    url: '/tools/seo/sitemap-generator.html',
    popular: false,
    tags: ['sitemap', 'xml', 'seo', 'index', 'search']
  },

  // ---- Image Tools ----
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    description: 'Resize images to any dimension. Maintain aspect ratio or set custom size.',
    category: 'image',
    icon: '📐',
    url: '/tools/image/image-resizer.html',
    popular: true,
    tags: ['image', 'resize', 'dimension', 'scale', 'photo']
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress images to reduce file size without losing quality.',
    category: 'image',
    icon: '🗜️',
    url: '/tools/image/image-compressor.html',
    popular: true,
    tags: ['image', 'compress', 'optimize', 'reduce', 'size']
  },
  {
    id: 'image-to-base64',
    name: 'Image to Base64',
    description: 'Convert any image to a Base64 encoded string for embedding in code.',
    category: 'image',
    icon: '🖼️',
    url: '/tools/image/image-to-base64.html',
    popular: false,
    tags: ['image', 'base64', 'convert', 'encode', 'embed']
  },

  // ---- PDF Tools ----
  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    description: 'Convert one or multiple images into a single PDF document.',
    category: 'pdf',
    icon: '📄',
    url: '/tools/pdf/image-to-pdf.html',
    popular: true,
    tags: ['image', 'pdf', 'convert', 'document']
  },
  {
    id: 'pdf-to-image',
    name: 'PDF to Image',
    description: 'Convert PDF pages to high-quality images (PNG/JPEG).',
    category: 'pdf',
    icon: '🖼️',
    url: '/tools/pdf/pdf-to-image.html',
    popular: false,
    tags: ['pdf', 'image', 'convert', 'png', 'jpeg']
  },

  // ---- Misc Tools ----
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Generate strong, random passwords with customizable options.',
    category: 'misc',
    icon: '🔑',
    url: '/tools/misc/password-generator.html',
    popular: true,
    tags: ['password', 'generate', 'random', 'strong', 'secure']
  },
  {
    id: 'random-number-generator',
    name: 'Random Number Generator',
    description: 'Generate random numbers within a custom range with various options.',
    category: 'misc',
    icon: '🎲',
    url: '/tools/misc/random-number-generator.html',
    popular: false,
    tags: ['random', 'number', 'generate', 'range']
  },
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    description: 'Generate QR codes for URLs, text, or any data. Download as PNG.',
    category: 'misc',
    icon: '📱',
    url: '/tools/misc/qr-code-generator.html',
    popular: true,
    tags: ['qr', 'code', 'generate', 'barcode', 'scan']
  }
];

/* Helper Functions */
function getToolsByCategory(categoryKey) {
  return TOOLS.filter(t => t.category === categoryKey);
}

function getPopularTools() {
  return TOOLS.filter(t => t.popular);
}

function searchTools(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return TOOLS.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.description.toLowerCase().includes(q) ||
    t.tags.some(tag => tag.includes(q)) ||
    CATEGORIES[t.category].name.toLowerCase().includes(q)
  );
}

function getToolById(id) {
  return TOOLS.find(t => t.id === id);
}

function getCategoryToolCount(categoryKey) {
  return TOOLS.filter(t => t.category === categoryKey).length;
}

function getRelatedTools(toolId, limit = 4) {
  const tool = getToolById(toolId);
  if (!tool) return [];
  return TOOLS.filter(t => t.id !== toolId && t.category === tool.category).slice(0, limit);
}
