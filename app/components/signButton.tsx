import { ExternalPathString, RelativePathString, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

interface SignButtonProps {
    font?: "Sigmar" | "Titan_One" | "PlayWright" | "Alumni_Sans";
    label: "Sign In" | "Sign Up";
    link: RelativePathString | ExternalPathString;
    color: string;
    bg: string;
}

export default function SignButton({ font, label, link, color, bg }: SignButtonProps) {
    const router = useRouter();
    
    return (
        <Pressable
        style={[
            styles.button,
            {
                backgroundColor: bg
            }
        ]}
        onPress={() => router.push(link)}
        >
            <Text style={[
                styles.buttonText,
                {
                    fontFamily: font ? font : "System",
                    color: color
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
        borderRadius: 35,
        marginVertical: 10,
        boxShadow: "0 0 5px #000",
    },
    buttonText: {
        color: "#fff",
        fontSize: 28,
        textAlign: "center",
        letterSpacing: 2.5,
        fontWeight: "600",
    }
});