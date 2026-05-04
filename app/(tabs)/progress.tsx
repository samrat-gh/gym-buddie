import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import {
  getPersonalRecords,
  getWorkoutLogs,
  initDB,
  type WorkoutLog,
} from "@/lib/db";

const accent = "#F97316";
const ink = "#111827";
const bg = "#F7F4EF";
const muted = "#6B7280";

type RecordItem = Awaited<ReturnType<typeof getPersonalRecords>>[number];

export default function ProgressScreen() {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [records, setRecords] = useState<RecordItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function load() {
        await initDB();
        const [nextLogs, nextRecords] = await Promise.all([
          getWorkoutLogs(30),
          getPersonalRecords(),
        ]);

        if (active) {
          setLogs(nextLogs);
          setRecords(nextRecords.slice(0, 8));
        }
      }

      load().catch(console.warn);

      return () => {
        active = false;
      };
    }, []),
  );

  const totalSets = logs.reduce(
    (total, log) =>
      total +
      log.entries.reduce((entryTotal, entry) => entryTotal + entry.sets.filter((set) => set.done).length, 0),
    0,
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <ThemedText style={styles.kicker}>Progress</ThemedText>
        <ThemedText style={styles.title}>Training Log</ThemedText>
        <ThemedText style={styles.subtitle}>
          Track consistency, recent sessions, and your best logged lifts.
        </ThemedText>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <ThemedText style={styles.summaryValue}>{logs.length}</ThemedText>
          <ThemedText style={styles.summaryLabel}>Sessions</ThemedText>
        </View>
        <View style={styles.summaryCard}>
          <ThemedText style={styles.summaryValue}>{totalSets}</ThemedText>
          <ThemedText style={styles.summaryLabel}>Done Sets</ThemedText>
        </View>
        <View style={styles.summaryCard}>
          <ThemedText style={styles.summaryValue}>{records.length}</ThemedText>
          <ThemedText style={styles.summaryLabel}>PR Lifts</ThemedText>
        </View>
      </View>

      <ThemedText style={styles.sectionTitle}>Personal Records</ThemedText>
      {records.length === 0 ? (
        <EmptyState text="Log a workout with weights to start building your record board." />
      ) : (
        records.map((record) => (
          <View key={`${record.exerciseName}-${record.date}`} style={styles.recordCard}>
            <View style={styles.recordBadge}>
              <ThemedText style={styles.recordBadgeText}>PR</ThemedText>
            </View>
            <View style={styles.recordCopy}>
              <ThemedText style={styles.recordName}>{record.exerciseName}</ThemedText>
              <ThemedText style={styles.recordMeta}>{record.date}</ThemedText>
            </View>
            <View style={styles.recordLift}>
              <ThemedText style={styles.recordWeight}>{record.weight} kg</ThemedText>
              <ThemedText style={styles.recordMeta}>x {record.reps}</ThemedText>
            </View>
          </View>
        ))
      )}

      <ThemedText style={styles.sectionTitle}>Recent Sessions</ThemedText>
      {logs.length === 0 ? (
        <EmptyState text="No sessions saved yet. Hit the Today tab after your next workout." />
      ) : (
        logs.map((log) => {
          const doneSets = log.entries.reduce(
            (total, entry) => total + entry.sets.filter((set) => set.done).length,
            0,
          );

          return (
            <View key={log.id} style={styles.sessionCard}>
              <View style={styles.sessionTop}>
                <View>
                  <ThemedText style={styles.sessionTitle}>{log.day}</ThemedText>
                  <ThemedText style={styles.sessionDate}>{log.date}</ThemedText>
                </View>
                <ThemedText style={styles.sessionPill}>{doneSets} sets</ThemedText>
              </View>
              {log.notes ? <ThemedText style={styles.sessionNotes}>{log.notes}</ThemedText> : null}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <View style={styles.emptyCard}>
      <ThemedText style={styles.emptyText}>{text}</ThemedText>
    </View>
  );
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
  summaryRow: {
    flexDirection: "row",
    gap: 8,
  },
  summaryCard: {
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
    fontWeight: "800",
    marginTop: 2,
  },
  sectionTitle: {
    color: ink,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 6,
  },
  recordCard: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    padding: 12,
  },
  recordBadge: {
    alignItems: "center",
    backgroundColor: "#FFF7ED",
    borderRadius: 8,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  recordBadgeText: {
    color: accent,
    fontWeight: "900",
  },
  recordCopy: {
    flex: 1,
  },
  recordName: {
    color: ink,
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 20,
  },
  recordMeta: {
    color: muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  recordLift: {
    alignItems: "flex-end",
  },
  recordWeight: {
    color: ink,
    fontSize: 16,
    fontWeight: "900",
  },
  sessionCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
  },
  sessionTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  sessionTitle: {
    color: ink,
    fontSize: 17,
    fontWeight: "900",
  },
  sessionDate: {
    color: muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2,
  },
  sessionPill: {
    backgroundColor: "#ECFDF5",
    borderRadius: 6,
    color: "#047857",
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  sessionNotes: {
    color: muted,
    fontSize: 14,
    marginTop: 10,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E7E5E4",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  emptyText: {
    color: muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
