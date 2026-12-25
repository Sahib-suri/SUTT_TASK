import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MatchRow } from "../components/MatchRow";

const days = ["Yesterday", "Today", "Tomorrow"];

type Match = {
  id: number;
  league: string;
  home: string;
  away: string;
  homeScore?: number | null;
  awayScore?: number | null;
  day: string;
};

const matches: Match[] = [
  { id: 1, league: "PL", home: "Arsenal", away: "Chelsea", homeScore: 2, awayScore: 0, day: "Today" },
  { id: 2, league: "PD", home: "Barcelona", away: "Sevilla", day: "Today" },
  { id: 3, league: "PL", home: "Spurs", away: "Everton", day: "Tomorrow" },
];

export default function Index() {
  const [selectedDay, setSelectedDay] = useState("Today");
  const daymatches = matches.filter((match) => match.day === selectedDay);
  const grouped: Record<string, Match[]> = {};
  for (const match of daymatches){
    grouped[match.league] ??= [];
    grouped[match.league].push(match);
  }
  return (
    <View style={{ flex: 1, justifyContent: "center" }}>
      <View style={{ flexDirection: "row", justifyContent: "space-around", padding: 16 }}>
        {days.map((day) => (
          <Pressable key={day} onPress={() => setSelectedDay(day)}>
            <Text style={{ fontWeight: day === selectedDay ? "bold" : "normal" }}>{day}</Text>
          </Pressable>
        ))}
      </View>
      {Object.entries(grouped).map(([league, leagueMatches]) => (
        <View key={league}>
          <Text>{league}</Text>
          {leagueMatches.map((match) => (
            <MatchRow
              key={match.id}
              home={match.home}
              away={match.away}
              homeScore={match.homeScore}
              awayScore={match.awayScore}
            />
          ))}
        </View>
      ))}
    </View>
  );
}