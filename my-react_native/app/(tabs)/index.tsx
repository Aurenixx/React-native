import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const colors = {
  background: "#f0f6ff",
  card: "#ffffff",
  primary: "#1e3a8a",
  accent: "#38bdf8",
  text: "#0f172a",
  muted: "#64748b",
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ласкаво просимо!</Text>
      <Text style={styles.subtitle}>Оберіть сторінку для перегляду</Text>

      <View style={styles.buttons}>
        <Link href="/city" style={styles.link}>
          <Ionicons name="location" size={20} color={colors.primary} />
          <Text style={styles.linkText}>Моє місто</Text>
        </Link>

        <Link href="/about" style={styles.link}>
          <Ionicons name="person" size={20} color={colors.primary} />
          <Text style={styles.linkText}>Про мене</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    marginBottom: 20,
  },
  buttons: {
    marginTop: 8,
  },
  link: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: colors.card,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 14,
  },
  linkText: {
    marginLeft: 12,
    fontSize: 18,
    color: colors.text,
    fontWeight: "600",
  },
});
