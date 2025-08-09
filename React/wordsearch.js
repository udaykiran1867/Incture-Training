// function exist(board, word) {
//     const rows = board.length;
//     const cols = board[0].length;
//     const directions = [[0,1], [1,0], [0,-1], [-1,0]]; // right, down, left, up
//     for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//             if (board[r][c] !== word[0]) continue;
//             const stack = [{
//                 row: r,
//                 col: c,
//                 idx: 0,
//                 visited: new Set([`${r},${c}`])
//             }];
//             while (stack.length) {
//                 const {row, col, idx, visited} = stack.pop();
//                 if (idx === word.length - 1) return true;
//                 for (const [dr, dc] of directions) {
//                     const nr = row + dr;
//                     const nc = col + dc;
//                     const key = `${nr},${nc}`;
//                     if (
//                         nr >= 0 && nr < rows &&
//                         nc >= 0 && nc < cols &&
//                         board[nr][nc] === word[idx + 1] &&
//                         !visited.has(key)
//                     ) {
//                         const nextVisited = new Set(visited);
//                         nextVisited.add(key);
//                         stack.push({
//                             row: nr,
//                             col: nc,
//                             idx: idx + 1,
//                             visited: nextVisited
//                         });
//                     }
//                 }
//             }
//         }
//     }

//     return false;
// }

// const board = [
//     ['A', 'B', 'C', 'E'],
//     ['S', 'F', 'C', 'S'],
//     ['A', 'D', 'E', 'E']
// ];
// console.log(exist(board, "ABCCED"));


function Alex(timeStr) {
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

 
  if (modifier === "PM" && hours !== 12) {
    hours += 12;
  } else if (modifier === "AM" && hours === 12) {
    hours = 0;
  }

  const totalTime = hours + minutes / 60;

  if (totalTime > 5 && totalTime <= 9) {
    return "cardio session";
  } else if (totalTime > 9 && totalTime <= 12) {
    return "strength training";
  } else if (totalTime > 12 && totalTime <= 17) {
    return "yoga and flexibility";
  } else if (totalTime > 17 && totalTime <= 20) {
    return "high-intensity interval training";
  } else if (totalTime > 20 && totalTime <= 24) {
    return "light stretching and cool down";
  } else {
    return "invalid";
  }
}


console.log(Alex("06:30 AM")); // cardio session
console.log(Alex("10:15 AM")); // strength training
console.log(Alex("03:00 PM")); // yoga and flexibility
console.log(Alex("05:45 PM")); // high-intensity interval training
console.log(Alex("09:10 PM")); // light stretching and cool down


const math = require('mathjs');

function sqrtExpression(exp, vari, val) {
    if (vari.length !== val.length) {
        return -1;
    }

    // Create a scope object mapping variables to values
    let scope = {};
    for (let i = 0; i < vari.length; i++) {
        scope[vari[i]] = val[i];
    }

    // Evaluate the expression
    let result = math.evaluate(exp, scope);

    // Check if result is negative
    if (result < 0) {
        return -1;
    }

    return Math.sqrt(result);
}


