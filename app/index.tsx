import { FontAwesome } from '@expo/vector-icons';
import { useFonts } from "expo-font";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import SignButton from "./components/signButton";

export default function Index() {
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
      style={styles.safeArea}
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.imageContainer}>
              <Image
              source={require("../assets/newImages/Internet on the go-bro-3.png")}
              style={styles.image}
              contentFit="cover"
              />
            </View>
            <View style={styles.buttonsContainer}>
              <Text style={[
                styles.welcomeText,
                {
                  fontFamily: fontsLoaded ? "PlayWright" : "System",
                }
              ]}>
                Welcome Back
              </Text>
              <SignButton font="Sigmar" label="Sign In" link='./login' bg='#720719ff' color='white' />
              <SignButton font="Sigmar" label="Sign Up" link='./register' bg='white' color='#720719ff' />
            </View>
            <View style={styles.socialsContainer}>
              <Text style={[
                styles.socialsText,
                {
                  fontFamily: fontsLoaded ? "Sigmar" : "System",
                }
              ]}>
                Login with Social media
                </Text>
              <View style={styles.socialsIconsContainer}>
                <FontAwesome name="facebook" size={28} color="#720719ff" style={styles.socialsIconStyle} />
                <FontAwesome name="twitter" size={28} color="#720719ff" style={styles.socialsIconStyle} />
                <FontAwesome name="instagram" size={28} color={"#720719ff"} style={styles.socialsIconStyle} />
              </View>
            </View>
        </SafeAreaView>
        
      </LinearGradient>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    margin: 0,
    padding: 0
  },
  text: {
    color: '#fff',
    fontSize: 20,
  },
  imageContainer: {
    flex: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
    width: "100%"
  },
  image: {
    height: "100%",
    aspectRatio: 1 / 1,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: "100%"
  },
  welcomeText: {
    fontSize: 45,
    color: '#fff',
    fontWeight: "bold",
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  socialsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: "100%"
  },
  socialsText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: "200"
  },
  socialsIconsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "50%",
    height: 50,
    marginTop: 10,
  },
  socialsIconStyle: {
    borderRadius: 25,
    height: "80%",
    aspectRatio: 1,
    backgroundColor: "#fff",
    textAlign: "center",
    paddingVertical: 6
  }
})

/*

*/