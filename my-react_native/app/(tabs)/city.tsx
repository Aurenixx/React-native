import React from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const colors = {
  background: "#f0f6ff",
  card: "#ffffff",
  primary: "#1e3a8a",
  accent: "#38bdf8",
  text: "#0f172a",
  muted: "#64748b",
};

const places = [
  {
    id: "1",
    name: "Площа Ринок",
    description: "Серце Львова з історичними будівлями, крамницями та атмосферою Старого міста.",
    icon: "business",
    image: require("../../assets/images/ploscha-rinok.webp"),
  },
  {
    id: "2",
    name: "Високий Замок",
    description: "Висока точка міста з панорамними видами та романтичними заходами сонця.",
    icon: "school",
    image: require("../../assets/images/castle.jpg"),
  },
  {
    id: "3",
    name: "Львівська опера",
    description: "Велична архітектурна пам'ятка та місце з чудовими виставами.",
    icon: "musical-notes",
    image: require("../../assets/images/opera.jpg"),
  },
  {
    id: "4",
    name: "Парк імені Івана Франка",
    description: "Улюблене місце для прогулянок, книжок та кави на свіжому повітрі.",
    icon: "leaf",
    image: require("../../assets/images/park.jpg"),
  },
];

export default function CityScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Моє місто</Text>
      <Text style={styles.subtitle}>Найцікавіші місця для прогулянок</Text>

      <FlatList
        data={places}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <View style={styles.cardHeader}>
              <Ionicons name={item.icon as any} size={18} color={colors.primary} />
              <Text style={styles.placeName}>{item.name}</Text>
            </View>
            <Text style={styles.placeDescription}>{item.description}</Text>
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
    fontSize: 30,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    marginBottom: 18,
  },
  list: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: colors.card,
    padding: 16,
    marginBottom: 14,
    borderRadius: 14,
    shadowColor: "#000",
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: colors.muted,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  placeName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginLeft: 10,
  },
  placeDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
});
