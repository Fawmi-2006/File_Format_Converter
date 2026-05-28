// History Page — MatrixConvert
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, Trash2, RefreshCw, Filter } from 'lucide-react';
import { useConversionStore } from '../store/conversionStore.js';
import { GlassCard, Badge, Spinner, PageHeader, Button } from '../components/ui/index.jsx';
import apiClient from '../api/client.js';

function formatBytes(bytes) {
  if (!bytes) return '—';
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
}

const STATUS_FILTERS = ['all', 'completed', 'failed', 'processing', 'pending'];

export default function HistoryPage() {
  const { conversions, isLoading, fetchConversions, deleteConversion } = useConversionStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  useEffect(() => { fetchConversions({ page, limit: 20 }); }, [fetchConversions, page]);

  const filtered = conversions.filter(c => {
    const matchSearch = !search ||
      c.originalFileName?.toLowerCase().includes(search.toLowerCase()) ||
      c.sourceFormat?.toLowerCase().includes(search.toLowerCase()) ||
      c.targetFormat?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleDelete = async (id) => {
    const ok = await deleteConversion(id);
    if (ok) toast.success('Conversion deleted');
    else toast.error('Failed to delete');
  };

  const handleRetry = async (id) => {
    try {
      await apiClient.post(`/conversions/${id}/retry`);
      await fetchConversions({ page, limit: 20 });
      toast.success('Retry queued');
    } catch {
      toast.error('Retry failed');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="CONVERSION HISTORY"
        subtitle="All your past conversions with download links"
        action={
          <Button variant="ghost" size="sm" onClick={() => fetchConversions({ page, limit: 20 })}>
            <RefreshCw size={14} /> Refresh
          </Button>
        }
      />

      {/* Filters */}
      <GlassCard>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search files, formats..."
              className="w-full bg-cyber-panel border border-cyber-border rounded-sm pl-9 pr-4 py-2 text-sm font-mono text-white placeholder-slate-700 focus:outline-none focus:border-matrix-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-500" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-cyber-panel border border-cyber-border rounded-sm px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-matrix-500 transition-all"
            >
              {STATUS_FILTERS.map(s => (
                <option key={s} value={s}>{s.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard>
          {isLoading ? (
            <div className="flex justify-center py-12"><Spinner /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-500 font-mono">No conversions found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-cyber-border text-left">
                    {['File', 'Conversion', 'Size', 'Status', 'Date', ''].map(h => (
                      <th key={h} className="pb-3 pr-4 text-slate-600 uppercase tracking-widest font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-border/50">
                  {filtered.map(c => (
                    <tr key={c.id} className="hover:bg-matrix-950/20 transition-colors">
                      <td className="py-3 pr-4 max-w-[200px]">
                        <span className="truncate block text-slate-300">{c.originalFileName}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-orange-400 font-bold">{c.sourceFormat?.toUpperCase()}</span>
                          <span className="text-matrix-700">→</span>
                          <span className="text-matrix-400 font-bold">{c.targetFormat?.toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-slate-500">{formatBytes(c.fileSize)}</td>
                      <td className="py-3 pr-4"><Badge status={c.status} /></td>
                      <td className="py-3 pr-4 text-slate-600">
                        {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          {c.status === 'completed' && (
                            <a href={`/api/conversions/${c.id}/download`} download className="text-matrix-600 hover:text-matrix-400 transition-colors" title="Download">
                              <Download size={13} />
                            </a>
                          )}
                          {c.status === 'failed' && (
                            <button onClick={() => handleRetry(c.id)} className="text-slate-600 hover:text-yellow-400 transition-colors" title="Retry">
                              <RefreshCw size={13} />
                            </button>
                          )}
                          <button onClick={() => handleDelete(c.id)} className="text-slate-600 hover:text-red-400 transition-colors" title="Delete">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {filtered.length > 0 && (
            <div className="flex items-center justify-between mt-5 pt-4 border-t border-cyber-border text-xs font-mono text-slate-500">
              <span>Showing {filtered.length} conversions</span>
              <div className="flex gap-2">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="px-3 py-1 glass border border-cyber-border rounded-sm disabled:opacity-40 hover:border-matrix-600 transition-all">
                  ← Prev
                </button>
                <span className="px-3 py-1 text-matrix-500">Page {page}</span>
                <button onClick={() => setPage(p => p + 1)}
                  className="px-3 py-1 glass border border-cyber-border rounded-sm hover:border-matrix-600 transition-all">
                  Next →
                </button>
              </div>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
}
