import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function AbrirProdutos() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Etapa 3 - Produtos</Text>
            <Text style={styles.texto}>
                Toque no botão abaixo para visualizar os produtos.
            </Text>
            <Button
                title="Ver produtos"
                onPress={() => router.push("/produtos")}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 12
    },
    texto: {
        fontSize: 16,
        marginBottom: 16
    }
});
