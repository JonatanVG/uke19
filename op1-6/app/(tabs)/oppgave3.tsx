import { View, Text, StyleSheet, Pressable } from "react-native";

import { useState, useEffect } from "react";

export default function TabThreeScreen() {
  const [valgtFelt, setValgtFelt] = useState<number | null>(null);
  const karakterer = [1, 2, 3, 4, 5, 6];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Velg et felt</Text>

      {/* For loop lager en Pressable for hver karakter i karakterer*/}
      {karakterer.map((karakter) => (
        <Pressable
          style={[
            styles.felt,
            valgtFelt === karakter && styles.aktivtFelt
          ]}
          onPress={() => {
            setValgtFelt(karakter);
            if (karakter === 1) console.log("Trykket på første felt");
          }}
          key={karakter}
        >
          {/* IIFE (Immediately Invoked Function Expression) funksjon. Kjører med en gang elementet blir skapt. */}
          {(() => {
            // useEffect kjører en gang for hvert element.
            useEffect(() => {
              if (karakter === 1) console.log("Koden for første felt");
            }, []);
            return null;
          })()}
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