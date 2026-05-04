import { useFocusEffect } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { getTodayWorkoutDay, workoutDays, type WorkoutDay } from "@/constants/routine";
import {
  buildEmptyEntries,
  getLatestLogForExercise,
  initDB,
  saveWorkoutLog,
  type ExerciseLogEntry,
} from "@/lib/db";

const accent = "#F97316";
const ink = "#111827";
const muted = "#6B7280";
const bg = "#F7F4EF";
const panel = "#FFFFFF";

function formatDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export default function TodayScreen() {
  const [selectedDay, setSelectedDay] = useState<WorkoutDay>(getTodayWorkoutDay());
  const [entries, setEntries] = useState<ExerciseLogEntry[]>(() =>
    buildEmptyEntries(getTodayWorkoutDay()),
  );
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [lastLiftMap, setLastLiftMap] = useState<Record<string, string>>({});

  useFocusEffect(
    useCallback(() => {
      initDB().catch(console.warn);
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      let active = true;

      Promise.all(
        entries.map(async (entry) => {
          const latest = await getLatestLogForExercise(entry.exerciseId);
          const bestSet = latest?.entry.sets.find((set) => set.weight || set.reps);

          return [
            entry.exerciseId,
            latest && bestSet
              ? `${bestSet.weight || "-"} kg x ${bestSet.reps || "-"} on ${latest.log.date}`
              : "No previous log",
          ] as const;
        }),
      )
        .then((pairs) => {
          if (active) {
            setLastLiftMap(Object.fromEntries(pairs));
          }
        })
        .catch(console.warn);

      return () => {
        active = false;
      };
    }, [entries]),
  );

  const completedSets = useMemo(
    () => entries.reduce((total, entry) => total + entry.sets.filter((set) => set.done).length, 0),
    [entries],
  );
  const totalSets = useMemo(
    () => entries.reduce((total, entry) => total + entry.sets.length, 0),
    [entries],
  );

  function changeDay(day: WorkoutDay) {
    setSelectedDay(day);
    setEntries(buildEmptyEntries(day));
    setNotes("");
  }

  function updateSet(
    exerciseIndex: number,
    setIndex: number,
    field: "weight" | "reps" | "done",
    value: string | boolean,
  ) {
    setEntries((current) =>
      current.map((entry, entryIndex) =>
        entryIndex === exerciseIndex
          ? {
              ...entry,
              sets: entry.sets.map((set, currentSetIndex) =>
                currentSetIndex === setIndex ? { ...set, [field]: value } : set,
              ),
            }
          : entry,
      ),
    );
  }

  async function saveSession() {
    try {
      setSaving(true);
      await initDB();
      await saveWorkoutLog({
        day: selectedDay,
        date: formatDate(),
        notes,
        entries,
      });

      Alert.alert("Workout saved", "Strong work. Your session is logged.");
    } catch (error) {
      console.warn(error);
      Alert.alert("Could not save workout", String(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <ThemedText style={styles.kicker}>Today</ThemedText>
        <ThemedText style={styles.title}>{selectedDay} Training</ThemedText>
        <ThemedText style={styles.subtitle}>
          {entries.length} exercises, {completedSets}/{totalSets} sets complete
        </ThemedText>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayRail}>
        {workoutDays.map((day) => (
          <Pressable
            key={day}
            onPress={() => changeDay(day)}
            style={[styles.dayChip, selectedDay === day && styles.dayChipActive]}>
            <ThemedText style={[styles.dayChipText, selectedDay === day && styles.dayChipTextActive]}>
              {day.slice(0, 3)}
            </ThemedText>
          </Pressable>
        ))}
      </ScrollView>

      {entries.map((entry, exerciseIndex) => (
        <View key={entry.exerciseId} style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <View style={styles.groupPill}>
              <ThemedText style={styles.groupText}>{entry.group}</ThemedText>
            </View>
            <ThemedText style={styles.previousText}>{lastLiftMap[entry.exerciseId]}</ThemedText>
          </View>

          <ThemedText style={styles.exerciseName}>{entry.exerciseName}</ThemedText>
          {entry.note ? <ThemedText style={styles.note}>{entry.note}</ThemedText> : null}

          <View style={styles.setHeader}>
            <ThemedText style={styles.setHeaderText}>Set</ThemedText>
            <ThemedText style={styles.setHeaderText}>Weight</ThemedText>
            <ThemedText style={styles.setHeaderText}>Reps</ThemedText>
            <ThemedText style={styles.setHeaderText}>Done</ThemedText>
          </View>

          {entry.sets.map((set, setIndex) => (
            <View key={`${entry.exerciseId}-${setIndex}`} style={styles.setRow}>
              <ThemedText style={styles.setNumber}>{setIndex + 1}</ThemedText>
              <TextInput
                keyboardType="decimal-pad"
                placeholder="kg"
                placeholderTextColor="#A8A29E"
                value={set.weight}
                onChangeText={(value) => updateSet(exerciseIndex, setIndex, "weight", value)}
                style={styles.input}
              />
              <TextInput
                keyboardType="number-pad"
                placeholder="reps"
                placeholderTextColor="#A8A29E"
                value={set.reps}
                onChangeText={(value) => updateSet(exerciseIndex, setIndex, "reps", value)}
                style={styles.input}
              />
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: set.done }}
                onPress={() => updateSet(exerciseIndex, setIndex, "done", !set.done)}
                style={[styles.doneButton, set.done && styles.doneButtonActive]}>
                <ThemedText style={[styles.doneText, set.done && styles.doneTextActive]}>
                  {set.done ? "OK" : ""}
                </ThemedText>
              </Pressable>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.notesCard}>
        <ThemedText style={styles.notesLabel}>Session Notes</ThemedText>
        <TextInput
          multiline
          placeholder="Energy, pump, form cues, pain, next target..."
          placeholderTextColor="#A8A29E"
          value={notes}
          onChangeText={setNotes}
          style={styles.notesInput}
        />
      </View>

      <Pressable
        disabled={saving}
        onPress={saveSession}
        style={[styles.saveButton, saving && styles.saveButtonDisabled]}>
        <ThemedText style={styles.saveButtonText}>
          {saving ? "Saving..." : "Save Workout"}
        </ThemedText>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: bg,
  },
  content: {
    gap: 14,
    padding: 18,
    paddingBottom: 36,
  },
  hero: {
    backgroundColor: ink,
    borderRadius: 8,
    padding: 20,
  },
  kicker: {
    color: accent,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0,
    textTransform: "uppercase",
  },
  title: {
    color: "#FFF7ED",
    fontSize: 31,
    fontWeight: "900",
    lineHeight: 36,
    marginTop: 6,
  },
  subtitle: {
    color: "#D6D3D1",
    fontSize: 15,
    marginTop: 8,
  },
  dayRail: {
    marginHorizontal: -18,
    paddingHorizontal: 18,
  },
  dayChip: {
    alignItems: "center",
    backgroundColor: panel,
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    height: 42,
    justifyContent: "center",
    marginRight: 8,
    width: 58,
  },
  dayChipActive: {
    backgroundColor: accent,
    borderColor: accent,
  },
  dayChipText: {
    color: ink,
    fontWeight: "800",
  },
  dayChipTextActive: {
    color: "#FFFFFF",
  },
  exerciseCard: {
    backgroundColor: panel,
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
  },
  exerciseHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  groupPill: {
    backgroundColor: "#ECFDF5",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  groupText: {
    color: "#047857",
    fontSize: 12,
    fontWeight: "900",
  },
  previousText: {
    color: muted,
    flex: 1,
    fontSize: 12,
    textAlign: "right",
  },
  exerciseName: {
    color: ink,
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 24,
    marginTop: 10,
  },
  note: {
    color: muted,
    fontSize: 13,
    marginTop: 4,
  },
  setHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
  },
  setHeaderText: {
    color: muted,
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
  },
  setRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  setNumber: {
    color: ink,
    flex: 1,
    fontWeight: "900",
  },
  input: {
    backgroundColor: "#FAFAF9",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    color: ink,
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    height: 42,
    paddingHorizontal: 10,
  },
  doneButton: {
    alignItems: "center",
    backgroundColor: "#FAFAF9",
    borderColor: "#D6D3D1",
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    height: 42,
    justifyContent: "center",
  },
  doneButtonActive: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  doneText: {
    color: muted,
    fontSize: 18,
    fontWeight: "900",
  },
  doneTextActive: {
    color: "#FFFFFF",
  },
  notesCard: {
    backgroundColor: panel,
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
  },
  notesLabel: {
    color: ink,
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 8,
  },
  notesInput: {
    backgroundColor: "#FAFAF9",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    color: ink,
    minHeight: 86,
    padding: 12,
    textAlignVertical: "top",
  },
  saveButton: {
    alignItems: "center",
    backgroundColor: accent,
    borderRadius: 8,
    height: 54,
    justifyContent: "center",
  },
  saveButtonDisabled: {
    opacity: 0.65,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
});
