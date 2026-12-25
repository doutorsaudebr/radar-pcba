import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../chatgpt-auth';
import {handleRegistration} from '../../../lib/registrations';
export const dynamic="force-dynamic";
async function handle(req:Request){
  return handleRegistration(req,env,await getChatGPTUser());
}
export { handle as POST, handle as DELETE };
