import type { Skill } from '@/data/resume/skills';
import { groupSkills } from '@/lib/resumeJson';

import SkillTag from './Skills/SkillTag';

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  const groups = groupSkills(skills);

  return (
    <div className="skills">
      <div className="section-header">
        <h2 className="section-heading">Skills</h2>
      </div>

      <div className="skill-groups">
        {groups.map((group) => (
          <div key={group.name} className="skill-group">
            <h3 className="skill-group-title">{group.name}</h3>
            <ul className="skill-tags">
              {group.skills.map((skill) => (
                <SkillTag key={skill.title} data={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}