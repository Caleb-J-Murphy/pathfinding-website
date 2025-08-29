import { useEffect, useState } from 'react';
import './App.css';
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faSquare,      // Empty
  faGripLines,   // Wall
  faFlagCheckered, // End
  faPlay,        // Start
  faGift         // Reward
} from "@fortawesome/free-solid-svg-icons";

const nodeStates = ["Empty", "Wall", "End", "Start", "Reward"] as const;
type NodeState = (typeof nodeStates)[number];
const iconFromState: Record<NodeState, IconDefinition> = {
  Empty: faSquare,
  Wall: faGripLines,
  End: faFlagCheckered,
  Start: faPlay,
  Reward: faGift,
};

function nextState(state: NodeState) {
  const index = nodeStates.findIndex((s) => s === state);
  return nodeStates[(index + 1) % nodeStates.length];
}

type Node = {
  pos: {
    x: number,
    y: number;
  },
  state: "Empty" | "Wall" | "End" | "Start" | "Reward";
  value: number | null;
  siblings: Node[];
}

function createEmptyNode({ x, y }: { x: number, y: number }) {
  const emptyNode: Node = {
    pos: {
      x,
      y,
    },
    state: "Empty",
    value: null,
    siblings: [],
  };
  return emptyNode;
}


function App() {
  const rows = 16;
  const cols = 16;
  const [grid, setGrid] = useState<Node[][]>([]);
  useEffect(() => {
    const initialGrid = Array.from({ length: rows }, (_, row) =>
      Array.from({ length: cols }, (_, col) =>
        createEmptyNode({ x: col, y: row })
      )
    );
    setGrid(initialGrid);
  }, []);

  const toggleState = (x: number, y: number) => {
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(r => r.slice());
      newGrid[y][x] = {
        ...newGrid[y][x],
        state: nextState(newGrid[y][x].state),
      };
      return newGrid;
    });
  };

  return (
    <div
      className="Board"
      style={{
        display: "grid",
        gridTemplateRows: `repeat(${rows}, 15px)`,
        gridTemplateColumns: `repeat(${cols}, 15px)`,
      }}
    >
      {grid.map((row) =>
        row.map((cell) => (
          <div
            key={`${cell.pos.x}-${cell.pos.y}`}
            className="Box"
            onClick={() => toggleState(cell.pos.x, cell.pos.y)}
          >
            {/* Show an icon that matches the state */}
          </div>
        ))
      )}
    </div>
  );
}

export default App;
