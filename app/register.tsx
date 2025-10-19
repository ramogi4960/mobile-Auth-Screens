import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import EmailInput from "./components/emailInput";
import PasswordInput from "./components/passwordInput";
import SignButton from "./components/signButton";
import UsernameInput from "./components/usernameInput";

export default function Register() {
    const [ username, setUsername ] = useState<string>("");
    const [ email, setEmail ] = useState<string>("");
    const [ password, setPassword ] = useState<string>("");
    const [ confirmPassword, setConfirmPassword ] = useState<string>("");
    const insets = useSafeAreaInsets();

    const [ fontsLoaded ] = useFonts({
        "Sigmar": require("../assets/fonts/Sigmar/Sigmar-Regular.ttf"),
        "Titan_One": require("../assets/fonts/Titan_One/TitanOne-Regular.ttf"),
        "PlayWright": require("../assets/fonts/Playwrite_HU/PlaywriteHU-VariableFont_wght.ttf"),
        "Alumni_Sans": require("../assets/fonts/Alumni_Sans_Pinstripe/AlumniSansPinstripe-Regular.ttf")
    })

    return (
        <SafeAreaProvider>
            <LinearGradient
            colors={["#720719ff", "#35072cff"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.container}
            >
                <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
                    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} >
                        <KeyboardAvoidingView
                        style={{ flex: 1, backgroundColor: "transparent", justifyContent: "space-between"}}
                        behavior={Platform.OS == "ios" ? "padding" : "height"}
                        keyboardVerticalOffset={Platform.OS == "ios" ? insets.top + 10 : insets.top }
                        >
                            <ScrollView
                                contentContainerStyle={{ flexGrow: 1, justifyContent: "space-between" }}
                                keyboardShouldPersistTaps="handled"
                            >
                                <View>
                                    <Text style={[
                                        styles.welcomeText,
                                        {
                                            fontFamily: fontsLoaded ? "Sigmar" : "System",
                                        }
                                    ]}>Create Your</Text>
                                    <Text style={[
                                        styles.welcomeText,
                                        {
                                            fontFamily: fontsLoaded ? "Sigmar" : "System",
                                        }
                                    ]}>Account</Text>
                                </View>

                                <View style={styles.inputContainer}>
                                    <View>
                                        <UsernameInput username={username} setUsername={setUsername} />
                                        <EmailInput email={email} setEmail={setEmail} />
                                        <PasswordInput password={password} setPassword={setPassword} />
                                        <PasswordInput password={confirmPassword} setPassword={setConfirmPassword} confirm />
                                    </View>
                                    <SignButton font="Sigmar" label="Sign Up" link='./' bg='#720719ff' color='white' />
                                    <View style={styles.bottomContainer}>
                                        <Text style={styles.noAccountText}>Already have an account?</Text>
                                        <Link href="./login" asChild>
                                            <Text style={styles.signUpLink}>Sign In</Text>
                                        </Link>
                                    </View>
                                </View>
                            </ScrollView>
                            
                        </KeyboardAvoidingView>
                    </TouchableWithoutFeedback>
                    
                </SafeAreaView>
            </LinearGradient>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    welcomeText: {
        color: "white",
        fontSize: 30,
        paddingVertical: 3,
        paddingHorizontal: 20,
        letterSpacing: 2
    },
    inputContainer: {
        height: "80%",
        backgroundColor: "white",
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 20,
        paddingVertical: 30,
        alignItems: "center",
        justifyContent: "space-between"
    },
    forgotPasswordText: {
        color: "#720719ff",
        fontSize: 16,
        alignSelf: "flex-end",
        marginTop: 10,
        marginBottom: 20
    },
    bottomContainer: {
        width: "90%",
        alignItems: "flex-end",
        paddingBottom: 20
    },
    noAccountText: {
        color: "#720719ff",
        fontSize: 16,
        marginBottom: 10,
    },
    signUpLink: {
        color: "#720719ff",
        fontSize: 18,
        fontWeight: "bold"
    }
});