import type { IconType } from "react-icons";
import {
  SiDocker,
  SiGithubactions,
  SiLaravel,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  TbApi,
  TbAutomation,
  TbDatabase,
  TbNetwork,
  TbRobot,
  TbSearch,
  TbSettings,
} from "react-icons/tb";

const skillIcons = {
  api: TbApi,
  database: TbDatabase,
  docker: SiDocker,
  erp: TbSettings,
  githubActions: SiGithubactions,
  laravel: SiLaravel,
  nestjs: SiNestjs,
  nextjs: SiNextdotjs,
  oracle: TbDatabase,
  pipeline: TbAutomation,
  prisma: SiPrisma,
  react: SiReact,
  robot: TbRobot,
  search: TbSearch,
  sqlite: SiPostgresql,
  tailwind: SiTailwindcss,
  typescript: SiTypescript,
  workflow: TbNetwork,
} satisfies Record<string, IconType>;

type SkillIconName = keyof typeof skillIcons;

export function SkillIcon({ name }: { name: string }) {
  const Icon = skillIcons[name as SkillIconName] ?? TbSettings;

  return <Icon aria-hidden="true" className="h-5 w-5" />;
}
