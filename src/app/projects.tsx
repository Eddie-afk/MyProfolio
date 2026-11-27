import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

const WEB_PROJECTS = [
  {
    id: "1",
    title: "My_Website",
    description:
      "The project is about one of my favorite video games: *Five Nights at Freddy's 2*, developed by Scott Cawthon. The site provides information about the game and includes a gameplay video at the end.",
    image: require("../../assets/images/fnaf2.png"),
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    url: "https://eddie-afk.github.io/my_website/",
  },

  {
    id: "4",
    title: "Profolio App",
    description: "Aplicacion desarollada durante el curso de desarrollo movil.",
    image: require("../../assets/images/Exercisemk.jpg"),
    technologies: ["React Native", "TypeScript"],
    url: "https://github.com/Eddie-afk/ExerciseMK",
  },
];

export default function ProjectsScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();

  // Cálculo responsivo de columnas según el ancho de pantalla
  const cardWidth = width >= 1024 ? "31.8%" : width >= 650 ? "48.5%" : "100%";
  const imageHeight = width >= 650 ? 200 : 175;

  const filteredProjects = WEB_PROJECTS.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const openWebsite = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "Cannot open this URL: " + url);
      }
    } catch (error) {
      console.error("Error opening URL:", error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.mainWrapper}>
        <Text style={styles.headerTitle}>Web Projects</Text>
        <Text style={styles.headerDesc}>
          Search by project name or tap on any image or title to visit the live
          website.
        </Text>

        {/* BUSCADOR RESPONSIVO */}
        <View
          style={[
            styles.searchContainer,
            { maxWidth: width >= 650 ? 500 : "100%" },
          ]}
        >
          <Ionicons
            name="search"
            size={20}
            color="#737373"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search project by name..."
            placeholderTextColor="#737373"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery("")}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color="#E50914" />
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* LISTADO / CUADRÍCULA ADAPTATIVA */}
        {filteredProjects.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="folder-open-outline" size={48} color="#E50914" />
            <Text style={styles.emptyTitle}>No projects found</Text>
            <Text style={styles.emptySubtitle}>
              No se encontraron proyectos que coincidan con "{searchQuery}".
            </Text>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => setSearchQuery("")}
            >
              <Text style={styles.resetButtonText}>Show all projects</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.projectsGrid}>
            {filteredProjects.map((project, index) => (
              <View
                key={project.id}
                style={[styles.projectSection, { width: cardWidth }]}
              >
                <View style={styles.sectionHeader}>
                  <Text style={styles.projectNumber}>PROJECT 0{index + 1}</Text>
                  <View style={styles.liveBadge}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveText}>WEB</Text>
                  </View>
                </View>

                <View style={styles.card}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => openWebsite(project.url)}
                  >
                    <Image
                      source={project.image}
                      style={[styles.cardImage, { height: imageHeight }]}
                    />
                  </TouchableOpacity>

                  <View style={styles.cardBody}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => openWebsite(project.url)}
                      style={styles.titleRow}
                    >
                      <Text style={styles.cardTitle}>{project.title}</Text>
                      <Ionicons name="open-outline" size={20} color="#E50914" />
                    </TouchableOpacity>

                    <Text style={styles.cardDesc}>{project.description}</Text>

                    <View style={styles.tagsRow}>
                      {project.technologies.map((tech, i) => (
                        <View key={i} style={styles.tag}>
                          <Text style={styles.tagText}>{tech}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    alignItems: "center",
  },
  mainWrapper: {
    width: "100%",
    maxWidth: 1100,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 6,
  },
  headerDesc: {
    color: "#A3A3A3",
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#333333",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 24,
    height: 48,
    width: "100%",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(229, 9, 20, 0.15)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  clearButtonText: {
    color: "#E50914",
    fontSize: 12,
    fontWeight: "bold",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#141414",
    padding: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#262626",
    marginTop: 10,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 6,
  },
  emptySubtitle: {
    color: "#A3A3A3",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
  },
  resetButton: {
    backgroundColor: "#E50914",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  resetButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  projectsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 16,
  },
  projectSection: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  projectNumber: {
    color: "#E50914",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#262626",
    gap: 5,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#E50914",
  },
  liveText: {
    color: "#CCCCCC",
    fontSize: 10,
    fontWeight: "bold",
  },
  card: {
    flex: 1,
    backgroundColor: "#141414",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#262626",
    borderLeftWidth: 4,
    borderLeftColor: "#E50914",
  },
  cardImage: {
    width: "100%",
    resizeMode: "cover",
  },
  cardBody: {
    padding: 18,
    flex: 1,
    justifyContent: "space-between",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#FFFFFF",
    textDecorationLine: "underline",
    textDecorationColor: "#E50914",
    flex: 1,
    marginRight: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: "#B3B3B3",
    lineHeight: 20,
    marginBottom: 14,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    backgroundColor: "rgba(229, 9, 20, 0.15)",
    borderColor: "#E50914",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: {
    color: "#FF4D4D",
    fontSize: 12,
    fontWeight: "600",
  },
});
