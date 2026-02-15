import { useEffect, useState } from "react";
import { ScrollView, Text, View, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { PokemonDetail } from "./types/pokemon";
import { getPokemons } from "./service/fetchPokemon";

const typeColors: Record<string, string> = {
  fire: "#FFB5B5",
  grass: "#C1E1C1",
  water: "#A5D8FF",
  bug: "#D4F1C5",
  normal: "#E8E8E8",
  electric: "#FFF4C1",
  ground: "#E8D5A3",
  fairy: "#FFD6E0",
  fighting: "#FFB5B5",
  psychic: "#E8C8E8",
  rock: "#E8D5C4",
  ghost: "#E0E0F0",
  ice: "#D4F1F1",
  dragon: "#C8D4FF",
  dark: "#C8C8C8",
  steel: "#D4D4E8",
  flying: "#E8E0F0",
  poison: "#E8C8E8",
};

export default function Index() {
  const [pokemons, setPokemon] = useState<PokemonDetail[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const res = await getPokemons();
      setPokemon(res);
    };
    fetchData();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {pokemons.map((pk) => {
        const type = pk.types[0]?.type.name || "normal";
        const bgColor = typeColors[type] || "#E8E8E8";

        return (
          <TouchableOpacity
            key={pk.id}
            style={[styles.card, { backgroundColor: bgColor }]}
            activeOpacity={0.8}
          >
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: pk.sprites.other["official-artwork"].front_default || pk.sprites.front_default }}
                style={styles.image}
              />
              <Image
                source={{ uri: pk.sprites.back_default }}
                style={styles.image}
              />
            </View>

            <View style={styles.content}>
              <Text style={styles.name}>{pk.name}</Text>

              <View style={styles.typesContainer}>
                {pk.types.map((t) => (
                  <View key={t.slot} style={styles.typeBadge}>
                    <Text style={styles.typeText}>{t.type.name}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                style={styles.button}
                onPress={() => router.push({ pathname: "/pokemon/[id]", params: { id: pk.id.toString() } })}
              >
                <Text style={styles.buttonText}>See Full Details</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    borderRadius: 26,
    padding: 24,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  imageContainer: {
    flexDirection: "row",
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  image: {
    width: 140,
    height: 140,
  },
  content: {
    width: "100%",
    alignItems: "center",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    textTransform: "capitalize",
    color: "#333",
    marginBottom: 10,
  },
  typesContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  typeBadge: {
    backgroundColor: "rgba(255,255,255,0.8)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  typeText: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "capitalize",
    color: "#444",
  },
  button: {
    backgroundColor: "#333",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 24,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
