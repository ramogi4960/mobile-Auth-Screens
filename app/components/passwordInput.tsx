import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface PasswordInputProps {
    password: string;
    setPassword: (password: string) => void;
    confirm?: boolean;
}

export default function PasswordInput({ password, setPassword, confirm }: PasswordInputProps) {
    const [ hide, setHide ] = useState<boolean>(true)
    const label = confirm ? "Confirm Password" : "Password";

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{ label }</Text>
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="password"
                    placeholderTextColor={"#788978"}
                    style={styles.inputText}
                    secureTextEntry={hide}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity
                    onPress={() => setHide(!hide)}
                >
                    <Ionicons name={hide ? "eye-off" : "eye"} size={20} color={"grey"} />
                </TouchableOpacity>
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