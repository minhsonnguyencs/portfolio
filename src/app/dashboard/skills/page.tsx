import { getSkillsData } from "@/lib/skillsData";
import SkillsEditor from "./SkillsEditor";

export default async function SkillsDashboardPage() {
  const data = await getSkillsData();
  return <SkillsEditor initialData={data} />;
}
