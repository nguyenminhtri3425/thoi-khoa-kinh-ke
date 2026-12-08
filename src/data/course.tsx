import { createContext, useContext } from 'react';
import { DAI_BI, type Course } from '.';

export const CourseContext = createContext<Course>(DAI_BI);

/** Bài đang học (Chú Đại Bi hoặc Tâm Kinh), suy ra từ đường dẫn trong Layout. */
export function useCourse(): Course {
  return useContext(CourseContext);
}

/** Đường dẫn trong bài đang học: p("/hoc/3") → "/dai-bi/hoc/3". */
export function usePath(): (p: string) => string {
  const c = useCourse();
  return (p) => c.base + (p === '/' ? '' : p);
}
