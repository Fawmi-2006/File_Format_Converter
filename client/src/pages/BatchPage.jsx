// Batch Conversion Page — MatrixConvert
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Zap, X, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { GlassCard, Button, Badge, ProgressBar, PageHeader } from '../components/ui/index.jsx';
import apiClient from '../api/client.js';
import toast from 'react-hot-toast';

function formatBytes(bytes) {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
}

export default function BatchPage() {
  const [files, setFiles] = useState([]);
  const [targetFormat, setTargetFormat] = useState('');
  const [batchStatus, setBatchStatus] = useState(null); // null | 'running' | 'done'
  const [results, setResults] = useState([]);

  const onDrop = useCallback((accepted) => {
    setFiles(prev => [
      ...prev,
      ...accepted.filter(f => !prev.some(p => p.name === f.name && p.size === f.size)),
    ]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, multiple: true, maxSize: 100 * 1024 * 1024,
    onDropRejected: r => toast.error(`${r[0].file.name}: ${r[0].errors[0].message}`),
  });

  const startBatch = async () => {
    if (!files.length) { toast.error('Add files first'); return; }
    if (!targetFormat)  { toast.error('Select target format'); return; }

    setBatchStatus('running');
    setResults([]);

    const batchResults = [];
    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('targetFormat', targetFormat);

      try {
        const { data } = await apiClient.post('/conversions/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        const convId = data.conversion?.id;
        let finalStatus = 'processing';
        let downloadUrl = null;

        if (convId) {
          // Poll up to 30 seconds
          for (let i = 0; i < 20; i++) {
            await new Promise(r => setTimeout(r, 1500));
            const { data: poll } = await apiClient.get(`/conversions/${convId}`);
            if (poll.conversion?.status === 'completed') {
              finalStatus = 'completed';
              downloadUrl = `/api/conversions/${convId}/download`;
              break;
            } else if (poll.conversion?.status === 'failed') {
              finalStatus = 'failed';
              break;
            }
          }
        }

        batchResults.push({ file, status: finalStatus, downloadUrl });
      } catch (err) {
        batchResults.push({ file, status: 'failed', error: err.response?.data?.message });
      }

      setResults([...batchResults]);
    }

    setBatchStatus('done');
    toast.success(`Batch complete: ${batchResults.filter(r => r.status === 'completed').length}/${files.length} succeeded`);
  };

  const completed = results.filter(r => r.status === 'completed').length;
  const progress = files.length > 0 ? Math.round((results.length / files.length) * 100) : 0;

  const FORMATS = ['pdf','docx','txt','html','jpg','png','webp','csv','json','xml','xlsx','mp3','wav','mp4'];

  return (
    <div className="space-y-6">
      <PageHeader title="BATCH CONVERTER" subtitle="Convert multiple files to the same target format at once" />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left — setup */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drop zone */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-sm p-10 text-center cursor-pointer transition-all
                ${isDragActive ? 'border-matrix-400 bg-matrix-950/30' : 'border-cyber-border hover:border-matrix-700'}`}
            >
              <input {...getInputProps()} />
              <Upload size={32} className={`mx-auto mb-3 ${isDragActive ? 'text-matrix-400' : 'text-matrix-800'}`} />
              <p className="text-sm font-mono font-bold text-white mb-1">
                {isDragActive ? 'DROP FILES' : 'DRAG & DROP MULTIPLE FILES'}
              </p>
              <p className="text-xs text-slate-500 font-mono">All files will be converted to the same format</p>
            </div>
          </motion.div>

          {/* File list */}
          {files.length > 0 && (
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold font-mono text-white">FILES ({files.length})</h2>
                <button onClick={() => setFiles([])} className="text-xs text-slate-500 hover:text-red-400 font-mono transition-colors">
                  Clear All
                </button>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
                {files.map((f, i) => {
                  const result = results.find(r => r.file.name === f.name);
                  return (
                    <div key={i} className="flex items-center justify-between p-2.5 glass border border-cyber-border rounded-sm text-xs font-mono">
                      <span className="text-slate-300 truncate flex-1 mr-3">{f.name}</span>
                      <span className="text-slate-600 mr-3">{formatBytes(f.size)}</span>
                      {result ? (
                        <div className="flex items-center gap-2">
                          <Badge status={result.status} />
                          {result.downloadUrl && (
                            <a href={result.downloadUrl} download className="text-matrix-400 hover:text-matrix-300">
                              <Download size={12} />
                            </a>
                          )}
                        </div>
                      ) : (
                        <button onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))} className="text-slate-600 hover:text-red-400">
                          <X size={12} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          )}
        </div>

        {/* Right — controls */}
        <div className="space-y-5">
          <GlassCard>
            <h2 className="text-sm font-bold font-mono text-white mb-5">BATCH SETTINGS</h2>

            <div className="space-y-3">
              <label className="text-xs text-slate-400 font-mono uppercase tracking-wider">Target Format</label>
              <select
                value={targetFormat}
                onChange={e => setTargetFormat(e.target.value)}
                className="w-full bg-cyber-panel border border-cyber-border rounded-sm px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-matrix-500 transition-all"
              >
                <option value="">— Select format —</option>
                {FORMATS.map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}
              </select>
            </div>

            {batchStatus === 'running' && (
              <div className="mt-5">
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>Processing...</span>
                  <span>{results.length}/{files.length}</span>
                </div>
                <ProgressBar value={progress} />
              </div>
            )}

            {batchStatus === 'done' && (
              <div className="mt-5 p-3 glass border border-green-900/50 rounded-sm">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <CheckCircle size={14} className="text-green-400" />
                  <span className="text-green-400">{completed}/{files.length} completed</span>
                </div>
              </div>
            )}

            <Button
              className="w-full mt-5"
              onClick={startBatch}
              loading={batchStatus === 'running'}
              disabled={!files.length || !targetFormat}
            >
              <Zap size={16} /> Start Batch
            </Button>
          </GlassCard>

          <GlassCard>
            <h2 className="text-sm font-bold font-mono text-white mb-3">TIPS</h2>
            <ul className="space-y-2 text-xs text-slate-500 font-mono">
              <li>• All files convert to the same target format</li>
              <li>• Max 100MB per file</li>
              <li>• Files processed sequentially</li>
              <li>• Completed files available for 24h</li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
