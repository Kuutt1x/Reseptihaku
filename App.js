import { useState } from "react";
import { StyleSheet,Text,View,TextInput,Pressable,ActivityIndicator,} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import RecipeList from "./RecipeList";
import useFetch from "./useFetch";

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [url, setUrl] = useState(null);

  const { recipes, loading, error } = useFetch(url);

  const onFind = () => {
    const q = keyword.trim();
    if (!q) return;

    setUrl(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
        q
      )}`
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
    
        <View style={styles.header}>
          <TextInput
            style={styles.input}
            placeholder="ingredient"
            value={keyword}
            onChangeText={setKeyword}
            autoCapitalize="none"
            autoCorrect={false}
            onSubmitEditing={onFind}
          />

          <Pressable style={styles.btn} onPress={onFind}>
            <Text style={styles.btnText}>FIND</Text>
          </Pressable>

          {loading && (
            <ActivityIndicator size="large" style={{ marginTop: 12 }} />
          )}

          {error && <Text style={styles.error}>Error: {error}</Text>}
        </View>

       
        <View style={styles.listWrap}>
          <RecipeList recipes={recipes} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
    paddingHorizontal: 16,
  },

  header: {
    alignItems: "center",
  },

  input: {
    fontSize: 18,
    width: 220,
    borderWidth: 1,
    borderColor: "#999",
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 10,
  },

  btn: {
    width: 220,
    marginTop: 10,
    backgroundColor: "#1976D2",
    paddingVertical: 10,
    borderRadius: 4,
    alignItems: "center",
  },
  btnText: { color: "white", fontWeight: "700" },

  error: { marginTop: 10, color: "crimson" },

  listWrap: {
    flex: 1,
    width: "100%",
    marginTop: 14,
  },
});
