
type Cell = 'X' | 'O' | null;
type Player = 'X' | 'O';
type Board = Cell[]

/* possibilidades de vitoria:
Alinhados Horizontal: [0,1,2], [3,4,5], [6,7,8]
Alinhados Vertical: [0,3,6], [1,4,7], [2,5,8]
Alinhados diagonal[0,4,8], [2,4,6]
*/

const valoresVitoria = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]

export default function CheckWinner(board: Board): Player | null {
    
    for (const combo of valoresVitoria) {
        const [a, b, c] = combo;

        if (board[a] === board[b] && board[b] === board[c] && board[a] !== null) {
            return board[a] as Player;
        }
    }
    return null;
}