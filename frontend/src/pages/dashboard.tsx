import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Play, Trash2, AlertTriangle, X, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { AppNavbar } from "@/components/navbar/app-navbar";
import { cn } from "@/lib/utils";

type ConfirmModal = { type: "delete" | "undeploy"; workflowId: string; workflowName: string } | null;

export function Dashboard() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<ConfirmModal>(null);
  const navigate = useNavigate();

  useEffect(() => { loadWorkflows(); }, []);

  const loadWorkflows = async () => {
    try {
      const data = await apiFetch("/workflows/");
      setWorkflows(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const createWorkflow = async () => {
    try {
      const nw = await apiFetch("/workflows/", {
        method: "POST",
        body: JSON.stringify({ name: "New Workflow", description: "", is_active: false, graph: { nodes: [], edges: [] } }),
      });
      navigate(`/editor/${nw.id}`);
    } catch (e) { console.error(e); }
  };

  const handleDeleteClick = (wf: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirm({ type: "delete", workflowId: wf.id, workflowName: wf.name });
  };

  const confirmDelete = async (id: string) => {
    setDeletingId(id);
    setConfirm(null);
    try {
      await apiFetch(`/workflows/${id}`, { method: "DELETE" });
      setTimeout(() => {
        setWorkflows((prev) => prev.filter((w) => w.id !== id));
        setDeletingId(null);
      }, 350);
    } catch (err) {
      console.error(err);
      setDeletingId(null);
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-canvas text-text-muted" role="status">
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Loading workflows...
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-text-secondary flex flex-col">
      <AppNavbar>
        <button
          onClick={createWorkflow}
          className="flex min-h-9 items-center gap-1.5 rounded-md bg-brand-strong px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand focus-visible:outline-offset-2 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Create workflow
        </button>
      </AppNavbar>

      {/* Confirmation Modal */}
      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div role="dialog" aria-modal="true" aria-labelledby="delete-workflow-title" className="w-full max-w-md rounded-lg border border-rose-500/30 bg-surface p-6 shadow-lg">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/15">
                <AlertTriangle className="h-5 w-5 text-rose-400" />
              </div>
              <div>
                <p id="delete-workflow-title" className="font-semibold text-white">Delete workflow?</p>
                <p className="text-xs text-slate-400">{confirm.workflowName}</p>
              </div>
              <button onClick={() => setConfirm(null)} aria-label="Close delete confirmation" className="ml-auto rounded p-1 text-slate-500 hover:text-white focus-visible:outline-offset-2 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-5 text-sm leading-6 text-slate-300">
              Are you sure you want to delete this workflow? This action cannot be undone, and all nodes, settings, and logs will be permanently deleted.
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setConfirm(null)} className="rounded-md border border-line bg-elevated px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-700 focus-visible:outline-offset-2 cursor-pointer">
                Cancel
              </button>
              <button
                onClick={() => confirmDelete(confirm.workflowId)}
                className="rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-500 focus-visible:outline-offset-2 cursor-pointer"
              >
                Delete workflow
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-24 sm:px-6 md:px-8 md:pt-28">
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl font-bold tracking-tight text-white">Your workflows</h1>
            <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-slate-400">
              <span className={workflows.filter(w => w.is_active).length >= 5 ? "text-amber-400 font-semibold" : "text-emerald-400 font-semibold"}>
                {workflows.filter(w => w.is_active).length}
              </span> / 5 deployed
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workflows.map((wf) => {
              const isDeleting = deletingId === wf.id;
              return (
                <article
                  key={wf.id}
                  className={cn(
                    "group relative rounded-lg border border-line bg-surface transition-colors duration-150 ease-out hover:border-slate-600 hover:bg-slate-900",
                    isDeleting
                      ? "scale-90 opacity-0 -translate-y-3 bg-red-950/20 border-red-500/50 pointer-events-none shadow-lg shadow-red-950/30"
                      : ""
                  )}
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/editor/${wf.id}`)}
                    disabled={isDeleting}
                    aria-label={`Open workflow ${wf.name}`}
                    className="w-full rounded-lg p-5 pr-14 text-left focus-visible:outline-offset-2 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-500/10 text-blue-400">
                        <Play className="h-5 w-5" />
                      </div>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${wf.is_active ? 'bg-green-500/10 text-green-400' : 'bg-slate-800 text-slate-400'}`}>
                        {wf.is_active && <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse inline-block" />}
                        {wf.is_active ? 'Deployed' : 'Inactive'}
                      </span>
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-white">{wf.name}</h3>
                    <p className="text-xs text-slate-400">{wf.node_count || 0} nodes</p>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDeleteClick(wf, e)}
                    disabled={isDeleting}
                    aria-label={`Delete workflow ${wf.name}`}
                    className="absolute right-3 top-3 rounded p-2 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-red-400 focus-visible:outline-offset-2 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isDeleting ? (
                      <Loader2 className="h-4 w-4 animate-spin text-red-400" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </article>
              );
            })}
            {workflows.length === 0 && (
              <div className="col-span-full rounded-lg border border-dashed border-line px-5 py-12 text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-surface text-brand">
                  <Play className="h-5 w-5" />
                </div>
                <p className="mb-1 text-sm font-medium text-white">No workflows yet</p>
                <p className="mb-4 text-sm text-slate-400">Create a workflow to get started.</p>
                <button onClick={createWorkflow} className="inline-flex min-h-10 items-center gap-2 rounded-md bg-brand-strong px-4 text-sm font-medium text-white transition-colors hover:bg-brand focus-visible:outline-offset-2 cursor-pointer">
                  <Plus className="h-4 w-4" /> Create workflow
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
