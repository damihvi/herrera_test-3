import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  Button,
} from "react-native";

interface Dish {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
}

export default function MenuDiaScreen() {
  const [search, setSearch] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [dishes, setDishes] = React.useState<Dish[]>([]);

  const fetchDishes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      if (!response.ok) {
        throw new Error("error al conseguir los datos");
      }
      const data = await response.json();
      if (data.meals) {
        setDishes(data.meals);
      } else {
        setDishes([]);
      }
    } catch (e) {
      setError("Error al conseguir los datos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú del día (API)</Text>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar (ej.: chicken, beef, pasta), solo busca en ingles"
        style={styles.input}
      />

      <Button title="Buscar" onPress={fetchDishes} />

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={dishes}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.strMealThumb }} style={styles.image} />
              <Text style={styles.name}>{item.strMeal}</Text>
              {item.strCategory && (
                <Text style={styles.category}>{item.strCategory}</Text>
              )}
              {item.strArea && (
                <Text style={styles.area}>lugar: {item.strArea}</Text>
              )}
              {item.strInstructions && (
                <Text style={styles.instructions} numberOfLines={2}>
                  Instrucciones: {item.strInstructions}
                </Text>
              )}
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No se encontraron resultados.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
  title: { fontSize: 22, fontWeight: "900" },
  input: {
    marginTop: 12,
    marginBottom: 12,
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
  },
  error: { color: "#c62828", fontWeight: "800", marginTop: 12 },
  card: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    alignItems: "center",
  },
  image: { width: 100, height: 100, borderRadius: 8 },
  name: { fontSize: 16, fontWeight: "800", marginTop: 8 },
  category: { fontSize: 14, color: "#666", marginTop: 4 },
  area: { fontSize: 14, color: "#666", marginTop: 4 },
  instructions: { fontSize: 12, color: "#666", marginTop: 4 },
  empty: { color: "#666", fontWeight: "700", paddingVertical: 14 },
});