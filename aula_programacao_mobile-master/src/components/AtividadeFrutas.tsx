import { FlatList, StyleSheet, Text, View } from "react-native";

type Fruta = {
    id: string,
    nome: string
}

export default function AtividadeFrutas(){

    const listaFrutas: Fruta[] = [
        { id: '1', nome: 'Maçã' },
        { id: '2', nome: 'Banana' },
        { id: '3', nome: 'Laranja' },
        { id: '4', nome: 'Uva' },
        { id: '5', nome: 'Morango' }
    ];

    return (
        <View style={styles.container}>
            <FlatList
                style={styles.lista}
                data={listaFrutas}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    return (
                        <View style={styles.card}>
                            <Text style={styles.texto}>{item.nome}</Text>
                        </View>
                    )
                }}
                ListHeaderComponent={() => {
                    return (
                        <View>
                            <Text style={styles.titulo}>Lista de Frutas</Text>
                        </View>
                    )
                }}
                ItemSeparatorComponent={() => {
                    return (
                        <View style={styles.separador}></View>
                    )
                }}
                ListFooterComponent={() => {
                    return (
                        <Text style={styles.rodape}>{listaFrutas.length} frutas</Text>
                    )
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20
    },
    lista: {
        flex: 1
    },
    card: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 12,
        backgroundColor: '#e2e8f0'
    },
    texto: {
        fontSize: 20
    },
    titulo: {
        fontSize: 26,
        color: '#130074',
        marginBottom: 12
    },
    separador: {
        height: 8
    },
    rodape: {
        marginTop: 12
    }
});
