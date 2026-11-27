import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const SKILLS = [
  {
    category: "Mobile Development",
    items: ["React Native", "Expo", "Android Studio"],
  },
  {
    category: "Frontend & Web",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React"],
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Firebase", "SQLite", "MySQL"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "GitHub", "VS Code", "Figma"],
  },
];

export default function AboutScreen() {
  const { width } = useWindowDimensions();

  // Pantallas medianas/grandes (>= 650px) usan 2 columnas para habilidades y fila para perfil
  const isWideScreen = width >= 650;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.mainWrapper}>
        {/* TARJETA DE PRESENTACIÓN PERSONAL ADAPTATIVA */}
        <View
          style={[styles.profileCard, isWideScreen && styles.profileCardRow]}
        >
          <Image
            source={require("../../assets/images/Eddie-removebg-preview.png")} // Mantén la ruta de tu foto local
            style={[
              styles.avatar,
              {
                width: isWideScreen ? 120 : 96,
                height: isWideScreen ? 120 : 96,
                borderRadius: isWideScreen ? 60 : 48,
                marginBottom: isWideScreen ? 0 : 14,
                marginRight: isWideScreen ? 24 : 0,
              },
            ]}
          />
          <View
            style={[
              styles.profileInfo,
              isWideScreen && { alignItems: "flex-start" },
            ]}
          >
            <Text style={[styles.name, { fontSize: isWideScreen ? 28 : 22 }]}>
              Your Full Name
            </Text>
            <Text
              style={[
                styles.role,
                { textAlign: isWideScreen ? "left" : "center" },
              ]}
            >
              Software Engineering Student / Junior Developer
            </Text>
            <Text style={styles.location}>📍 Mexico</Text>
          </View>
        </View>

        {/* PERFIL PROFESIONAL */}
        <Text style={styles.sectionTitle}>Professional Summary</Text>
        <View style={styles.box}>
          <Text style={[styles.bioText, { fontSize: isWideScreen ? 15 : 14 }]}>
            Passionate software developer focused on building efficient, modern,
            and user-friendly applications. Experienced in cross-platform mobile
            development and web systems, with a strong commitment to clean code
            and great UI/UX design.
          </Text>
        </View>

        {/* TECNOLOGÍAS Y HERRAMIENTAS EN CUADRÍCULA RESPONSIVA */}
        <Text style={styles.sectionTitle}>Technologies & Tools</Text>
        <View style={styles.skillsGrid}>
          {SKILLS.map((group, idx) => (
            <View
              key={idx}
              style={[
                styles.skillGroup,
                { width: isWideScreen ? "48.5%" : "100%" },
              ]}
            >
              <Text style={styles.categoryTitle}>{group.category}</Text>
              <View style={styles.tagsWrapper}>
                {group.items.map((tech, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0A0A" },
  content: { padding: 20, paddingBottom: 40, alignItems: "center" },
  mainWrapper: { width: "100%", maxWidth: 1000 },
  profileCard: {
    alignItems: "center",
    backgroundColor: "#141414",
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#262626",
    marginBottom: 24,
  },
  profileCardRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 28,
  },
  profileInfo: {
    flex: 1,
    alignItems: "center",
  },
  avatar: {
    borderWidth: 3,
    borderColor: "#E50914",
  },
  name: { fontWeight: "bold", color: "#FFFFFF", marginBottom: 4 },
  role: { fontSize: 15, color: "#E50914", fontWeight: "600", marginBottom: 6 },
  location: { fontSize: 13, color: "#A3A3A3" },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  box: {
    backgroundColor: "#141414",
    padding: 18,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#E50914",
    marginBottom: 24,
  },
  bioText: { color: "#CCCCCC", lineHeight: 23 },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  skillGroup: {
    backgroundColor: "#141414",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#222222",
  },
  categoryTitle: {
    color: "#E50914",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
  },
  tagsWrapper: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    backgroundColor: "#1F1F1F",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333333",
  },
  tagText: { color: "#FFFFFF", fontSize: 13 },
});
