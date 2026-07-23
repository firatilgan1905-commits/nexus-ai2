import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity,
  FlatList, Image, StyleSheet, useWindowDimensions
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

const logo = require("./assets/nexus-logo.png");

const quickActions = [
  ["chatbubble-ellipses-outline", "New Chat"],
  ["globe-outline", "Web Search"],
  ["document-text-outline", "Analyze File"],
  ["image-outline", "Create Image"],
];

export default function App() {
  const { width } = useWindowDimensions();
  const [screen, setScreen] = useState("home");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const wide = width >= 800;

  const send = () => {
    const text = message.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { id: Date.now().toString(), role: "user", text },
      { id: (Date.now() + 1).toString(), role: "ai", text: "NEXUS AI hazır. Gerçek AI sağlayıcısını backend'e bağladığımızda yanıtlar burada akış halinde görünecek." }
    ]);
    setMessage("");
    setScreen("chat");
  };

  const Nav = () => (
    <View style={styles.nav}>
      <TouchableOpacity onPress={() => setScreen("home")} style={styles.navItem}>
        <Ionicons name="home-outline" size={22} color={screen === "home" ? "#61e7ff" : "#8892b0"} />
        <Text style={styles.navText}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setScreen("chat")} style={styles.navItem}>
        <Ionicons name="chatbubbles-outline" size={22} color={screen === "chat" ? "#61e7ff" : "#8892b0"} />
        <Text style={styles.navText}>Chats</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="folder-open-outline" size={22} color="#8892b0" />
        <Text style={styles.navText}>Projects</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="settings-outline" size={22} color="#8892b0" />
        <Text style={styles.navText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.backgroundGlow} />
      <View style={[styles.layout, wide && styles.wideLayout]}>
        {wide && (
          <View style={styles.sidebar}>
            <View style={styles.brand}>
              <Image source={logo} style={styles.smallLogo} />
              <Text style={styles.brandText}>NEXUS AI</Text>
            </View>
            <TouchableOpacity style={styles.newChat} onPress={() => {setMessages([]); setScreen("chat");}}>
              <Ionicons name="add" size={21} color="#fff" />
              <Text style={styles.newChatText}>New Chat</Text>
            </TouchableOpacity>
            {["History", "Projects", "Memory", "Files", "Images", "Agents", "Plugins", "Workspace"].map((x) => (
              <TouchableOpacity key={x} style={styles.sideItem}>
                <Text style={styles.sideText}>{x}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>NEXUS AI</Text>
              <Text style={styles.headerSub}>Your intelligent digital companion</Text>
            </View>
            <TouchableOpacity style={styles.avatar}>
              <Ionicons name="person-outline" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {screen === "home" ? (
            <View style={styles.home}>
              <Image source={logo} style={styles.logo} />
              <Text style={styles.hero}>How can I help you?</Text>
              <Text style={styles.description}>Ask anything. Create, analyze, search and explore with NEXUS AI.</Text>

              <View style={[styles.actions, wide && styles.actionsWide]}>
                {quickActions.map(([icon, title]) => (
                  <TouchableOpacity key={title} style={styles.card} onPress={() => setScreen("chat")}>
                    <Ionicons name={icon} size={26} color="#61e7ff" />
                    <Text style={styles.cardText}>{title}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.inputRow}>
                <TextInput
                  value={message}
                  onChangeText={setMessage}
                  onSubmitEditing={send}
                  placeholder="Ask NEXUS anything..."
                  placeholderTextColor="#69738f"
                  style={styles.input}
                />
                <TouchableOpacity style={styles.send} onPress={send}>
                  <Ionicons name="arrow-up" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.chat}>
              <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.messages}
                renderItem={({ item }) => (
                  <View style={[styles.bubble, item.role === "user" ? styles.userBubble : styles.aiBubble]}>
                    <Text style={styles.bubbleText}>{item.text}</Text>
                  </View>
                )}
                ListEmptyComponent={
                  <View style={styles.empty}>
                    <Image source={logo} style={styles.chatLogo} />
                    <Text style={styles.emptyTitle}>Start a new conversation</Text>
                  </View>
                }
              />
              <View style={styles.inputRow}>
                <TextInput
                  value={message}
                  onChangeText={setMessage}
                  placeholder="Message NEXUS AI..."
                  placeholderTextColor="#69738f"
                  style={styles.input}
                />
                <TouchableOpacity style={styles.send} onPress={send}>
                  <Ionicons name="arrow-up" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>
      {!wide && <Nav />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050816" },
  backgroundGlow: { position: "absolute", width: 280, height: 280, borderRadius: 140, backgroundColor: "#132d55", opacity: 0.35, top: -80, right: -80 },
  layout: { flex: 1, flexDirection: "row" },
  wideLayout: { paddingHorizontal: 18 },
  sidebar: { width: 230, padding: 18, borderRightWidth: 1, borderRightColor: "#18213b" },
  brand: { flexDirection: "row", alignItems: "center", marginBottom: 28 },
  smallLogo: { width: 42, height: 42, borderRadius: 12 },
  brandText: { color: "#fff", fontWeight: "800", fontSize: 18, marginLeft: 10 },
  newChat: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#174b78", padding: 13, borderRadius: 14, marginBottom: 18 },
  newChatText: { color: "#fff", fontWeight: "700" },
  sideItem: { paddingVertical: 12 },
  sideText: { color: "#9ba5c0", fontSize: 15 },
  content: { flex: 1 },
  header: { height: 72, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#141d35" },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "800" },
  headerSub: { color: "#68738e", fontSize: 11, marginTop: 2 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#18243f", alignItems: "center", justifyContent: "center" },
  home: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  logo: { width: 100, height: 100, borderRadius: 28, marginBottom: 20 },
  hero: { color: "#fff", fontSize: 30, fontWeight: "800", textAlign: "center" },
  description: { color: "#8792ad", textAlign: "center", maxWidth: 520, marginTop: 10, lineHeight: 21 },
  actions: { width: "100%", maxWidth: 650, flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 28 },
  actionsWide: { maxWidth: 700 },
  card: { width: 150, minHeight: 95, backgroundColor: "#0d1427", borderWidth: 1, borderColor: "#1c2a49", borderRadius: 18, padding: 18, justifyContent: "space-between" },
  cardText: { color: "#dbe5ff", fontWeight: "700" },
  inputRow: { width: "100%", maxWidth: 700, flexDirection: "row", alignItems: "center", marginTop: 22, backgroundColor: "#0b1224", borderWidth: 1, borderColor: "#243252", borderRadius: 20, padding: 7 },
  input: { flex: 1, color: "#fff", paddingHorizontal: 15, paddingVertical: 12, fontSize: 15 },
  send: { width: 44, height: 44, borderRadius: 16, backgroundColor: "#176a91", alignItems: "center", justifyContent: "center" },
  chat: { flex: 1, padding: 18 },
  messages: { flexGrow: 1, justifyContent: "flex-end", paddingVertical: 12 },
  bubble: { maxWidth: "82%", padding: 14, borderRadius: 18, marginVertical: 6 },
  userBubble: { alignSelf: "flex-end", backgroundColor: "#174b78" },
  aiBubble: { alignSelf: "flex-start", backgroundColor: "#101a31", borderWidth: 1, borderColor: "#1e2c4c" },
  bubbleText: { color: "#e9efff", lineHeight: 21 },
  empty: { alignItems: "center", justifyContent: "center", flex: 1 },
  chatLogo: { width: 70, height: 70, borderRadius: 20, marginBottom: 15 },
  emptyTitle: { color: "#9da8c1", fontSize: 16 },
  nav: { height: 70, flexDirection: "row", backgroundColor: "#080e1d", borderTopWidth: 1, borderTopColor: "#18213b", justifyContent: "space-around", paddingTop: 8 },
  navItem: { alignItems: "center", gap: 3 },
  navText: { color: "#8892b0", fontSize: 11 }
});
