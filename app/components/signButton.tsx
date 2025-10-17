import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

interface SignButtonProps {
    font?: "Sigmar" | "Titan_One" | "PlayWright" | "Alumni_Sans";
    label: "Sign In" | "Sign Up";
    link?: string;
}

export default function SignButton({ font, label, link }: SignButtonProps) {
    const router = useRouter();

    const innerStyle = {
        backgroundColor: label === "Sign In" ? "transparent" : "#fff" ,
        color: label === "Sign In" ? "#fff" : "#720719ff"
    }
    return (
        <Pressable
        style={[
            styles.button,
            {
                backgroundColor: innerStyle.backgroundColor
            }
        ]}
        onPress={() => router.push(`../${link}`)}
        >
            <Text style={[
                styles.buttonText,
                {
                    fontFamily: font ? font : "System",
                    color: innerStyle.color
                }
            ]}>{ label.toUpperCase() }</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        width: "80%",
        height: 55,
        justifyContent: "center",
        alignItems: "center",
        borderColor: "#fff",
        borderWidth: 1,
        borderRadius: 35,
        marginVertical: 10,
        boxShadow: "2px 2px 10px #000",
    },
    buttonText: {
        color: "#fff",
        fontSize: 28,
        textAlign: "center",
        letterSpacing: 2.5,
        fontWeight: "600",
    }
});