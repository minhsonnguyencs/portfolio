"use client";

import React, { useState } from "react";
import { getSkillIcon } from "@/lib/skillIcons";
import type { SkillCategory, CategoryColors } from "@/types/skills";

function SkillBadge({
  iconName,
  iconColor,
  name,
  colors,
}: {
  iconName: string;
  iconColor?: string;
  name: string;
  colors: CategoryColors;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        color: colors.textColor,
        boxShadow: hovered ? `0 0 14px 3px ${colors.glow}` : "none",
        transform: hovered ? "translateY(-3px) scale(1.08)" : "none",
        filter: hovered ? "brightness(1.25)" : "none",
        transition:
          "transform 0.2s cubic-bezier(.34,1.56,.64,1), box-shadow 0.2s ease, filter 0.2s ease",
      }}
      className="rounded-lg px-3 py-1.5 flex items-center gap-2 cursor-default select-none"
    >
      <span className="text-base flex items-center">
        {getSkillIcon(iconName, iconColor)}
      </span>
      <span className="text-xs font-semibold">{name}</span>
    </div>
  );
}

export default function SkillsDisplay({
  categories,
}: {
  categories: SkillCategory[];
}) {
  return (
    <div
      id="skills"
      className="mt-16 py-8 px-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl w-fit max-w-full mx-auto"
    >
      <h2 className="text-center mb-[50px] text-[clamp(1.75rem,3vw,2.5rem)] font-bold relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
        Technologies
      </h2>

      <div className="flex flex-col gap-5">
        {categories.map((cat, i) => (
          <div key={cat.label}>
            <div
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: cat.colors.headerColor }}
            >
              <span className="text-sm flex items-center">
                {getSkillIcon(cat.headerIcon)}
              </span>
              {cat.label}
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <SkillBadge
                  key={skill.name}
                  iconName={skill.icon}
                  iconColor={skill.iconColor}
                  name={skill.name}
                  colors={cat.colors}
                />
              ))}
            </div>

            {i < categories.length - 1 && (
              <div className="mt-5 h-px bg-slate-800" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
