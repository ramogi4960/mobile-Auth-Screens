import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface UsernameInputProps {
    username: string;
    setUsername: (username: string) => void;
}


export default function UsernameInput({ username, setUsername }: UsernameInputProps) {
    const isUsernameValid = username.length >= 3 && (!/\s/.test(username));

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Username</Text>
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="johnDoe"
                    placeholderTextColor={"#788978"}
                    style={styles.inputText}
                    keyboardType="default"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={username}
                    onChangeText={setUsername}
                />
                <Ionicons name={isUsernameValid ? "checkmark" : "close"} size={20} color={isUsernameValid ? "green" : "red"} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        justifyContent: "center",
        marginVertical: 10,
    },
    label: {
        fontSize: 20,
        color: "#720719ff",
        marginBottom: 5,
        paddingLeft: 5
    },
    inputContainer: {
        height: 40,
        borderBottomWidth: 1,
        borderBottomColor: "#720719ff",
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 3,
        paddingLeft: 5
    },
    inputText: {
        fontSize: 16,
        color: "black",
        width: "93%",
        height: "100%"

    }
});