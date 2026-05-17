import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

type artist = {
  name: string;
  origin: string;
  yearsActive: string;
  type: string;
  members?: string[];
  pastMembers?: string[];
}


export default function FooFighters() {
  const artists = new Map<string, artist>();
  const { id } = useLocalSearchParams<{ id: string; }>();
  artists.set("1", {
    name: "Foo Fighters", 
    origin: "Seattle, Washington, U.S.", 
    yearsActive: "1994-present", 
    type: "Band", 
    members: ["Dave Grohl", "Nate Mendel", "Pat Smear", "Chris Shiflett", "Rami Jaffee", "Ilan Rubin"],
    pastMembers: ["William Goldsmith", "Franz Stahl", "Taylor Hawkins", "Josh Freese"]
  });
  artists.set("2", {
    name: "Black Sabbath", 
    origin: "Birmingham, England", 
    yearsActive: "1968-2006 | 2011-2017 | 2025", 
    type: "Band", 
    pastMembers: ["Tony Iommi", "Bill Ward", "Geezer Butler", "Ozzy Osbourne", "Dave Walker", "Ronnie James Dio", "Geoff Nicholls", "Craig Gruber", "Vinny Appice", "Ian Gillan", "Bev Bevan", "Ron Keel", "David Donato", "Eric Singer", "Jeff Fenholt", "Gordon Copley", "Dave Spitz", "Glenn Hughes", "Ray Gillen", "Tony Martin", "Cozy Powell", "Neil Murray", "Bobby Rondinelli"]
  });
  artists.set("3", {
    name: "Low Roar", 
    origin: "Reykjavík, Iceland", 
    yearsActive: "2011-2022", 
    type: "Band", 
    pastMembers: ["Ryan Karazija", "Andrew Scheps", "Mike Lindsay", "Logi Guõmundsson", "Leifur Björnsson", "David Knight", "Alton San Giovanni", "Ross Blake"]
  });
  const [selected, setSelected] = useState<artist>();

  useEffect(() => {
    console.log(`${id}`);
    setSelected(artists.get(id));
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText style={styles.title}>{selected?.name}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText style={styles.detail}>Origin: {selected?.origin}</ThemedText>
        <ThemedText style={styles.detail}>Years active: {selected?.yearsActive}</ThemedText>
        <ThemedText style={styles.detail}>Type: {selected?.type}</ThemedText>
        {selected?.members && (
          <ThemedView>
            <ThemedText style={styles.detail}>Members</ThemedText>
            {selected?.members?.map((member) => (
              <ThemedText key={member}>{member}</ThemedText>
            ))}
          </ThemedView>
        )}
        <ThemedView>
          <ThemedText style={styles.detail}>Past members</ThemedText>
          {selected?.pastMembers?.map((member) => (
            <ThemedText key={member}>{member}</ThemedText>
          ))}
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: "5%",
    paddingVertical: "2%"
  },
  titleContainer: {
    height: "5%",
  },
  title: {
    fontSize: 30,
    height: "100%"
  },
  stepContainer: {
    flex: 4,
    gap: 8,
    marginBottom: 8,
  },
  detail: {
    fontWeight: "bold"
  }
});