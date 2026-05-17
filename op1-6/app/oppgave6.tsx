import React from "react";
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Link, router, useLocalSearchParams } from "expo-router";

export default function HiddenScreen() {
  const params = useLocalSearchParams<{ data?: string }>();

  return (
    <View>
      <Text></Text>
      <Link href="/">goto home</Link>
    </View>
  )
}