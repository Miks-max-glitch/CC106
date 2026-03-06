import React from "react";
import { Image, Pressable, SafeAreaView, Text, View } from "react-native";
import styles from "../../styles/AppStyles";

export default function App() {
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={{ uri: "https://i.pravatar.cc/200" }}
        />

        <Text style={styles.name}>Robin</Text>
        <Text style={styles.role}>IT Student • React Native Learner</Text>

        <Pressable style={styles.btn} onPress={() => alert("Hello from Robin Web!")}>
          <Text style={styles.btnText}>Say Hello</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
