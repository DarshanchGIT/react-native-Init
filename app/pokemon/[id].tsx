import { useEffect, useState } from "react";
import { ScrollView, Text, View, Image, StyleSheet, Dimensions } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { PokemonDetail } from "../types/pokemon";
import { getSinglePokemon } from "../service/fetchPokemon";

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

export default function PokemonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getSinglePokemon(Number(id));
      setPokemon(res);
    };
    fetchData();
  }, [id]);

  if (!pokemon) {
    return (
      <View style={[styles.loading, { backgroundColor: "#E8E8E8" }]}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const primaryType = pokemon.types[0]?.type.name || "normal";
  const bgColor = typeColors[primaryType] || "#E8E8E8";

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.header}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default }}
            style={styles.image}
          />
        </View>
        
        <Text style={styles.id}>#{pokemon.id.toString().padStart(3, '0')}</Text>
        <Text style={styles.name}>{pokemon.name}</Text>
        
        <View style={styles.typesContainer}>
          {pokemon.types.map((t) => (
            <View key={t.slot} style={styles.typeBadge}>
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{pokemon.height / 10}</Text>
          <Text style={styles.statLabel}>Height</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{pokemon.weight / 10}</Text>
          <Text style={styles.statLabel}>Weight</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Base Stats</Text>
        {pokemon.stats.map((stat) => (
          <View key={stat.stat.name} style={styles.statRow}>
            <Text style={styles.statName}>{stat.stat.name}</Text>
            <View style={styles.statBarContainer}>
              <View 
                style={[
                  styles.statBar, 
                  { width: `${Math.min(stat.base_stat, 100)}%` }
                ]} 
              />
            </View>
            <Text style={styles.statNumber}>{stat.base_stat}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Abilities</Text>
        {pokemon.abilities.map((ability) => (
          <View key={ability.slot} style={styles.abilityCard}>
            <Text style={styles.abilityText}>
              {ability.ability.name}
              {ability.is_hidden ? " (Hidden)" : ""}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.spritesSection}>
        <Text style={styles.sectionTitle}>Sprites</Text>
        <View style={styles.spritesRow}>
          {pokemon.sprites.front_default && (
            <View style={styles.spriteContainer}>
              <Image source={{ uri: pokemon.sprites.front_default }} style={styles.sprite} />
              <Text style={styles.spriteLabel}>Front</Text>
            </View>
          )}
          {pokemon.sprites.back_default && (
            <View style={styles.spriteContainer}>
              <Image source={{ uri: pokemon.sprites.back_default }} style={styles.sprite} />
              <Text style={styles.spriteLabel}>Back</Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 18,
    color: "#666",
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
  },
  imageContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.7)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  image: {
    width: 170,
    height: 170,
  },
  id: {
    fontSize: 16,
    color: "#666",
    fontWeight: "600",
  },
  name: {
    fontSize: 36,
    fontWeight: "bold",
    textTransform: "capitalize",
    color: "#333",
    marginBottom: 12,
  },
  typesContainer: {
    flexDirection: "row",
    gap: 10,
  },
  typeBadge: {
    backgroundColor: "rgba(255,255,255,0.8)",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  typeText: {
    fontSize: 14,
    fontWeight: "700",
    textTransform: "capitalize",
    color: "#444",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    minWidth: 100,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  section: {
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  statName: {
    width: 80,
    fontSize: 14,
    textTransform: "capitalize",
    color: "#555",
  },
  statBarContainer: {
    flex: 1,
    height: 10,
    backgroundColor: "#ddd",
    borderRadius: 5,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  statBar: {
    height: "100%",
    backgroundColor: "#FF6B6B",
    borderRadius: 5,
  },
  statNumber: {
    width: 35,
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    textAlign: "right",
  },
  abilityCard: {
    backgroundColor: "rgba(255,255,255,0.5)",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  abilityText: {
    fontSize: 16,
    textTransform: "capitalize",
    color: "#444",
  },
  spritesSection: {
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 24,
    padding: 20,
    marginBottom: 30,
  },
  spritesRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  spriteContainer: {
    alignItems: "center",
  },
  sprite: {
    width: 100,
    height: 100,
  },
  spriteLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
});
