import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { today } from "../../src/api";
import { runDiary } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/store";
import { PLACEHOLDER_COLOR, styles } from "../../src/ui";

export default function Create() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { busy, error } = useAppSelector((s) => s.diary);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState("");

  async function save() {
    try {
      await dispatch(
        runDiary({
          method: "POST",
          data: { title, body, mood, diary_date: today() },
        }),
      ).unwrap();
      router.back();
    } catch {
      /* error ditampilkan dari Redux */
    }
  }

  return (
    <View style={[styles.page, { paddingTop: 20 }]}>
      <TextInput
        style={styles.input}
        placeholder="Judul"
        placeholderTextColor={PLACEHOLDER_COLOR}
        value={title}
        onChangeText={setTitle}
        maxLength={150}
      />
      <TextInput
        style={[styles.input, { minHeight: 120, textAlignVertical: "top" }]}
        multiline
        placeholder="Isi diary"
        placeholderTextColor={PLACEHOLDER_COLOR}
        value={body}
        onChangeText={setBody}
      />
      <TextInput
        style={styles.input}
        placeholder="Mood (opsional)"
        placeholderTextColor={PLACEHOLDER_COLOR}
        value={mood}
        onChangeText={setMood}
        maxLength={20}
      />
      <Button
        title={busy ? "Menyimpan..." : "Simpan"}
        onPress={save}
        disabled={busy || !title.trim() || !body.trim()}
      />
      <Text style={styles.error}>{error}</Text>
    </View>
  );
}
