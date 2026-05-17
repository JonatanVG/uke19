import { View, Text, StyleSheet, Pressable } from "react-native";

import { useState } from "react";

export default function TabTwoScreen() {
  const [valgtFelt, setValgtFelt] = useState<number | null>(null);
  const karakterer = [1, 2, 3, 4, 5, 6];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Velg et felt</Text>

      {karakterer.map((karakter) => (
        <Pressable
          style={[
            styles.felt,
            valgtFelt === karakter && styles.aktivtFelt
          ]}
          onPress={() => setValgtFelt(karakter)}
          key={karakter}
        >
          <Text style={styles.feltTekst}>{karakter}</Text>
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
  },
  resultat: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#eee",
    borderRadius: 8,
    alignItems: "center",
  },
});