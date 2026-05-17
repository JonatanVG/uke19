import { View, Text, StyleSheet, Pressable } from "react-native";

import { useState } from "react";

export default function TabFourScreen() {
  const [valgtFelt, setValgtFelt] = useState<number | null>(null);
  const [antallValgt, setAntallValgt] = useState<Record<number, number>>({});
  const [hold, setHold] = useState<Boolean>(true);
  const karakterer = [0, 7, 1, 2, 3, 4, 5, 6];

  const getKarakterFarge = ((karakter: number, antall: number): string => {
    if ([0, 7].includes(karakter)) return "#ddd";
    if (hold) return "#ddd";

    const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

    if (antall <= 3) {
      // Grå (#ddd) mot lys blå (#63b7df)
      const t = antall / 3;
      const r = Math.round(221 + (99 - 221) * t);
      const g = Math.round(221 + (183 - 221) * t);
      const b = Math.round(221 + (223 - 221) * t);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      // Lys blå (#63b7df) mot grønn (#4CAF50)
      const t = clamp((antall - 3) / 5, 0, 1); // maks på 8 trykk
      const r = Math.round(99 + (76 - 99) * t);
      const g = Math.round(183 + (175 - 183) * t);
      const b = Math.round(221 + (80 - 223) * t);
      return `rgb(${r}, ${g}, ${b})`;
    }
  });

  const getLabel = ((karakter: number): string => {
    if ([0, 7].includes(karakter)) return karakter === 0 ? "Nullstill" : hold ? "Avslutt" : "Start";
    return `${karakter}${antallValgt[karakter] && !hold ? ` - er valgt ${antallValgt[karakter]} gang(er)` : ""}`;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Velg et felt</Text>

      {karakterer.map((karakter) => (
        <Pressable
          style={[
            styles.felt,
            { backgroundColor: getKarakterFarge(karakter, antallValgt[karakter] ?? 0) }
          ]}
          onPress={() => {
            setValgtFelt(karakter);
            if (![0, 7].includes(karakter)) {
              setAntallValgt(prev => ({
                ...prev,
                [karakter]: (prev[karakter] ?? 0) + 1
              }));
            } else {
              if (karakter === 0)
              {
                setAntallValgt({});
              } else {
                setHold(!hold);
              }
            }
          }}
          key={karakter}
        >
          <Text style={styles.feltTekst}>
            {getLabel(karakter)}
          </Text>
        </Pressable>
      ))}

      <View style={[styles.resultat, { opacity: valgtFelt ? 1 : 0 }]}>
        <Text>Du har gitt karakter: {valgtFelt}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#FFF",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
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
    textAlign: "center",
    color: "#000",
    userSelect: "none",
  },
  resultat: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#eee",
    borderRadius: 8,
    alignItems: "center",
    userSelect: "none",
  },
});