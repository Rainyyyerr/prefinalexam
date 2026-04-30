import React from "react";
import {
    Button,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type Props = {
  rows: number;
  cols: number;
  bombs: number;
  setRows: (v: number) => void;
  setCols: (v: number) => void;
  setBombs: (v: number) => void;
  onGenerate: () => void;
};

export default function Controls({
  rows,
  cols,
  bombs,
  setRows,
  setCols,
  setBombs,
  onGenerate,
}: Props) {
  return (
    <View>
      <Text>Rows</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={rows.toString()}
        onChangeText={(t) => setRows(Number(t))}
      />

      <Text>Columns</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={cols.toString()}
        onChangeText={(t) => setCols(Number(t))}
      />

      <Text>Bombs</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={bombs.toString()}
        onChangeText={(t) => setBombs(Number(t))}
      />

      <Button title="REGENERATE" onPress={onGenerate} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
  },
});