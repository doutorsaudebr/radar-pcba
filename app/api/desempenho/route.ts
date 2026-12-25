import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { handleScores } from "../../../lib/radar-scores";

export const dynamic = "force-dynamic";
async function handle(req:Request) {
  const user=await getChatGPTUser();
  return handleScores(req,env.DB,user?.userId);
}
export {handle as GET,handle as POST,handle as DELETE};
