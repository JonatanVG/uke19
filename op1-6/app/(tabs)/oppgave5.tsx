import { View, Text, StyleSheet, Pressable, ScrollView, TextInput } from "react-native";
import db, { fetchData } from "@/data/db";

import { useEffect, useState } from "react";
import rawData from "@/data/artists.json";

export default function TabFiveScreen() {
  const [valgtFelt, setValgtFelt] = useState<number | null>(null);
  const [rangeringer, setRangeringer] = useState<RankingHistoryRow[]>([]);
  const [rangering, setRangering] = useState<Record<number, number>>({});
  const [curRang, setCurRang] = useState<number>(1);
  const [artistCount, setArtistCount] = useState<number>(0);
  const [data, setData] = useState<Fella[]>([]);

  const isPositionTaken = (pos: number) => {
    return Object.values(rangering).includes(pos);
  }

  const resetSelection = (ranking?: Record<number, number>) => {
    if (ranking) {
      saveRanking(ranking);
    } else {
      setData([]);
    }
    setCurRang(1);
    setRangering({});
  }

  const addIfAbsent = (value: number) => {
    if (rangering[value]) return false;

    let pos = curRang;
    while (isPositionTaken(pos) && pos <= artistCount) {
      pos++;
    }

    const newRang = { ...rangering, [value]: pos };
    setRangering(newRang)
    
    const filledCount = Object.values(newRang).filter(v => v > 0).length;
    if (filledCount >= artistCount) {
      resetSelection(newRang);
    } else {
      setCurRang(pos + 1);
    }
    return true;
  }

  const removeIfApparent = (value: number) => {
    if (!rangering[value]) return false;
    
    const pos = rangering[value];
    if (curRang > pos) setCurRang(pos);

    setRangering(prev => {
      const next = { ...prev };
      delete next[value];
      return next;
    });

    setValgtFelt(null);
    return true;
  }

  const getRankingHistory = (): RankingHistoryRow[] => {
    const rankings = db.getAllSync<{ id: number; ranked_at: string; }>(`
      SELECT id, ranked_at FROM ranking_history ORDER BY ranked_at DESC
    `);

    return rankings.map(r => ({
      ...r,
      entries: db.getAllSync<{ position: number; name: string; }>(`
        SELECT re.position, a.name
        FROM ranking_entries re
        JOIN artists a ON re.artist_id = a.id
        WHERE re.ranking_id = ?
        ORDER BY re.position ASC
      `, [r.id])
    }));
  }

  const saveRanking = (ranking: Record<number, number>) => {
    db.runSync(`INSERT INTO ranking_history DEFAULT VALUES`);
    const rankingId = db.getFirstSync<{ id: number }>(`SELECT last_insert_rowid() as id`)?.id;
    if (rankingId == null) {
      console.log("Failed save");
      resetSelection();
      return;
    }

    Object.entries(ranking).forEach(([artistId, position]) => {
      db.runSync(
        `INSERT INTO ranking_entries (ranking_id, position, artist_id) VALUES (?, ?, ?)`,
        [rankingId, position, Number(artistId)]
      )
    })

    setRangeringer(getRankingHistory());
  }

  const clearDB = () => {
    db.execSync(`DELETE FROM ranking_history;`);
    db.execSync(`DELETE FROM sqlite_sequence WHERE name='ranking_history';`);
    db.execSync(`DELETE FROM ranking_entries;`);
    db.execSync(`DELETE FROM sqlite_sequence WHERE name='ranking_entries';`);
    resetSelection();
    setRangeringer([]);
    setArtistCount(0);
    fetchData(0).then(() => afterFetch(0));
  }

  const afterFetch = (num: number) => {
    const dbDat = db.getAllSync<Fella>(`
      SELECT * FROM artists ORDER BY id LIMIT ${num}
    `);
    setData(dbDat);
  }

  useEffect(() => {
    setRangeringer(getRankingHistory());
    fetchData(artistCount).then(() => afterFetch(artistCount));
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.title}>Kjente Artister</Text>
        <TextInput 
          keyboardType="number-pad" 
          style={styles.numInput}
          value={artistCount.toString()}
          onChangeText={(numArtist) => {
            var artNum = Number(numArtist);
            if (artNum > 15) artNum = 15;
            setArtistCount(artNum);
          }}
          onEndEditing={() => {
            resetSelection();
            fetchData(artistCount).then(() => afterFetch(artistCount));
          }}
        />
        <View style={[styles.resultat, { opacity: valgtFelt ? 1 : 0 }]}>
          <Text style={{ fontStyle: "italic" }}>Valgt artist: {data.find(guy => guy.id == valgtFelt)?.name ?? ""}</Text>
        </View>
      </View>
      <ScrollView 
        style={styles.feltContainer}
        showsVerticalScrollIndicator={true}
      >
        {/* For loop lager en Pressable for hver karakter i karakterer*/}
        {data.map((fella) => (
          <Pressable
            style={[
              styles.felt,
              rangering[fella.id] && rangering[fella.id] !== null ? styles.aktivtFelt : { backgroundColor: !rangering[fella.id] ? "#ddd" : "#6e6e6e" }
            ]}
            onPress={() => {
              if (addIfAbsent(fella.id)) {
                setValgtFelt(fella.id);
              }
              else {
                removeIfApparent(fella.id);
                setValgtFelt(null);
              }
            }}
            key={fella.id}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={styles.feltTekst}>{fella.name}</Text>
              <Text style={styles.feltTekst}>nr.{rangering[fella.id]}</Text>
            </View>
          </Pressable>
        ))}
        <Pressable
          style={styles.felt}
          onPress={() => clearDB()}
        >
          <View>
            <Text style={styles.feltTekst}>Clear DB</Text>
          </View>
        </Pressable>
      </ScrollView>
      <View style={styles.resultater}>
        <ScrollView 
          style={styles.resultater}
          showsVerticalScrollIndicator={true}  
        >
          {rangeringer?.map((ranger) => (
            <View style={styles.gammeltResultat} key={ranger.id}>
              <Text>Tid: {ranger.ranked_at}</Text>
              {ranger.entries.map(entry => (
                <Text key={entry.position}>{entry.position}. {entry.name}</Text>
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: "2%",
    backgroundColor: "#FFF",
    paddingTop: "10%",
  },
  topContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    paddingHorizontal: "15%"
  },
  title: {
    fontSize: 22,
    textAlign: "center",
  },
  numInput: {
    width: "35%",
    backgroundColor: "#ddd",
    borderRadius: 5,
  },
  feltContainer: {
    paddingHorizontal: "5%",
  },
  felt: {
    padding: 20,
    backgroundColor: "#ddd",
    marginBottom: 10,
    borderRadius: 8,
  },
  aktivtFelt: {
    backgroundColor: "#63b7df",
  },
  feltTekst: {
    fontSize: 18,
    textAlign: "left",
    color: "#000",
    userSelect: "none",
  },
  resultat: {
    padding: 20,
    borderRadius: 8,
    alignItems: "center",
    userSelect: "none",
    width: "100%",
  },
  resultater: {
    backgroundColor: "#eee",
    padding: "2%",
    paddingHorizontal: "5%",
    height: 200,
  },
  gammeltResultat: { 
    backgroundColor: "#ddd", 
    borderWidth: 1, 
    borderColor: "#c0c0c0", 
    padding: "5%",
    borderRadius: 20,
    marginBottom: "4%",
  }
});