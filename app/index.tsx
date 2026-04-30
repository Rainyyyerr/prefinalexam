import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Text } from "react-native";
import Board from "../src/components/Board";
import Controls from "../src/components/Controls";
import { CellValue } from "../src/types";
import { generateBoard } from "../src/utils/gameLogic";

export default function Home() {
  const [rows, setRows] = useState<number>(10);
  const [cols, setCols] = useState<number>(10);
  const [bombs, setBombs] = useState<number>(10);

  const [board, setBoard] = useState<CellValue[][]>(
    generateBoard(10, 10, 10)
  );

  const regenerateBoard = () => {
    setBoard(generateBoard(rows, cols, bombs));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Minesweeper</Text>

      <Board board={board} />

      <Controls
        rows={rows}
        cols={cols}
        bombs={bombs}
        setRows={setRows}
        setCols={setCols}
        setBombs={setBombs}
        onGenerate={regenerateBoard}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
});