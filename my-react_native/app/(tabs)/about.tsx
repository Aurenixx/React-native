import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const colors = {
  background: "#f0f6ff",
  card: "#ffffff",
  primary: "#1e3a8a",
  accent: "#38bdf8",
  text: "#0f172a",
  muted: "#64748b",
};

const skills = [
  { id: "1", label: "JavaScript", icon: "logo-javascript" },
  { id: "2", label: "React Native", icon: "logo-react" },
  { id: "3", label: "UI/UX дизайн", icon: "color-palette" },
  { id: "4", label: "Графіка та малювання", icon: "brush" },
];

export default function AboutScreen() {
  const handleThank = () => {
    Alert.alert("Дякую за перегляд!", "Сподіваюся, моя сторінка була цікавою 😄");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Мене звати Андрій</Text>
      <Text style={styles.subtitle}>Трохи про мене</Text>

      <View style={styles.profileCard}>
        <Image
          source={{ uri: "https://forum-ru-cdn.warthunder.com/original/3X/a/f/af62d76a2d92797df0711e6a94d319490936f3a1.jpeg" }}
          style={styles.avatar}
          accessible
          accessibilityLabel="Аватар"
        />
        <View style={styles.profileText}>
          <Text style={styles.description}>
            Я захоплююся програмуванням. У вільний час граю в комп'ютерні ігри, гуляю
            містом і вчуся новим інструментам.
          </Text>
          <TouchableOpacity style={styles.button} onPress={handleThank}>
            <Text style={styles.buttonText}>Натисни, щоб привітатися</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.skillsTitle}>Мої навички та інтереси</Text>
      <FlatList
        data={skills}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.skillCard}>
            <Ionicons name={item.icon as any} size={18} color={colors.accent} />
            <Text style={styles.skillText}>{item.label}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    marginBottom: 14,
  },
  profileCard: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 12,
    backgroundColor: colors.accent,
  },
  profileText: {
    flex: 1,
  },
  description: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  skillsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
  },
  list: {
    paddingBottom: 24,
  },
  skillCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: colors.card,
  },
  skillText: {
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },
});
