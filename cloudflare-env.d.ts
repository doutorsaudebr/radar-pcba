declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    OPENAI_API_KEY?: string;
    RADAR_OWNER_EMAIL?: string;
    RADAR_AI_ACCESS?: string;
    RADAR_CREDIT_EXPIRY?: string;
  }
}
declare module '*?raw' { const text: string; export default text; }
