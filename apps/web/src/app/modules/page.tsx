import { moduleCatalog } from "@nexora/domain";
import { Badge, Card } from "@nexora/ui";

const stageLabels = {
  foundation: "Foundation",
  core: "Core ERP",
  growth: "Growth",
  advanced: "Advanced",
  enterprise: "Enterprise",
  industry: "Industry",
} as const;

export const metadata = {
  title: "Module Portfolio",
};

export default function ModulesPage() {
  const groupCount = new Set(moduleCatalog.map((module) => module.group)).size;

  return (
    <>
      <div className="nx-page-heading">
        <div>
          <p className="nx-eyebrow">Product architecture</p>
          <h1 className="nx-page-title">Module portfolio</h1>
          <p className="nx-page-subtitle">
            The long-term Nexora portfolio is organized around shared platform capabilities and
            independently entitled business modules. Planned status does not mean the module is
            implemented.
          </p>
        </div>
      </div>

      <Card className="nx-module-toolbar">
        <div>
          <strong>{moduleCatalog.length} module families</strong>
          <div className="nx-item-meta">{groupCount} functional groups · staged delivery</div>
        </div>
        <Badge tone="info">Foundation initialized</Badge>
      </Card>

      <div className="nx-module-grid">
        {moduleCatalog.map((module) => (
          <Card className="nx-module-card" id={module.key} key={module.key}>
            <div className="nx-module-card-top">
              <div>
                <div className="nx-module-group">{module.group}</div>
                <h2 className="nx-module-name">{module.name}</h2>
              </div>
              <Badge tone={module.status === "foundation" ? "positive" : "neutral"}>
                {module.status === "foundation" ? "Initialized" : "Planned"}
              </Badge>
            </div>
            <p className="nx-module-description">{module.description}</p>
            <div className="nx-module-footer">
              <span>Key: {module.key}</span>
              <span>{stageLabels[module.stage]}</span>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
