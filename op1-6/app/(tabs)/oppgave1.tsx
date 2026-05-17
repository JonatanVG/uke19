import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";

import { useState } from "react";

export default function TabOneScreen() {
  const [valgtFelt, setValgtFelt] = useState<"A" | "B" | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Velg et felt</Text>

      <Pressable
        style={[
          styles.felt,
          valgtFelt === "A" && styles.aktivtFelt,
        ]}
        onPress={() => setValgtFelt("A")}
      >
        <Text style={styles.feltTekst}>Felt A</Text>
      </Pressable>

      <Pressable
        style={[
          styles.felt,
          valgtFelt === "B" && styles.aktivtFelt,
        ]}
        onPress={() => setValgtFelt("B")}
      >
        <Text style={styles.feltTekst}>Felt B</Text>
      </Pressable>


      {valgtFelt && (
        <View style={styles.resultat}>
          <Text>Du har valgt: {valgtFelt}</Text>
        </View>
      )}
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
    backgroundColor: "#4CAF50",
  },
  feltTekst: {
    fontSize: 18,
    textAlign: "center",
    color: "#000",
  },
  resultat: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#eee",
    borderRadius: 8,
    alignItems: "center",
  },
});