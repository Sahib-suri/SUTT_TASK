import { StyleSheet, Text, View } from "react-native";

type MatchRowProps = {
  home: string;
  away: string;
  homeScore?: number | null;
  awayScore?: number | null;
};

export function MatchRow({ home, away, homeScore, awayScore }: MatchRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.home}>{home}</Text>
      <Text style={styles.middle}>{homeScore != null ? `${homeScore} - ${awayScore}` : "vs"}</Text>
      <Text style={styles.away}>{away}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", padding: 16, backgroundColor: "white" },
  home: { flex: 1, textAlign: "right" },
  middle: { width: 60, textAlign: "center" },
  away: { flex: 1 },
});