import { FlatList, View, Text, StyleSheet, Image } from "react-native";

export default function RecipeList({ recipes }) {
    return (
        <FlatList
            data={recipes}
            keyExtractor={(item) => item.idMeal}
            renderItem={({ item }) => (
                <View style={styles.item}>
                    <Text style={styles.title}>{item.strMeal}</Text>
                    <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
                    <View style={styles.sep} />
                </View>
            )}
            ListEmptyComponent={<Text style={styles.empty}>Ei tulosta</Text>}
        />
    );
}

const styles = StyleSheet.create({
    item: {
        paddingTop: 10,
        paddingBottom: 6,
    },
    title: {
        fontSize: 16,
        marginBottom: 6,
    },
    thumb: {
        width: 70,
        height: 70,
        borderRadius: 4,
    },
    sep: {
        height: 1,
        backgroundColor: "#ddd",
        marginTop: 10,
        marginLeft: 14,
    },
    empty: {
        marginTop: 10,
        textAlign: "center",
        color: "#666",
    },
});
