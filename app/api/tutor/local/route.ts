import { getChatGPTUser } from "../../../chatgpt-auth";
import classifier from "../../../../lib/tutor/intencao-radar.js?raw";
import modes from "../../../../lib/tutor/online.js?raw";
import tutor from "../../../../lib/tutor/tutor.js?raw";

export const dynamic = "force-dynamic";
const headers = {
  "Cache-Control": "private, no-store",
  "Vary": "Cookie",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin"
};
const script = ['"use strict";', classifier, modes, tutor].join("\n;\n");

export async function GET() {
  if (!await getChatGPTUser()) {
    return Response.json({state:"signin"}, {status:401, headers});
  }
  return new Response(script, {headers:{...headers, "Content-Type":"text/javascript; charset=utf-8"}});
}
