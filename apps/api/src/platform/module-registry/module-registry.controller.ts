import { Controller, Get, Inject } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ModuleRegistryService } from "./module-registry.service";

@ApiTags("platform")
@Controller({ path: "modules", version: "1" })
export class ModuleRegistryController {
  constructor(
    @Inject(ModuleRegistryService)
    private readonly moduleRegistry: ModuleRegistryService,
  ) {}

  @Get()
  @ApiOperation({ summary: "List the Nexora ERP module portfolio" })
  listModules() {
    return {
      data: this.moduleRegistry.listModules(),
    };
  }
}
