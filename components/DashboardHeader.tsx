import React from "react";
import { Text, View } from "react-native";
import styles from "../styles/IndexStyle";

type HeaderProps = {
  total: number;
  done: number;
};

export default function Header({ total, done }: HeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>My Notes</Text>
      <Text style={styles.sub}>
        Total: {total} • Done: {done}
      </Text>
    </View>
  );
}