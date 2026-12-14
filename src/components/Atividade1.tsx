import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function Atividade1() {
    const [mensagemVisivel, setMensagemVisivel] = useState<boolean>(false);

    return (
        <View>
            <Button
                title={mensagemVisivel ? "Ocultar mensagem" : "Mostrar mensagem"}
                onPress={() => setMensagemVisivel(!mensagemVisivel)}
            />

            {
                mensagemVisivel &&
                <Text>Bem-vindo ao aplicativo!</Text>
            }
        </View>
    );
}
