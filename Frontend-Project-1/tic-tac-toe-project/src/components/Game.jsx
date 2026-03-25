// core modules/packages/libraries:
import { useState } from 'react';

// internal modules/packages/libraries:
import Board from './Board.jsx';

export default function Game() {

	// state variables:
	// const [xIsNext, setXIsNext] = useState(true);      // this was an extra state variable:
	const [history, setHistory] = useState([Array(9).fill(null)]);
	const [currentMove, setCurrentMove] = useState(0);

	// replacing that state variable with something viable:
	const xIsNext = currentMove % 2 === 0;

	// to get data for rendering last squares:
	// const currentSquares = history[history.length - 1];    // old code
	const currentSquares = history[currentMove];    // new code

	// function to handle playing:
	function handlePlay(nextSquares) {
		// Previous Code:
		// // updating the history by appending the last move values:
		// setHistory([...history, nextSquares]);

		// // changing the user turn:
		// setXIsNext(!xIsNext);

		// New Code:

		// setting nextHistory's value (if user comes backwards, this will work as per that, or will pass the full history):
		const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

		// setting the state variables:
		setHistory(nextHistory);
		setCurrentMove(nextHistory.length - 1);
		// setXIsNext(!xIsNext);      // flipping to next player    // now we don't need this
	}

	// function to jump to previous moves:
	const jumpTo = (nextMove) => {
		setCurrentMove(nextMove);
	}

	const moves = history.map((squares, move) => {     // squares will act as key I think
		let description;

		// if ending move, then start the game again:
		if (move > 0) {
			description = 'Go to move #' + move;
		} else {
			description = 'Go to game start';
		}
		return (
			<li key={move}>
				<button onClick={() => jumpTo(move)}>{description}</button>
			</li>
		);
	});

	return (
		<div className="game">
			<div className="game-board">
				<Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
			</div>
			<div className="game-info">
				<ol>{moves}</ol>
			</div>
		</div>
	);
}
