import { Pressable, StyleSheet, Text } from "react-native";
import { Cell } from "@/types/types";
import style from "@/style";

type CellProps = {
  valor: Cell;
  tamanho: number;
  aoPresionar: () => void;
};
 
export default function Casa({ valor, tamanho, aoPresionar }: CellProps) {
  return (
    <Pressable
      onPress={aoPresionar}
      disabled={valor !== null}
      style={[style.casa, { width: tamanho, height: tamanho }]}
    >
      <Text style={[style.texto, valor === "X" ? style.x : valor === "O" ? style.o : null]}>
        {valor ?? ""}
      </Text>
    </Pressable>
  );
}