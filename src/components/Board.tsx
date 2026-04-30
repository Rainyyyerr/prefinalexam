import React from "react";
import { StyleSheet, View } from "react-native";
import { CellValue } from "../types"; // ✅ FIXED
import Cell from "./Cell";

type Props = {
  board: CellValue[][];
};

export default function Board({ board }: Props) {
  return (
    <View style={styles.board}>
      {board.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map((cell, j) => (
            <Cell key={j} value={cell} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { alignSelf: "center", marginBottom: 20 },
  row: { flexDirection: "row" },
});