import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

type Produto = {
    id: string;
    nome: string;
    preco: string;
};

const LISTA_PRODUTOS: Produto[] = [
    { id: "1", nome: "Camiseta", preco: "49,90" },
    { id: "2", nome: "Calça jeans", preco: "119,90" },
    { id: "3", nome: "Tênis", preco: "199,90" },
    { id: "4", nome: "Boné", preco: "39,90" },
    { id: "5", nome: "Mochila", preco: "89,90" }
];

export default function Produtos() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Lista de Produtos</Text>
            <Text style={styles.instrucao}>Toque em um produto para continuar.</Text>

            <FlatList
                data={LISTA_PRODUTOS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    return (
                        <Pressable
                            style={styles.card}
                            onPress={() => router.push({
                                pathname: "/confirmacao",
                                params: {
                                    id: item.id,
                                    nome: item.nome,
                                    preco: item.preco
                                }
                            })}
                        >
                            <Text style={styles.nome}>{item.nome}</Text>
                            <Text style={styles.preco}>R$ {item.preco}</Text>
                        </Pressable>
                    );
                }}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f8fafc"
    },
    titulo: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#172554",
        marginBottom: 8
    },
    instrucao: {
        fontSize: 16,
        color: "#475569",
        marginBottom: 18
    },
    card: {
        padding: 18,
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 8,
        backgroundColor: "#ffffff"
    },
    nome: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#172554"
    },
    preco: {
        fontSize: 17,
        color: "#15803d",
        marginTop: 6
    },
    separador: {
        height: 10
    }
});
