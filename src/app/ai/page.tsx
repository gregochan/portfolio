import { AiPage, aiMetadata } from "@/components/site/ai-page";
import { aiEn } from "@/config/ai";

export const metadata = aiMetadata(aiEn);

export default function Page() {
  return <AiPage c={aiEn} />;
}
