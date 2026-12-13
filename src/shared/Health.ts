import {MICROFEED_VERSION} from "./Version";

export interface HealthStatus {
  status: "ok";
  version: string;
}

export function buildHealthStatus(
  version: string = MICROFEED_VERSION,
): HealthStatus {
  return {
    status: "ok",
    version,
  };
}
