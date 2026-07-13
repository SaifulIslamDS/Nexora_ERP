import { Module } from "@nestjs/common";
import { AiAutomationModule } from "./ai-automation/ai-automation.module";
import { AssetsModule } from "./assets/assets.module";
import { CommerceModule } from "./commerce/commerce.module";
import { CrmModule } from "./crm/crm.module";
import { CustomerServiceModule } from "./customer-service/customer-service.module";
import { FinanceModule } from "./finance/finance.module";
import { GrcModule } from "./grc/grc.module";
import { HcmModule } from "./hcm/hcm.module";
import { InventoryModule } from "./inventory/inventory.module";
import { ManufacturingModule } from "./manufacturing/manufacturing.module";
import { ProcurementModule } from "./procurement/procurement.module";
import { ProjectsModule } from "./projects/projects.module";
import { QualityModule } from "./quality/quality.module";
import { SalesModule } from "./sales/sales.module";
import { SupplyChainModule } from "./supply-chain/supply-chain.module";

@Module({
  imports: [
    CrmModule,
    SalesModule,
    ProcurementModule,
    InventoryModule,
    FinanceModule,
    HcmModule,
    ProjectsModule,
    CustomerServiceModule,
    ManufacturingModule,
    QualityModule,
    SupplyChainModule,
    AssetsModule,
    CommerceModule,
    GrcModule,
    AiAutomationModule,
  ],
})
export class DomainModulesModule {}
