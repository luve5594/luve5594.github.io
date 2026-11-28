import type { Course } from '@/data/resume/courses';
import { smartQuotes } from '@/lib/typography';

export default function Courses({ data }: { data: Course[] }) {
  const rows = [...data].sort((a, b) =>
    a.title.localeCompare(b.title),
  );

  return (
    <div className="courses">
      <div className="section-header">
        <h2 className="section-heading">Selected courses</h2>
      </div>
      <ul className="course-list">
        {rows.map((course) => (
          <li className="course-container" key={course.title}>
            <span className="course-name">
              {smartQuotes(course.title)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}