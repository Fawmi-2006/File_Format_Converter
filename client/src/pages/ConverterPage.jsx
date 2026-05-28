// Converter Page — MatrixConvert
import { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, X, Zap, Download, CheckCircle, AlertCircle,
  FileText, Image, Music, Video, RefreshCw, Info
} from 'lucide-react';
import { useConversionStore } from '../store/conversionStore.js';
import { GlassCard, Button, Select, Badge, ProgressBar, PageHeader } from '../components/ui/index.jsx';
import apiClient from '../api/client.js';
import toast from 'react-hot-toast';

const FORMAT_OPTIONS = {
  document: [
    { value: 'pdf',  label: 'PDF' }, { value: 'docx', label: 'DOCX' },
    { value: 'txt',  label: 'TXT' }, { value: 'html', label: 'HTML' },
    { value: 'xlsx', label: 'XLSX'}, { value: 'csv',  label: 'CSV'  },
    { value: 'md',   label: 'Markdown' },
  ],
  image: [
    { value: 'jpg',  label: 'JPG'  }, { value: 'png',  label: 'PNG'  },
    { value: 'webp', label: 'WebP' }, { value: 'gif',  label: 'GIF'  },
    { value: 'tiff', label: 'TIFF' }, { value: 'bmp',  label: 'BMP'  },
    { value: 'svg',  label: 'SVG'  },
  ],
  audio: [
    { value: 'mp3',  label: 'MP3'  }, { value: 'wav',  label: 'WAV'  },
    { value: 'ogg',  label: 'OGG'  }, { value: 'flac', label: 'FLAC' },
    { value: 'aac',  label: 'AAC'  },
  ],
  video: [
    { value: 'mp4',  label: 'MP4'  }, { value: 'webm', label: 'WebM' },
    { value: 'avi',  label: 'AVI'  }, { value: 'mkv',  label: 'MKV'  },
    { value: 'mov',  label: 'MOV'  },
  ],
  data: [
    { value: 'json', label: 'JSON' }, { value: 'csv',  label: 'CSV'  },
    { value: 'xml',  label: 'XML'  },
  ],
};

const ALL_FORMATS = Object.values(FORMAT_OPTIONS).flat();

function formatBytes(bytes) {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
}

function getFileIcon(mime = '') {
  if (mime.startsWith('image/')) return <Image size={18} className="text-purple-400" />;
  if (mime.startsWith('audio/')) return <Music size={18} className="text-green-400" />;
  if (mime.startsWith('video/')) return <Video size={18} className="text-orange-400" />;
  return <FileText size={18} className="text-matrix-400" />;
}

