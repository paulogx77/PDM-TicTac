import { useState } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import Tabuleiro from "@/components/Board";
import { verificarVencedor, verificaEmpate } from "@/utils/gameLogic";
import { Board, Player } from "@/types/types";
import style from "@/style";

export default function Index() {
  const { width } = useWindowDimensions();
  const tamanho = Math.floor((Math.min(width, 400) - 20) / 3);

  const [tabuleiro, setTabuleiro] = useState<Board>(Array(9).fill(null));
  const [jogadorAtual, setJogadorAtual] = useState<Player>("X");
  const [vencedor, setVencedor] = useState<Player | null>(null);
  const [empate, setEmpate] = useState(false);

  function handlePress(indice: number) {
    if (tabuleiro[indice] || vencedor || empate) return;

    const novoTabuleiro = [...tabuleiro];
    novoTabuleiro[indice] = jogadorAtual;

    const novoVencedor = verificarVencedor(novoTabuleiro);
    const novoEmpate = !novoVencedor && verificaEmpate(novoTabuleiro);

    setTabuleiro(novoTabuleiro);
    setVencedor(novoVencedor);
    setEmpate(novoEmpate);

    if (!novoVencedor && !novoEmpate) {
      setJogadorAtual(jogadorAtual === "X" ? "O" : "X");
    }
  }

  function reiniciar() {
    setTabuleiro(Array(9).fill(null));
    setJogadorAtual("X");
    setVencedor(null);
    setEmpate(false);
  }

  function getMensagem(): string {
    if (vencedor) return `Jogador ${vencedor} venceu! 🎉`;
    if (empate) return "Empate! 🤝";
    return `Vez do jogador ${jogadorAtual}`;
  }

  return (
    <View style={style.container}>
      <Text style={style.title}>Jogo da Velha</Text>
      <Text style={style.status}>{getMensagem()}</Text>
      <Tabuleiro
        tabuleiro={tabuleiro}
        tamanho={tamanho}
        aoPresionar={handlePress}
      />
      <Pressable style={style.button} onPress={reiniciar}>
        <Text style={style.buttonText}>Reiniciar</Text>
      </Pressable>
    </View>
  );
}