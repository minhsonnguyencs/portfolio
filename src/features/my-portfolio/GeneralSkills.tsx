import { getSkillsData } from "@/lib/skillsData";
import SkillsDisplay from "@/components/ui/SkillsDisplay";

export default async function GeneralSkills() {
  const data = await getSkillsData();
  return <SkillsDisplay categories={data.generalSkills} />;
}
