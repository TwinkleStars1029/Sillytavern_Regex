import { exercises, exercisesByLesson } from "../../content/exercises/index.ts";

export { exercises, exercisesByLesson };
export const getExercisesForLesson = (lessonId: string) => exercisesByLesson(lessonId);
export const getExerciseById = (id: string) => exercises.find((exercise) => exercise.id === id);
