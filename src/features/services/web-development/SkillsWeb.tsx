import { getSkillsData } from "@/lib/skillsData";
import SkillsDisplay from "@/components/ui/SkillsDisplay";

export default async function SkillsWeb() {
  const data = await getSkillsData();
  return <SkillsDisplay categories={data.skillsWeb} />;
}
