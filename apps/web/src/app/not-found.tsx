import { Card } from "@nexora/ui";
import Link from "next/link";

export default function NotFound() {
  return (
    <Card className="nx-state-card">
      <p className="nx-eyebrow">404 · Not found</p>
      <h1 className="nx-page-title">The requested workspace does not exist</h1>
      <p className="nx-page-subtitle">
        The module may not be enabled, the route may have changed, or your role may not have access.
      </p>
      <div className="nx-page-actions">
        <Link className="nx-button nx-button--primary" href="/">
          Return to dashboard
        </Link>
      </div>
    </Card>
  );
}
