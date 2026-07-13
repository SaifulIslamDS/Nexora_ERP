"use client";

import { Button, Card } from "@nexora/ui";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <Card className="nx-state-card" role="alert">
      <p className="nx-eyebrow">Workspace error</p>
      <h1 className="nx-page-title">This view could not be loaded</h1>
      <p className="nx-page-subtitle">
        Retry the request. If the problem continues, use the request details from the support log.
      </p>
      <div className="nx-page-actions">
        <Button onClick={reset}>Try again</Button>
      </div>
    </Card>
  );
}
