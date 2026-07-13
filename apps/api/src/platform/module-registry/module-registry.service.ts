import { Injectable } from "@nestjs/common";
import { moduleCatalog } from "@nexora/domain";

@Injectable()
export class ModuleRegistryService {
  listModules() {
    return moduleCatalog;
  }
}
