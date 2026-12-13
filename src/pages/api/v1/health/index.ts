import type {APIRoute} from "astro";

import {apiHealthResponseSchema} from "@/shared/ApiSchemas";
import {buildHealthStatus} from "@/shared/Health";

function healthResponse(method: string): Response {
  const body = apiHealthResponseSchema.parse(buildHealthStatus());
  return new Response(method === "HEAD" ? null : JSON.stringify(body), {
    headers: {
      "cache-control": "no-store",
      "content-type": "application/json",
    },
  });
}

export const GET: APIRoute = ({request}) => healthResponse(request.method);
export const HEAD: APIRoute = GET;
