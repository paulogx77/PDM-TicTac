import { View } from "react-native";
import Casa from "@/components/Cell";
import { Board } from "@/types/types";

interface IProps {
  tabuleiro: Board;
  tamanho: number;
  aoPresionar: (indice: number) => void;
}

export default function Tabuleiro({ tabuleiro, tamanho, aoPresionar }: IProps) {
  return (
    <View>
      {[0, 1, 2].map((linha) => (
        <View key={linha} style={{ flexDirection: "row" }}>
          {[0, 1, 2].map((coluna) => {
            const indice = linha * 3 + coluna;
            return (
              <Casa
                key={indice}
                valor={tabuleiro[indice]}
                tamanho={tamanho}
                aoPresionar={() => aoPresionar(indice)}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}