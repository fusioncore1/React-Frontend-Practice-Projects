// importing internal components:
import Square from './Square.jsx';

const Board = ({ xIsNext, squares, onPlay }) => {

	// defining state variables:
	// const [squares, setSquares] = useState(Array(9).fill(null));   // array of all squares
	// const [xIsNext, setXIsNext] = useState(true);    // determines which turn it is (is it 'X' or 'O')

	// function to change the value of square array's element:
	function handleClick(i) {
		const nextSquares = squares.slice();

		// checking if the square is already filled:
		if (squares[i] || calculateWinner(squares)) {
			return;             // early return means we are exiting the function from here
		}

		// determining which player has to move:
		if (xIsNext) {
			nextSquares[i] = 'X';
		} else {
			nextSquares[i] = 'O';
		}


		// // nextSquares[i] = 'X';                 // first element will always have 'X' when clicked
		// setSquares(nextSquares);

		// // flipping the value of xIsNext:
		// setXIsNext(!xIsNext);

		// using onPlay() function in place of above setSqaures() and setXIsNext():
		onPlay(nextSquares);
	}

	// determining when the game is over:
	const winner = calculateWinner(squares);
	let status;
	if (winner) {
		status = 'Winner: ' + winner;
	} else {
		status = 'Next player: ' + (xIsNext ? 'X' : 'O');
	}

	return (
		<>
			<div>{status}</div>
			<div className="board-row">
				<Square value={squares[0]} onSquareClick={() => handleClick(0)} />
				<Square value={squares[1]} onSquareClick={() => handleClick(1)} />
				<Square value={squares[2]} onSquareClick={() => handleClick(2)} />
			</div>

			<div className="board-row">
				<Square value={squares[3]} onSquareClick={() => handleClick(3)} />
				<Square value={squares[4]} onSquareClick={() => handleClick(4)} />
				<Square value={squares[5]} onSquareClick={() => handleClick(5)} />
			</div>

			<div className="board-row">
				<Square value={squares[6]} onSquareClick={() => handleClick(6)} />
				<Square value={squares[7]} onSquareClick={() => handleClick(7)} />
				<Square value={squares[8]} onSquareClick={() => handleClick(8)} />
			</div>
		</>
	)
}

// Function to calculate winner:
function calculateWinner(squares) {
	const lines = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	for (let i = 0; i < lines.length; i++) {
		const [a, b, c] = lines[i];

		if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
			return squares[a];
		}
	}

	return null;
}

/*

Arrangement of squares on board with numberings:

0 1 2
3 4 5
6 7 8

*/

export default Board;
