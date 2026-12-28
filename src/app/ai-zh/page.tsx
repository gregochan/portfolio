import { AiPage, aiMetadata } from "@/components/site/ai-page";
import { aiZh } from "@/config/ai";

export const metadata = aiMetadata(aiZh);

export default function Page() {
  return <AiPage c={aiZh} />;
}
