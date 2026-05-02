import { getSkillsData } from "@/lib/skillsData";
import SkillsDisplay from "@/components/ui/SkillsDisplay";

export default async function SkillsData() {
  const data = await getSkillsData();
  return <SkillsDisplay categories={data.skillsData} />;
}
