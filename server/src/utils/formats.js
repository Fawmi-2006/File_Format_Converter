// Supported File Formats & MIME Types — MatrixConvert

export const ALLOWED_MIME_TYPES = new Set([
  // Documents
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain',
  'text/html',
  'text/csv',
  'text/markdown',
  'application/rtf',
  'application/epub+zip',
  // Images
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/bmp',
  'image/tiff',
  'image/svg+xml',
  'image/heic',
  'image/heif',
  'image/avif',
  // Audio
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/ogg',
  'audio/flac',
  'audio/aac',
  'audio/x-m4a',
  // Video
  'video/mp4',
  'video/x-msvideo',
  'video/x-matroska',
  'video/quicktime',
  'video/webm',
  'image/gif', // GIF can be animated
  // Archives
  'application/zip',
  'application/x-zip-compressed',
  'application/x-tar',
  'application/gzip',
  // Data
  'application/json',
  'application/xml',
  'text/xml',
]);

export const FORMAT_CATEGORIES = {
  document: ['pdf', 'docx', 'doc', 'txt', 'html', 'csv', 'xlsx', 'xls', 'pptx', 'ppt', 'rtf', 'epub', 'md', 'markdown'],
  image: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'tif', 'svg', 'heic', 'heif', 'avif'],
  audio: ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a'],
  video: ['mp4', 'avi', 'mkv', 'mov', 'webm', 'gif'],
  archive: ['zip', 'tar', 'gz', 'tar.gz'],
  data: ['json', 'csv', 'xml'],
};

export const CONVERSION_MAP = {
  // Document conversions
  'pdf->docx': { handler: 'pdfToDocx', name: 'PDF to DOCX' },
  'pdf->txt': { handler: 'pdfToTxt', name: 'PDF to Text' },
  'pdf->html': { handler: 'pdfToHtml', name: 'PDF to HTML' },
  'pdf->png': { handler: 'pdfToImages', name: 'PDF to Images' },
  'pdf->jpg': { handler: 'pdfToImages', name: 'PDF to Images' },
  'docx->pdf': { handler: 'docxToPdf', name: 'DOCX to PDF' },
  'docx->txt': { handler: 'docxToTxt', name: 'DOCX to Text' },
  'docx->html': { handler: 'docxToHtml', name: 'DOCX to HTML' },
  'txt->pdf': { handler: 'txtToPdf', name: 'Text to PDF' },
  'txt->docx': { handler: 'txtToDocx', name: 'Text to DOCX' },
  'xlsx->csv': { handler: 'xlsxToCsv', name: 'XLSX to CSV' },
  'csv->xlsx': { handler: 'csvToXlsx', name: 'CSV to XLSX' },
  'pptx->pdf': { handler: 'pptxToPdf', name: 'PPTX to PDF' },
  'md->html': { handler: 'markdownToHtml', name: 'Markdown to HTML' },
  'html->md': { handler: 'htmlToMarkdown', name: 'HTML to Markdown' },
  // Image conversions
  'jpg->png': { handler: 'imageConvert', name: 'JPG to PNG' },
  'jpg->webp': { handler: 'imageConvert', name: 'JPG to WebP' },
  'jpg->pdf': { handler: 'imagesToPdf', name: 'JPG to PDF' },
  'jpeg->png': { handler: 'imageConvert', name: 'JPEG to PNG' },
  'jpeg->webp': { handler: 'imageConvert', name: 'JPEG to WebP' },
  'png->jpg': { handler: 'imageConvert', name: 'PNG to JPG' },
  'png->webp': { handler: 'imageConvert', name: 'PNG to WebP' },
  'png->pdf': { handler: 'imagesToPdf', name: 'PNG to PDF' },
  'webp->jpg': { handler: 'imageConvert', name: 'WebP to JPG' },
  'webp->png': { handler: 'imageConvert', name: 'WebP to PNG' },
  'bmp->png': { handler: 'imageConvert', name: 'BMP to PNG' },
  'bmp->jpg': { handler: 'imageConvert', name: 'BMP to JPG' },
  'tiff->jpg': { handler: 'imageConvert', name: 'TIFF to JPG' },
  'tif->jpg': { handler: 'imageConvert', name: 'TIF to JPG' },
  'heic->jpg': { handler: 'imageConvert', name: 'HEIC to JPG' },
  'svg->png': { handler: 'imageConvert', name: 'SVG to PNG' },
  // Data conversions
  'json->csv': { handler: 'jsonToCsv', name: 'JSON to CSV' },
  'csv->json': { handler: 'csvToJson', name: 'CSV to JSON' },
  'xml->json': { handler: 'xmlToJson', name: 'XML to JSON' },
  'json->xml': { handler: 'jsonToXml', name: 'JSON to XML' },
};

export function getFormatCategory(format) {
  const ext = format.toLowerCase().replace('.', '');
  for (const [category, formats] of Object.entries(FORMAT_CATEGORIES)) {
    if (formats.includes(ext)) return category;
  }
  return 'other';
}

export function isConversionSupported(from, to) {
  const key = `${from.toLowerCase()}->${to.toLowerCase()}`;
  return key in CONVERSION_MAP;
}
