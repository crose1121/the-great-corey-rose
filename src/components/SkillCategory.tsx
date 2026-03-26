import { SkillCategory as SkillCategoryType } from "@/types";
import styles from "./SkillCategory.module.css";

interface SkillCategoryProps {
  category: SkillCategoryType;
}

export default function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <div className={styles.category}>
      <h3 className={styles.label}>{category.label}</h3>
      <div className={styles.skills}>
        {category.skills.map((skill) => (
          <span key={skill} className={styles.chip}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
