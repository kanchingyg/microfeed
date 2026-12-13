import {describe, expect, it} from "vitest";

import {apiHealthResponseSchema} from "@/shared/ApiSchemas";
import {buildHealthStatus} from "@/shared/Health";
import {MICROFEED_VERSION} from "@/shared/Version";
import {OPENAPI_DOCUMENT} from "@/shared/OpenApiDocument";

describe("public health status", () => {
  it("builds a stable ok payload from the package version", () => {
    expect(buildHealthStatus()).toEqual({
      status: "ok",
      version: MICROFEED_VERSION,
    });
    expect(apiHealthResponseSchema.parse(buildHealthStatus("1.2.3"))).toEqual({
      status: "ok",
      version: "1.2.3",
    });
  });

  it("documents an unauthenticated health route", () => {
    expect(OPENAPI_DOCUMENT.paths?.["/health/"]?.get).toMatchObject({
      operationId: "getHealth",
      security: [],
    });
    expect(OPENAPI_DOCUMENT.paths?.["/health/"]?.head).toMatchObject({
      operationId: "headHealth",
      security: [],
    });
  });
});
