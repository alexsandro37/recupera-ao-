import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function Confirmacao() {
    const router = useRouter();
    const { id, nome, preco } = useLocalSearchParams<{
        id: string;
        nome: string;
        preco: string;
    }>();

    function confirmar() {
        Alert.alert("Compra confirmada!", "Produto confirmado com sucesso.");
        router.back();
    }

    function cancelar() {
        router.back();
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Confirmação do Produto</Text>

            <View style={styles.card}>
                <Text style={styles.info}>Código: {id}</Text>
                <Text style={styles.info}>Produto: {nome}</Text>
                <Text style={styles.preco}>Preço: R$ {preco}</Text>
            </View>

            <View style={styles.botao}>
                <Button title="Confirmar" onPress={confirmar} color="#15803d" />
            </View>

            <Button title="Cancelar" onPress={cancelar} color="#dc2626" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
        backgroundColor: "#f8fafc"
    },
    titulo: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#172554",
        textAlign: "center",
        marginBottom: 24
    },
    card: {
        padding: 20,
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 8,
        backgroundColor: "#ffffff",
        marginBottom: 24
    },
    info: {
        fontSize: 18,
        marginBottom: 12,
        color: "#1e293b"
    },
    preco: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#15803d"
    },
    botao: {
        marginBottom: 12
    }
});
