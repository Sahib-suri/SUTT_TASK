import { View } from "react-native";
import { MatchRow } from "../components/MatchRow";
const matches = [
  { id: 1, league: "PL", home: "Arsenal", away: "Chelsea" },
  { id: 2, league: "PD", home: "Barcelona", away: "Sevilla" },
  { id: 3, league: "PL", home: "Spurs", away: "Everton" },
];

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center" }}>
      {matches.filter((match) => match.league === "PL").map((match) => (
        <MatchRow key={match.id} home={match.home} away={match.away} />
      ))}
    </View>
  );
}