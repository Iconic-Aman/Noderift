import { FormEvent, useEffect, useState } from "react";
import { AlertTriangle, KeyRound, Loader2, Plus, Trash2, WalletCards } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { AppNavbar } from "@/components/navbar/app-navbar";

type Credential = {
  id: string;
  name: string;
  type: string;
  created_at: string;
};

export function Credentials() {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [keyName, setKeyName] = useState("api_key");
  const [keyValue, setKeyValue] = useState("");

  useEffect(() => {
    loadCredentials();
  }, []);

  const loadCredentials = async () => {
    try {
      setLoading(true);
      const data = await apiFetch("/credentials/");
      setCredentials(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load credentials");
    } finally {
      setLoading(false);
    }
  };

  const createCredential = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    const cleanName = name.trim();
    if (!cleanName) {
      setError("Credential name is required.");
      return;
    }

    const duplicate = credentials.find(
      (c) => c.name.trim().toLowerCase() === cleanName.toLowerCase()
    );
    if (duplicate) {
      setError(`A credential named "${cleanName}" already exists.`);
      return;
    }

    if (!keyName.trim()) {
      setError("Key name is required (e.g. api_key, connection_string, token).");
      return;
    }
    if (!keyValue.trim()) {
      setError("Secret value is required.");
      return;
    }

    try {
      setSaving(true);
      const created = await apiFetch("/credentials/", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          type: keyName.trim(),
          data: { [keyName.trim()]: keyValue.trim() },
        }),
      });
      setCredentials((prev) => [created, ...prev]);
      setName("");
      setKeyName("api_key");
      setKeyValue("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save credential");
    } finally {
      setSaving(false);
    }
  };

  const deleteCredential = async (id: string) => {
    try {
      await apiFetch(`/credentials/${id}`, { method: "DELETE" });
      setCredentials((prev) => prev.filter((credential) => credential.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete credential");
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-text-secondary flex flex-col">
      <AppNavbar showBack={true} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-24 sm:px-6 md:px-8 md:pt-28">
        <div>
          <div className="mb-6">
            <h1 className="text-xl font-bold tracking-tight text-white">Credentials</h1>
            <p className="mt-1 text-sm text-slate-400">Store secrets for use in your workflows.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-[380px_1fr] lg:gap-6">
            <form onSubmit={createCredential} className="h-fit rounded-lg border border-line bg-surface p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-300">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Add credential</h2>
                </div>
              </div>

              <label htmlFor="credential-name" className="mb-2 block text-xs font-medium text-slate-300">Credential name</label>
              <input
                id="credential-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. OpenAI Key, Database URL, Stripe"
                className="mb-4 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none transition-colors focus:border-blue-500"
              />

              <label htmlFor="credential-key-name" className="mb-2 block text-xs font-medium text-slate-300">
                Key name <span className="text-slate-500">(for example: api_key, connection_string, token)</span>
              </label>
              <input
                id="credential-key-name"
                value={keyName}
                onChange={(event) => setKeyName(event.target.value)}
                placeholder="api_key"
                className="mb-4 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white outline-none transition-colors focus:border-blue-500"
              />

              <label htmlFor="credential-secret" className="mb-2 block text-xs font-medium text-slate-300">Secret value</label>
              <input
                id="credential-secret"
                type="password"
                value={keyValue}
                onChange={(event) => setKeyValue(event.target.value)}
                placeholder="Paste secret value..."
                autoComplete="new-password"
                className="mb-4 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white outline-none transition-colors focus:border-blue-500"
              />

              {error && (
                <div role="alert" className="mt-4 flex items-start gap-2.5 rounded-md border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="mt-5 flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                {saving ? "Saving..." : "Save credential"}
              </button>
            </form>

            <div className="rounded-lg border border-line bg-surface p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-white">Saved credentials</h2>
                  <p className="text-xs text-slate-500">Secret values stay encrypted and are not shown here.</p>
                </div>
                <WalletCards className="h-5 w-5 text-slate-500" />
              </div>

              {loading ? (
                <div className="flex h-40 items-center justify-center text-slate-400" role="status">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading credentials...
                </div>
              ) : credentials.length === 0 ? (
                <div className="flex h-40 flex-col items-center justify-center rounded-md border border-dashed border-line text-center text-slate-400">
                  <KeyRound className="mb-2 h-7 w-7 opacity-50" />
                  <p className="text-sm font-medium text-slate-300">No saved credentials</p>
                  <p className="mt-1 text-xs">Add one to use it in a workflow.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {credentials.map((credential) => (
                    <div key={credential.id} className="flex items-center justify-between gap-3 rounded-md border border-slate-800 bg-slate-950/50 p-4">
                      <div>
                        <div className="break-all font-medium text-slate-100">{credential.name}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="rounded-sm bg-slate-800 px-2 py-0.5">{credential.type}</span>
                          <span>Added {new Date(credential.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteCredential(credential.id)}
                        aria-label={`Delete credential ${credential.name}`}
                        className="shrink-0 rounded-md p-2 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-300 cursor-pointer"
                        title="Delete credential"
                      >
                        <Trash2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
