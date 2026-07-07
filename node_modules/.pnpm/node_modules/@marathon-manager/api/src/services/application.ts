import type { ApplyInput } from "../validators/application.js";
import { ApplicationRepository } from "../repositories/application.repository.js";

export class ApplicationService {
  private repository = new ApplicationRepository();

  async apply(data: ApplyInput) {
    return this.repository.createApplicant(data);
  }
}