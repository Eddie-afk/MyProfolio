import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  // Breakpoints responsivos
  const isTabletOrDesktop = width >= 768;
  const isLandscape = width > height;

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={[
        styles.container,
        { paddingHorizontal: isTabletOrDesktop ? 48 : 24 },
      ]}
    >
      <StatusBar barStyle="light-content" />

      <View
        style={[
          styles.heroWrapper,
          (isTabletOrDesktop || isLandscape) && styles.heroWrapperRow,
        ]}
      >
        <View
          style={[
            styles.iconContainer,
            {
              width: isTabletOrDesktop ? 120 : 84,
              height: isTabletOrDesktop ? 120 : 84,
              marginBottom: isTabletOrDesktop || isLandscape ? 0 : 24,
              marginRight: isTabletOrDesktop || isLandscape ? 32 : 0,
            },
          ]}
        >
          <Ionicons
            name="code-slash"
            size={isTabletOrDesktop ? 64 : 46}
            color="#E50914"
          />
        </View>

        <View style={styles.textBlock}>
          <Text style={styles.badge}>PROFESSIONAL PORTFOLIO</Text>
          <Text
            style={[
              styles.title,
              {
                fontSize: isTabletOrDesktop ? 52 : width < 360 ? 32 : 40,
                lineHeight: isTabletOrDesktop ? 58 : width < 360 ? 38 : 46,
              },
            ]}
          >
            Hi, I'm{"\n"}
            <Text style={styles.redText}>Eddie Burciaga</Text>
          </Text>

          <Text
            style={[styles.subtitle, { fontSize: isTabletOrDesktop ? 18 : 15 }]}
          >
            Software & Mobile Application Developer. Welcome to my digital space
            showcasing my projects and technical skills.
          </Text>

          <TouchableOpacity
            style={[
              styles.enterButton,
              { alignSelf: isTabletOrDesktop ? "flex-start" : "stretch" },
            ]}
            onPress={() => router.push("/about")}
          >
            <Text style={styles.buttonText}>Explore Portfolio</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  heroWrapper: {
    width: "100%",
    maxWidth: 900,
    flexDirection: "column",
  },
  heroWrapperRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  textBlock: {
    flex: 1,
  },
  iconContainer: {
    borderRadius: 24,
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#E50914",
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    color: "#E50914",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
  },
  redText: {
    color: "#E50914",
  },
  subtitle: {
    color: "#A3A3A3",
    lineHeight: 24,
    marginBottom: 32,
  },
  enterButton: {
    backgroundColor: "#E50914",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 12,
    gap: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
});
