import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

export default function ContactScreen() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { width } = useWindowDimensions();

  const isWideScreen = width >= 768;

  const handleSendMessage = () => {
    if (!name.trim() || !message.trim()) {
      Alert.alert("Empty Fields", "Please enter your name and a message.");
      return;
    }
    Alert.alert(
      "Message Sent!",
      `Thank you ${name}, I will get back to you soon.`,
    );
    setName("");
    setMessage("");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.mainWrapper}>
        <Text style={styles.title}>Let's Connect</Text>
        <Text style={styles.subtitle}>
          Have a project in mind or an academic/job opportunity? Feel free to
          reach out through any of the following channels:
        </Text>

        <View
          style={[styles.columnsWrapper, isWideScreen && styles.columnsRow]}
        >
          {/* COLUMNA 1: ENLACES DIRECTOS */}
          <View style={[styles.column, isWideScreen && { width: "48%" }]}>
            <TouchableOpacity
              style={styles.contactCard}
              onPress={() =>
                Linking.openURL("mailto:eddieburciaga120@gmail.com")
              }
            >
              <Ionicons name="mail" size={26} color="#E50914" />
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>
                  eddieburciaga120@gmail.com
                </Text>
              </View>
              <Ionicons name="open-outline" size={20} color="#737373" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactCard}
              onPress={() => Linking.openURL("https://github.com/Eddie-afk")}
            >
              <Ionicons name="logo-github" size={26} color="#E50914" />
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>GitHub</Text>
                <Text style={styles.contactValue}>github.com/Eddie-afk</Text>
              </View>
              <Ionicons name="open-outline" size={20} color="#737373" />
            </TouchableOpacity>
          </View>

          {/* COLUMNA 2: FORMULARIO RÁPIDO */}
          <View style={[styles.column, isWideScreen && { width: "48%" }]}>
            <Text style={[styles.formTitle, isWideScreen && { marginTop: 0 }]}>
              Send a Direct Message
            </Text>
            <View style={styles.formBox}>
              <TextInput
                style={styles.input}
                placeholder="Eddie Burciaga"
                placeholderTextColor="#737373"
                value={name}
                onChangeText={setName}
              />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Write your message here..."
                placeholderTextColor="#737373"
                multiline
                numberOfLines={4}
                value={message}
                onChangeText={setMessage}
              />
              <TouchableOpacity
                style={styles.sendButton}
                onPress={handleSendMessage}
              >
                <Text style={styles.sendButtonText}>Send Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0A0A" },
  content: { padding: 20, paddingBottom: 40, alignItems: "center" },
  mainWrapper: { width: "100%", maxWidth: 1000 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#A3A3A3",
    lineHeight: 20,
    marginBottom: 24,
  },
  columnsWrapper: { flexDirection: "column" },
  columnsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  column: { width: "100%" },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#262626",
  },
  contactInfo: { flex: 1, marginLeft: 14 },
  contactLabel: { color: "#FFFFFF", fontSize: 15, fontWeight: "bold" },
  contactValue: { color: "#A3A3A3", fontSize: 13, marginTop: 2 },
  formTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 12,
  },
  formBox: {
    backgroundColor: "#141414",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#262626",
  },
  input: {
    backgroundColor: "#0A0A0A",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#333333",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
  },
  textArea: { height: 90, textAlignVertical: "top" },
  sendButton: {
    backgroundColor: "#E50914",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  sendButtonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 15 },
});
