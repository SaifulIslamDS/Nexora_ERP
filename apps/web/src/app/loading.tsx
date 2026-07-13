export default function Loading() {
  return (
    <div aria-live="polite" aria-busy="true">
      <p className="nx-eyebrow">Loading workspace</p>
      <h1 className="nx-page-title">Preparing Nexora ERP…</h1>
      <p className="nx-page-subtitle">Loading the requested operational view.</p>
    </div>
  );
}
