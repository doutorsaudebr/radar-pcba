import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { handleTutor } from "../../../lib/radar-tutor";
import type { Exam } from "../../../lib/radar-tutor";
import entries from "../../../lib/exams.json";

export const dynamic = "force-dynamic";
async function handle(req:Request) {
  return handleTutor(req,env,await getChatGPTUser(),entries as unknown as Exam[]);
}
export {handle as GET,handle as POST};
