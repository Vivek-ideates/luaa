import { useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi, I’m Lua 👋 What would you like me to remember?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input }
    ]);

    setInput("");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text style={{ marginVertical: 6 }}>
            <Text style={{ fontWeight: "bold" }}>
              {item.role === "user" ? "You: " : "Lua: "}
            </Text>
            {item.content}
          </Text>
        )}
      />

      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Type a reminder..."
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button title="Send" onPress={sendMessage} />
    </View>
  );
}
