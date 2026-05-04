export type WorkoutDay =
  | "Sunday"
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday";

export type Exercise = {
  id: string;
  day: WorkoutDay;
  group: string;
  name: string;
  sets: number;
  reps: string;
  note?: string;
};

export const workoutDays: WorkoutDay[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

export const routine: Exercise[] = [
  { id: "sun-chest-flat-db-press", day: "Sunday", group: "Chest", name: "Flat Dumbbell Press", sets: 3, reps: "12" },
  { id: "sun-incline-db-fly", day: "Sunday", group: "Chest", name: "Incline Dumbbell Fly", sets: 3, reps: "12" },
  { id: "sun-chest-press-close", day: "Sunday", group: "Chest", name: "Chest Press Machine (Close)", sets: 3, reps: "15" },
  { id: "sun-db-front-raise", day: "Sunday", group: "Shoulders", name: "Dumbbell Front Raise", sets: 3, reps: "12" },
  { id: "sun-db-skullcrusher", day: "Sunday", group: "Triceps", name: "Dumbbell Skullcrusher", sets: 3, reps: "12" },
  { id: "sun-normal-pushdown", day: "Sunday", group: "Triceps", name: "Normal Pushdown", sets: 3, reps: "15" },
  { id: "sun-seated-db-extension", day: "Sunday", group: "Triceps", name: "Seated Dumbbell Extension", sets: 3, reps: "12" },

  { id: "mon-barbell-row", day: "Monday", group: "Back", name: "Bent over Barbell Row", sets: 3, reps: "10" },
  { id: "mon-chest-support-row-close", day: "Monday", group: "Back", name: "Chest Support Machine Row (Close)", sets: 3, reps: "12" },
  { id: "mon-normal-lats-pulldown", day: "Monday", group: "Back", name: "Normal Lats Pulldown", sets: 3, reps: "10" },
  { id: "mon-cable-lat-pullover", day: "Monday", group: "Back", name: "Cable Lat Pullover", sets: 3, reps: "12" },
  { id: "mon-standing-barbell-curl", day: "Monday", group: "Biceps", name: "Standing Barbell Curl", sets: 3, reps: "12" },
  { id: "mon-db-hammer-curl", day: "Monday", group: "Biceps", name: "Dumbbell Hammer Curl", sets: 3, reps: "15" },
  { id: "mon-reverse-cable-curl", day: "Monday", group: "Biceps", name: "Reverse Cable Curl", sets: 2, reps: "12" },
  { id: "mon-abs", day: "Monday", group: "Abs", name: "Situps, Lying Leg Raise (Alternate), Plank", sets: 3, reps: "failure", note: "Plank: 3 sets to failure" },

  { id: "tue-seated-db-press", day: "Tuesday", group: "Shoulders", name: "Seated Dumbbell Press", sets: 3, reps: "12" },
  { id: "tue-db-side-raise", day: "Tuesday", group: "Shoulders", name: "Dumbbell Side Raise", sets: 3, reps: "15" },
  { id: "tue-reverse-pec-deck", day: "Tuesday", group: "Shoulders", name: "Reverse Pec Deck Fly", sets: 3, reps: "12" },
  { id: "tue-db-shrug", day: "Tuesday", group: "Traps", name: "Dumbbell Shrug", sets: 3, reps: "10" },
  { id: "tue-leg-press", day: "Tuesday", group: "Legs", name: "Leg Press", sets: 3, reps: "12" },
  { id: "tue-db-lunges", day: "Tuesday", group: "Legs", name: "Dumbbell Lunges", sets: 3, reps: "per side" },
  { id: "tue-hamstring-curl", day: "Tuesday", group: "Legs", name: "Hamstring Curl", sets: 3, reps: "12" },
  { id: "tue-seated-calf-raises", day: "Tuesday", group: "Calves", name: "Seated Calf Raises", sets: 3, reps: "15" },

  { id: "wed-incline-db-press", day: "Wednesday", group: "Chest", name: "Incline Dumbbell Press", sets: 3, reps: "12" },
  { id: "wed-pec-deck-fly", day: "Wednesday", group: "Chest", name: "Pec Deck Fly", sets: 3, reps: "10" },
  { id: "wed-chest-press-wide", day: "Wednesday", group: "Chest", name: "Chest Press Machine (Wide)", sets: 3, reps: "12" },
  { id: "wed-decline-db-press", day: "Wednesday", group: "Chest", name: "Decline Dumbbell Press", sets: 3, reps: "10" },
  { id: "wed-incline-db-skullcrusher", day: "Wednesday", group: "Triceps", name: "Incline Dumbbell Skullcrusher", sets: 3, reps: "12" },
  { id: "wed-vbar-pushdown", day: "Wednesday", group: "Triceps", name: "V-Bar Pushdown", sets: 3, reps: "12" },
  { id: "wed-db-kickback", day: "Wednesday", group: "Triceps", name: "Dumbbell Kickback", sets: 3, reps: "12" },

  { id: "thu-db-row", day: "Thursday", group: "Back", name: "Bent over Dumbbell Row", sets: 3, reps: "12" },
  { id: "thu-chest-support-row-wide", day: "Thursday", group: "Back", name: "Chest Support Machine Row (Wide)", sets: 3, reps: "10" },
  { id: "thu-vbar-lat-pulldown", day: "Thursday", group: "Back", name: "V-Bar Lat Pulldown", sets: 3, reps: "10" },
  { id: "thu-db-pullover", day: "Thursday", group: "Back", name: "DB Pullover", sets: 3, reps: "10" },
  { id: "thu-seated-db-curl", day: "Thursday", group: "Biceps", name: "Seated DB Curl", sets: 3, reps: "12" },
  { id: "thu-incline-db-hammer", day: "Thursday", group: "Biceps", name: "Incline DB Hammer Curl", sets: 3, reps: "15" },
  { id: "thu-single-db-curl", day: "Thursday", group: "Biceps", name: "Single DB Curl", sets: 3, reps: "12" },
  { id: "thu-abs", day: "Thursday", group: "Abs", name: "Crunches, Heel Touch, Plank", sets: 3, reps: "failure", note: "Crunches: 3 sets, Heel Touch: 3x failure, Plank: 2 sets" },

  { id: "fri-shoulder-press-machine", day: "Friday", group: "Shoulders", name: "Shoulder Press Machine (Close Grip)", sets: 3, reps: "12" },
  { id: "fri-db-front-raise", day: "Friday", group: "Shoulders", name: "DB Front Raise", sets: 3, reps: "12" },
  { id: "fri-face-pull", day: "Friday", group: "Shoulders", name: "Face Pull", sets: 3, reps: "15" },
  { id: "fri-barbell-shrug", day: "Friday", group: "Traps", name: "Barbell Shrug", sets: 3, reps: "10" },
  { id: "fri-hack-squat", day: "Friday", group: "Legs", name: "Hack Squat", sets: 3, reps: "10" },
  { id: "fri-leg-extension", day: "Friday", group: "Legs", name: "Leg Extension", sets: 3, reps: "12" },
  { id: "fri-hamstring-curl", day: "Friday", group: "Legs", name: "Hamstring Curl", sets: 3, reps: "10" },
  { id: "fri-seated-calves-raise", day: "Friday", group: "Calves", name: "Seated Calves Raise", sets: 3, reps: "15" },
];

export function getExercisesForDay(day: WorkoutDay) {
  return routine.filter((exercise) => exercise.day === day);
}

export function getTodayWorkoutDay(date = new Date()): WorkoutDay {
  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

  if (workoutDays.includes(dayName as WorkoutDay)) {
    return dayName as WorkoutDay;
  }

  return "Sunday";
}
