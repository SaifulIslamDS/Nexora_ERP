import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import type { HealthResponse } from "@nexora/contracts";

@ApiTags("platform")
@Controller({ path: "health", version: "1" })
export class HealthController {
  @Get()
  @ApiOperation({ summary: "Return API health and version information" })
  getHealth(): HealthResponse {
    return {
      service: "nexora-api",
      status: "ok",
      version: "0.1.0",
      timestamp: new Date().toISOString(),
    };
  }
}
