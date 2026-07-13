import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { validateEnvironment } from "./config/environment";
import { DomainModulesModule } from "./domains/domain-modules.module";
import { HealthModule } from "./platform/health/health.module";
import { ModuleRegistryModule } from "./platform/module-registry/module-registry.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      envFilePath: [".env", "../../.env"],
      isGlobal: true,
      validate: validateEnvironment,
    }),
    HealthModule,
    ModuleRegistryModule,
    DomainModulesModule,
  ],
})
export class AppModule {}
