import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import HudPanel from "./components/HudPanel";
import { characterThemes } from "./data/characters";
import {
  fetchCharacters,
  sendMessage,
  saveChat,
  fetchSaves,
  loadSave,
} from "./services/api";
import "./index.css";

function App() {
  const [characters, setCharacters] = useState({});
  const [selectedCharacter, setSelectedCharacter] = useState("Jon Snow");
  const [chatHistories, setChatHistories] = useState({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [saves, setSaves] = useState([]);

  useEffect(() => {
    const init = async () => {
      const chars = await fetchCharacters();
      setCharacters(chars);

      const initialHistories = {};
      Object.keys(chars).forEach((name) => {
        initialHistories[name] = [];
      });
      setChatHistories(initialHistories);

      const saveData = await fetchSaves();
      setSaves(saveData.saves || []);
    };

    init();
  }, []);

  const currentMessages = chatHistories[selectedCharacter] || [];
  const currentCharacterData = characters[selectedCharacter];

  const theme = useMemo(() => {
    return characterThemes[selectedCharacter] || characterThemes["Jon Snow"];
  }, [selectedCharacter]);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.style.setProperty("--accent", theme.accent);
    document.documentElement.style.setProperty("--accent2", theme.accent2);
    document.documentElement.style.setProperty("--bg", theme.bg);
    document.documentElement.style.setProperty("--card", theme.card);
    document.documentElement.style.setProperty("--text", theme.text);
    document.documentElement.style.setProperty("--subtle", theme.subtle);
    document.documentElement.style.setProperty("--border", theme.border);
  }, [theme]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };
    const updatedHistory = [...currentMessages, userMessage];

    setChatHistories((prev) => ({
      ...prev,
      [selectedCharacter]: updatedHistory
    }));

    const messageToSend = input;
    setInput("");
    setLoading(true);

    try {
      const res = await sendMessage({
        character: selectedCharacter,
        message: messageToSend,
        history: currentMessages
      });

      const aiMessage = { role: "assistant", content: res.reply };

      setChatHistories((prev) => ({
        ...prev,
        [selectedCharacter]: [...updatedHistory, aiMessage]
      }));
    } catch (err) {
      console.error(err);
      setChatHistories((prev) => ({
        ...prev,
        [selectedCharacter]: [
          ...updatedHistory,
          { role: "assistant", content: "Something went wrong in the realm." }
        ]
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!saveName.trim()) return;

    await saveChat({
      save_name: saveName,
      character: selectedCharacter,
      history: currentMessages
    });

    const saveData = await fetchSaves();
    setSaves(saveData.saves || []);
    setSaveName("");
  };

  const handleLoad = async (save) => {
    const data = await loadSave(save);
    if (data.error) return;

    const loadedCharacter = data.character;
    const loadedHistory = data.history || [];

    setSelectedCharacter(loadedCharacter);
    setChatHistories((prev) => ({
      ...prev,
      [loadedCharacter]: loadedHistory
    }));
  };

  return (
    <div className="app-shell">
      <Sidebar
        characters={characters}
        selectedCharacter={selectedCharacter}
        setSelectedCharacter={setSelectedCharacter}
        saveName={saveName}
        setSaveName={setSaveName}
        onSave={handleSave}
        saves={saves}
        onLoad={handleLoad}
      />

      <ChatWindow
        character={selectedCharacter}
        characterData={currentCharacterData}
        messages={currentMessages}
        input={input}
        setInput={setInput}
        onSend={handleSend}
        loading={loading}
      />

      <HudPanel
        character={selectedCharacter}
        characterData={currentCharacterData}
        messageCount={currentMessages.length}
      />
    </div>
  );
}

export default App;