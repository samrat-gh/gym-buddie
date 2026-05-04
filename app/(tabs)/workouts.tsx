import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import {
  getExercisesForDay,
  workoutDays,
  type Exercise,
  type WorkoutDay,
} from "@/constants/routine";

const accent = "#F97316";
const ink = "#111827";
const bg = "#F7F4EF";
const muted = "#6B7280";

export default function WorkoutsScreen() {
  const [selectedDay, setSelectedDay] = useState<WorkoutDay>("Sunday");
  const exercises = useMemo(() => getExercisesForDay(selectedDay), [selectedDay]);
  const groups = useMemo(() => groupExercises(exercises), [exercises]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <ThemedText style={styles.kicker}>Your Split</ThemedText>
        <ThemedText style={styles.title}>Weekly Workout Plan</ThemedText>
        <ThemedText style={styles.subtitle}>
          Built from your routine sheet. No uploads, no setup, just lift and log.
        </ThemedText>
      </View>

      <View style={styles.dayGrid}>
        {workoutDays.map((day) => (
          <Pressable
            key={day}
            onPress={() => setSelectedDay(day)}
            style={[styles.dayButton, selectedDay === day && styles.dayButtonActive]}>
            <ThemedText style={[styles.dayButtonText, selectedDay === day && styles.dayButtonTextActive]}>
              {day}
            </ThemedText>
            <ThemedText style={[styles.dayCount, selectedDay === day && styles.dayButtonTextActive]}>
              {getExercisesForDay(day).length} moves
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryItem}>
          <ThemedText style={styles.summaryValue}>{exercises.length}</ThemedText>
          <ThemedText style={styles.summaryLabel}>Exercises</ThemedText>
        </View>
        <View style={styles.summaryItem}>
          <ThemedText style={styles.summaryValue}>
            {exercises.reduce((total, item) => total + item.sets, 0)}
          </ThemedText>
          <ThemedText style={styles.summaryLabel}>Working Sets</ThemedText>
        </View>
        <View style={styles.summaryItem}>
          <ThemedText style={styles.summaryValue}>{groups.length}</ThemedText>
          <ThemedText style={styles.summaryLabel}>Muscle Groups</ThemedText>
        </View>
      </View>

      {groups.map(([group, groupExercises]) => (
        <View key={group} style={styles.groupBlock}>
          <ThemedText style={styles.groupTitle}>{group}</ThemedText>
          {groupExercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseRow}>
              <View style={styles.numberBadge}>
                <ThemedText style={styles.numberText}>{index + 1}</ThemedText>
              </View>
              <View style={styles.exerciseCopy}>
                <ThemedText style={styles.exerciseName}>{exercise.name}</ThemedText>
                {exercise.note ? <ThemedText style={styles.note}>{exercise.note}</ThemedText> : null}
              </View>
              <View style={styles.prescription}>
                <ThemedText style={styles.prescriptionMain}>{exercise.sets} x</ThemedText>
                <ThemedText style={styles.prescriptionSub}>{exercise.reps}</ThemedText>
              </View>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

function groupExercises(exercises: Exercise[]) {
  const groups = new Map<string, Exercise[]>();

  exercises.forEach((exercise) => {
    groups.set(exercise.group, [...(groups.get(exercise.group) ?? []), exercise]);
  });

  return Array.from(groups.entries());
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: bg,
    flex: 1,
  },
  content: {
    gap: 14,
    padding: 18,
    paddingBottom: 36,
  },
  header: {
    backgroundColor: ink,
    borderRadius: 8,
    padding: 20,
  },
  kicker: {
    color: accent,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  title: {
    color: "#FFF7ED",
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 36,
    marginTop: 6,
  },
  subtitle: {
    color: "#D6D3D1",
    fontSize: 15,
    marginTop: 8,
  },
  dayGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  dayButton: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 68,
    padding: 10,
    width: "31.8%",
  },
  dayButtonActive: {
    backgroundColor: accent,
    borderColor: accent,
  },
  dayButtonText: {
    color: ink,
    fontSize: 14,
    fontWeight: "900",
  },
  dayButtonTextActive: {
    color: "#FFFFFF",
  },
  dayCount: {
    color: muted,
    fontSize: 12,
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 8,
  },
  summaryItem: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    padding: 12,
  },
  summaryValue: {
    color: ink,
    fontSize: 24,
    fontWeight: "900",
  },
  summaryLabel: {
    color: muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  groupBlock: {
    gap: 8,
  },
  groupTitle: {
    color: ink,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 4,
  },
  exerciseRow: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    padding: 12,
  },
  numberBadge: {
    alignItems: "center",
    backgroundColor: "#FFF7ED",
    borderRadius: 8,
    height: 34,
    justifyContent: "center",
    width: 34,
  },
  numberText: {
    color: accent,
    fontWeight: "900",
  },
  exerciseCopy: {
    flex: 1,
  },
  exerciseName: {
    color: ink,
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 20,
  },
  note: {
    color: muted,
    fontSize: 12,
    marginTop: 2,
  },
  prescription: {
    alignItems: "flex-end",
    minWidth: 58,
  },
  prescriptionMain: {
    color: ink,
    fontSize: 15,
    fontWeight: "900",
  },
  prescriptionSub: {
    color: muted,
    fontSize: 12,
    fontWeight: "800",
  },
});