export default function ConverterPage() {
  const [files, setFiles] = useState([]);            // { file, id, targetFormat, status, conversionId, progress }
  const [converting, setConverting] = useState(false);
  const { addConversion } = useConversionStore();
  const idRef = useRef(0);

  const onDrop = useCallback((accepted) => {
    const newEntries = accepted.map(file => ({
      file,
      id: ++idRef.current,
      targetFormat: '',
      status: 'pending',   // pending | uploading | processing | completed | failed
      conversionId: null,
      progress: 0,
      downloadUrl: null,
      error: null,
    }));
    setFiles(prev => [...prev, ...newEntries]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: 100 * 1024 * 1024,
    multiple: true,
    onDropRejected: (r) => toast.error(`${r[0].file.name}: ${r[0].errors[0].message}`),
  });

  const removeFile = (id) => setFiles(prev => prev.filter(f => f.id !== id));

  const setFileField = (id, updates) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const convertFile = async (entry) => {
    if (!entry.targetFormat) {
      toast.error('Select a target format first');
      return;
    }
    setFileField(entry.id, { status: 'uploading', progress: 10 });

    try {
      const formData = new FormData();
      formData.append('file', entry.file);
      formData.append('targetFormat', entry.targetFormat);

      setFileField(entry.id, { progress: 30 });

      const { data } = await apiClient.post('/conversions/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          const pct = Math.round((e.loaded / e.total) * 50);
          setFileField(entry.id, { progress: 30 + pct });
        },
      });

      setFileField(entry.id, {
        status: 'processing',
        conversionId: data.conversion?.id,
        progress: 80,
      });
      addConversion(data.conversion);

      // Poll until done
      const convId = data.conversion?.id;
      if (convId) {
        const poll = setInterval(async () => {
          try {
            const { data: pollData } = await apiClient.get(`/conversions/${convId}`);
            const status = pollData.conversion?.status;
            if (status === 'completed') {
              clearInterval(poll);
              setFileField(entry.id, {
                status: 'completed',
                progress: 100,
                downloadUrl: `/api/conversions/${convId}/download`,
              });
            } else if (status === 'failed') {
              clearInterval(poll);
              setFileField(entry.id, {
                status: 'failed',
                progress: 0,
                error: pollData.conversion?.errorMessage || 'Conversion failed',
              });
            }
          } catch { clearInterval(poll); }
        }, 1500);
      }
    } catch (err) {
      setFileField(entry.id, {
        status: 'failed',
        progress: 0,
        error: err.response?.data?.message || 'Upload failed',
      });
    }
  };

  const convertAll = () => {
    const pending = files.filter(f => f.status === 'pending' && f.targetFormat);
    if (!pending.length) { toast.error('Add files and select target formats'); return; }
    setConverting(true);
    Promise.all(pending.map(convertFile)).finally(() => setConverting(false));
  };

  return (
    <div className="space-y-6">
      <PageHeader title="FILE CONVERTER" subtitle="Upload files and select target formats" />

      {/* Drop Zone */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-sm p-12 text-center cursor-pointer transition-all duration-200
            ${isDragActive
              ? 'border-matrix-400 bg-matrix-950/30 shadow-neon-md'
              : 'border-cyber-border hover:border-matrix-600 hover:bg-matrix-950/10'
            }`}
        >
          <input {...getInputProps()} />
          <div className="absolute inset-0 pointer-events-none rounded-sm overflow-hidden">
            {isDragActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-matrix-950/20"
              />
            )}
          </div>
          <Upload size={36} className={`mx-auto mb-4 transition-colors ${isDragActive ? 'text-matrix-400' : 'text-matrix-800'}`} />
          <p className="text-sm font-bold font-mono text-white mb-1">
            {isDragActive ? 'DROP TO UPLOAD' : 'DRAG & DROP FILES HERE'}
          </p>
          <p className="text-xs text-slate-500 font-mono">or click to browse · Max 100MB per file</p>
        </div>
      </motion.div>

      {/* File Queue */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <GlassCard>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-bold font-mono text-white">
                  CONVERSION QUEUE <span className="text-matrix-600">({files.length})</span>
                </h2>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setFiles([])}>
                    Clear All
                  </Button>
                  <Button size="sm" loading={converting} onClick={convertAll}>
                    <Zap size={14} /> Convert All
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {files.map((entry) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="glass border border-cyber-border rounded-sm p-4"
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className="mt-0.5">{getFileIcon(entry.file.type)}</div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm text-white font-mono truncate">{entry.file.name}</p>
                              <p className="text-xs text-slate-500 font-mono">{formatBytes(entry.file.size)}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <Badge status={entry.status} />
                              {entry.status === 'pending' && (
                                <button onClick={() => removeFile(entry.id)} className="text-slate-600 hover:text-red-400 transition-colors">
                                  <X size={14} />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Format selector + convert button */}
                          {entry.status === 'pending' && (
                            <div className="flex gap-2 mt-3">
                              <select
                                value={entry.targetFormat}
                                onChange={e => setFileField(entry.id, { targetFormat: e.target.value })}
                                className="flex-1 bg-cyber-panel border border-cyber-border rounded-sm px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-matrix-500 transition-all"
                              >
                                <option value="">— Select target format —</option>
                                {ALL_FORMATS.map(f => (
                                  <option key={f.value} value={f.value}>{f.label}</option>
                                ))}
                              </select>
                              <button
                                onClick={() => convertFile(entry)}
                                disabled={!entry.targetFormat}
                                className="px-3 py-1.5 text-xs font-mono font-bold text-black bg-gradient-to-r from-matrix-400 to-blue-500 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed hover:from-matrix-300 hover:to-blue-400 transition-all"
                              >
                                <Zap size={12} />
                              </button>
                            </div>
                          )}

                          {/* Progress bar */}
                          {(entry.status === 'uploading' || entry.status === 'processing') && (
                            <div className="mt-3">
                              <ProgressBar value={entry.progress} />
                              <p className="text-xs text-matrix-600 font-mono mt-1">
                                {entry.status === 'uploading' ? 'Uploading...' : 'Converting...'}
                              </p>
                            </div>
                          )}

                          {/* Completed */}
                          {entry.status === 'completed' && (
                            <div className="flex items-center gap-3 mt-3">
                              <CheckCircle size={14} className="text-green-400" />
                              <span className="text-xs text-green-400 font-mono">Conversion complete!</span>
                              <a
                                href={entry.downloadUrl}
                                download
                                className="ml-auto flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold text-black bg-gradient-to-r from-matrix-400 to-blue-500 rounded-sm hover:from-matrix-300 transition-all"
                              >
                                <Download size={12} /> Download
                              </a>
                            </div>
                          )}

                          {/* Failed */}
                          {entry.status === 'failed' && (
                            <div className="flex items-center gap-2 mt-3">
                              <AlertCircle size={14} className="text-red-400 shrink-0" />
                              <span className="text-xs text-red-400 font-mono">{entry.error}</span>
                              <button
                                onClick={() => { setFileField(entry.id, { status: 'pending', progress: 0, error: null }); }}
                                className="ml-auto text-slate-500 hover:text-matrix-400 transition-colors"
                                title="Retry"
                              >
                                <RefreshCw size={13} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Format reference */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <GlassCard>
          <div className="flex items-center gap-2 mb-5">
            <Info size={14} className="text-matrix-500" />
            <h2 className="text-sm font-bold font-mono text-white">SUPPORTED FORMATS</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(FORMAT_OPTIONS).map(([cat, fmts]) => (
              <div key={cat}>
                <p className="text-xs text-matrix-600 font-mono uppercase tracking-widest mb-2">{cat}</p>
                <div className="flex flex-wrap gap-1.5">
                  {fmts.map(f => (
                    <span key={f.value} className="text-xs font-mono px-1.5 py-0.5 glass border border-cyber-border text-slate-400 rounded-sm">
                      {f.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
