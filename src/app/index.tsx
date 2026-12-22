import { Text, View } from "react-native";

const matches = [
  { id: 1, league: "PL", home: "Arsenal", away: "Chelsea" },
  { id: 2, league: "PD", home: "Barcelona", away: "Sevilla" },
  { id: 3, league: "PL", home: "Spurs", away: "Everton" },
];

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {matches.filter((match) => match.league === "PL").map((match) => (
        <Text key={match.id}>{match.home} vs {match.away}</Text>
      ))}
    </View>
  );
}