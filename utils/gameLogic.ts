
import { Board, Player } from "@/types/types";

/* possibilidades de vitoria:
Alinhados Horizontal: [0,1,2], [3,4,5], [6,7,8]
Alinhados Vertical: [0,3,6], [1,4,7], [2,5,8]
Alinhados diagonal[0,4,8], [2,4,6]
*/

const valoresVitoria = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]

export function verificarVencedor(tabuleiro: Board): Player | null {
    
    for (const combo of valoresVitoria) {
        const [a, b, c] = combo;

        if (tabuleiro[a] === tabuleiro[b] && tabuleiro[b] === tabuleiro[c] && tabuleiro[a] !== null) {
            return tabuleiro[a] as Player;
        }
    }
    return null;
}

export function verificaEmpate(tabuleiro: Board): boolean {
  return tabuleiro.every((casa) => casa !== null);
}