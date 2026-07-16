import { lesson01Exercises } from "./lesson-01.ts";
import { lesson02Exercises } from "./lesson-02.ts";
import { lesson03Exercises } from "./lesson-03.ts";
import { lesson04Exercises } from "./lesson-04.ts";
import { lesson05Exercises } from "./lesson-05.ts";
import { lesson06Exercises, lesson07Exercises, lesson08Exercises, lesson09Exercises, lesson10Exercises } from "./lesson-06-10.ts";
import { lesson11Exercises, lesson12Exercises, lesson13Exercises, lesson14Exercises, lesson15Exercises } from "./lesson-11-15.ts";
import { challengeExercises } from "./challenges.ts";

export const exercises = [...lesson01Exercises, ...lesson02Exercises, ...lesson03Exercises, ...lesson04Exercises, ...lesson05Exercises, ...lesson06Exercises, ...lesson07Exercises, ...lesson08Exercises, ...lesson09Exercises, ...lesson10Exercises, ...lesson11Exercises, ...lesson12Exercises, ...lesson13Exercises, ...lesson14Exercises, ...lesson15Exercises, ...challengeExercises];
export const exercisesByLesson = (lessonId: string) => exercises.filter((exercise) => exercise.lessonId === lessonId).toSorted((a, b) => a.order - b.order);
