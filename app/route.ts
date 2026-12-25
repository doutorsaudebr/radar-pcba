import html from "./radar.html?raw";
import tutorPanel from "./tutor.html?raw";
import { getChatGPTUser, chatGPTSignInPath, chatGPTSignOutPath } from "./chatgpt-auth";
import { env } from "cloudflare:workers";
import { registrationState } from "../lib/registrations";

export const dynamic = "force-dynamic";
export async function GET() {
  const user = await getChatGPTUser();
  const page = html.replace("__SESSION__",user ? "member" : "guest")
    .replace("__REGISTRATION__",await registrationState(env,user))
    .replace("__TUTOR_LOGIN__",chatGPTSignInPath("/#tutor"))
    .replace("__TUTOR_SCRIPT__",user ? '<script defer src="/api/tutor/local"></script>' : "")
    .replace("__TUTOR_PANEL__",user ? tutorPanel : "")
    .replace("__LOGIN__",chatGPTSignInPath("/#desempenho"))
    .replace("__LOGOUT__",chatGPTSignOutPath("/"));
  return new Response(page, {headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "private, no-store",
    "Vary": "Cookie",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  }});
}
