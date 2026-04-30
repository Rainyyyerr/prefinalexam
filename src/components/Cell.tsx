import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { CellValue } from "../types"; // ✅ FIXED

type Props = {
  value: CellValue;
};

export default function Cell({ value }: Props) {
  return (
    <View style={styles.cell}>
      <Text style={styles.text}>
        {value === "B" ? "💣" : value === 0 ? "" : value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 30,
    height: 30,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: { fontWeight: "bold" },
});