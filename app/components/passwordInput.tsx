import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function PasswordInput() {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="password"
                    placeholderTextColor={"#788978"}
                    style={styles.inputText}
                    secureTextEntry={true}
                />
                <Ionicons name="eye-off" size={20} color={"grey"} />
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