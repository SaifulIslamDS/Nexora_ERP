import { Badge, Button, Card, CardHeader } from "@nexora/ui";
import {
  ArrowUpRight,
  BanknoteArrowUp,
  Boxes,
  CircleCheckBig,
  Clock3,
  PackageCheck,
  Plus,
  ReceiptText,
  UsersRound,
} from "lucide-react";

const chartData = [
  ["Jan", 38],
  ["Feb", 51],
  ["Mar", 46],
  ["Apr", 64],
  ["May", 58],
  ["Jun", 72],
  ["Jul", 69],
  ["Aug", 82],
  ["Sep", 76],
  ["Oct", 88],
  ["Nov", 81],
  ["Dec", 94],
] as const;

const activities = [
  ["Purchase order PO-1048 approved", "Procurement · 12 minutes ago"],
  ["Customer payment recorded", "Finance · 27 minutes ago"],
  ["Stock transfer completed", "Inventory · 43 minutes ago"],
  ["New employee onboarding started", "People · 1 hour ago"],
];

const workflows = [
  ["Purchase approvals", "8 awaiting review", "warning"],
  ["Expense claims", "5 awaiting review", "info"],
  ["Sales discounts", "2 awaiting review", "neutral"],
  ["Supplier onboarding", "1 awaiting review", "positive"],
] as const;

const branches = [
  ["Dhaka Head Office", "$142,800", "96%", "Healthy"],
  ["Chattogram Operations", "$89,420", "91%", "Healthy"],
  ["Gazipur Warehouse", "$64,180", "87%", "Review"],
];

export default function DashboardPage() {
  return (
    <>
      <div className="nx-page-heading">
        <div>
          <p className="nx-eyebrow">Foundation workspace · v0.1.0</p>
          <h1 className="nx-page-title">Executive overview</h1>
          <p className="nx-page-subtitle">
            A unified operational view across revenue, purchasing, stock, cash, people, and
            approvals. Values are illustrative until production modules are implemented.
          </p>
        </div>
        <div className="nx-page-actions">
          <Button variant="secondary">Export view</Button>
          <Button>
            <Plus size={15} /> Create record
          </Button>
        </div>
      </div>

      <div className="nx-metrics-grid">
        <Card className="nx-metric">
          <div className="nx-metric-top">
            <span className="nx-metric-label">Net revenue</span>
            <span className="nx-metric-icon">
              <BanknoteArrowUp size={17} />
            </span>
          </div>
          <div className="nx-metric-value">$296,400</div>
          <div className="nx-metric-foot">
            <span className="nx-positive">+8.4%</span> vs previous period
          </div>
        </Card>
        <Card className="nx-metric">
          <div className="nx-metric-top">
            <span className="nx-metric-label">Open receivables</span>
            <span className="nx-metric-icon">
              <ReceiptText size={17} />
            </span>
          </div>
          <div className="nx-metric-value">$74,280</div>
          <div className="nx-metric-foot">
            <Clock3 size={12} /> 11 invoices due this week
          </div>
        </Card>
        <Card className="nx-metric">
          <div className="nx-metric-top">
            <span className="nx-metric-label">Inventory value</span>
            <span className="nx-metric-icon">
              <Boxes size={17} />
            </span>
          </div>
          <div className="nx-metric-value">$418,650</div>
          <div className="nx-metric-foot">
            <PackageCheck size={12} /> 97.2% stock accuracy
          </div>
        </Card>
        <Card className="nx-metric">
          <div className="nx-metric-top">
            <span className="nx-metric-label">Active workforce</span>
            <span className="nx-metric-icon">
              <UsersRound size={17} />
            </span>
          </div>
          <div className="nx-metric-value">186</div>
          <div className="nx-metric-foot">
            <CircleCheckBig size={12} /> 94.6% present today
          </div>
        </Card>
      </div>

      <div className="nx-dashboard-grid">
        <Card>
          <CardHeader
            title="Revenue performance"
            description="Monthly net revenue against the current operating plan"
            action={<Badge tone="positive">On target</Badge>}
          />
          <div className="nx-chart-body">
            <div className="nx-chart-summary">
              <div>
                <div className="nx-chart-value">$1.84M</div>
                <div className="nx-chart-label">Year-to-date net revenue</div>
              </div>
              <div className="nx-metric-foot">
                <span className="nx-positive">+12.6%</span> year over year
              </div>
            </div>
            <div className="nx-bars" aria-label="Illustrative monthly revenue chart" role="img">
              {chartData.map(([month, height]) => (
                <div
                  className="nx-bar"
                  key={month}
                  style={{ height: `${height}%` }}
                  title={`${month}: ${height}%`}
                />
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Approval workspace"
            description="Items requiring management attention"
          />
          <ul className="nx-workflow-list">
            {workflows.map(([title, meta, tone]) => (
              <li className="nx-workflow-item" key={title}>
                <span className="nx-activity-dot" />
                <div>
                  <div className="nx-item-title">{title}</div>
                  <div className="nx-item-meta">{meta}</div>
                </div>
                <Badge tone={tone}>{tone === "positive" ? "Low" : "Open"}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="nx-dashboard-grid">
        <Card>
          <CardHeader
            title="Branch performance"
            description="Illustrative operating health across active branches"
            action={
              <Button variant="ghost">
                View report <ArrowUpRight size={14} />
              </Button>
            }
          />
          <div className="nx-table-wrap">
            <table className="nx-table">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>Revenue</th>
                  <th>Target</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {branches.map(([branch, revenue, target, status]) => (
                  <tr key={branch}>
                    <td>
                      <strong>{branch}</strong>
                    </td>
                    <td>{revenue}</td>
                    <td>{target}</td>
                    <td>
                      <Badge tone={status === "Healthy" ? "positive" : "warning"}>{status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent activity" description="Cross-module audit preview" />
          <ul className="nx-activity-list">
            {activities.map(([title, meta]) => (
              <li className="nx-activity-item" key={title}>
                <span className="nx-activity-dot" />
                <div>
                  <div className="nx-item-title">{title}</div>
                  <div className="nx-item-meta">{meta}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
