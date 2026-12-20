// tcches AI Bot (Minimax + Alpha-Beta Pruning + Piece-Square Tables)

const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

// Piece-square tables from White's perspective (rank 8 at index 0 .. rank 1 at index 7)
const PST = {
  p: [
    0,  0,  0,  0,  0,  0,  0,  0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5,  5, 10, 25, 25, 10,  5,  5,
    0,  0,  0, 20, 20,  0,  0,  0,
    5, -5,-10,  0,  0,-10, -5,  5,
    5, 10, 10,-20,-20, 10, 10,  5,
    0,  0,  0,  0,  0,  0,  0,  0,
  ],
  n: [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,  0,  0,  0,  0,-20,-40,
    -30,  0, 10, 15, 15, 10,  0,-30,
    -30,  5, 15, 20, 20, 15,  5,-30,
    -30,  0, 15, 20, 20, 15,  0,-30,
    -30,  5, 10, 15, 15, 10,  5,-30,
    -40,-20,  0,  5,  5,  0,-20,-40,
    -50,-40,-30,-30,-30,-30,-40,-50,
  ],
  b: [
    -20,-10,-10,-10,-10,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5, 10, 10,  5,  0,-10,
    -10,  5,  5, 10, 10,  5,  5,-10,
    -10,  0, 10, 10, 10, 10,  0,-10,
    -10, 10, 10, 10, 10, 10, 10,-10,
    -10,  5,  0,  0,  0,  0,  5,-10,
    -20,-10,-10,-10,-10,-10,-10,-20,
  ],
  r: [
    0,  0,  0,  0,  0,  0,  0,  0,
    5, 10, 10, 10, 10, 10, 10,  5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    0,  0,  0,  5,  5,  0,  0,  0,
  ],
  q: [
    -20,-10,-10, -5, -5,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5,  5,  5,  5,  0,-10,
    -5,  0,  5,  5,  5,  5,  0, -5,
    0,  0,  5,  5,  5,  5,  0, -5,
    -10,  5,  5,  5,  5,  5,  0,-10,
    -10,  0,  5,  0,  0,  0,  0,-10,
    -20,-10,-10, -5, -5,-10,-10,-20,
  ],
  k: [
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -20,-30,-30,-40,-40,-30,-30,-20,
    -10,-20,-20,-20,-20,-20,-20,-10,
    20, 20,  0,  0,  0,  0, 20, 20,
    20, 30, 10,  0,  0, 10, 30, 20,
  ],
};

function evaluateBoard(chess) {
  if (chess.isCheckmate()) {
    return chess.turn() === 'w' ? -99999 : 99999;
  }
  if (chess.isDraw() || chess.isStalemate() || chess.isThreefoldRepetition() || chess.isInsufficientMaterial()) {
    return 0;
  }

  const board = chess.board();
  let score = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;
      const base = PIECE_VALUES[piece.type] || 0;
      const pstTable = PST[piece.type];
      const idx = piece.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
      const bonus = pstTable ? pstTable[idx] : 0;
      if (piece.color === 'w') {
        score += base + bonus;
      } else {
        score -= base + bonus;
      }
    }
  }

  return score;
}

function orderMoves(moves) {
  return moves.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    if (a.captured) scoreA += 10 * (PIECE_VALUES[a.captured] || 0) - (PIECE_VALUES[a.piece] || 0);
    if (b.captured) scoreB += 10 * (PIECE_VALUES[b.captured] || 0) - (PIECE_VALUES[b.piece] || 0);
    if (a.promotion) scoreA += 800;
    if (b.promotion) scoreB += 800;
    if (a.san && a.san.includes('+')) scoreA += 40;
    if (b.san && b.san.includes('+')) scoreB += 40;
    return scoreB - scoreA;
  });
}

function minimax(chess, depth, alpha, beta, maximizingWhite) {
  if (depth === 0 || chess.isGameOver()) {
    const val = evaluateBoard(chess);
    // Prefer faster checkmates
    if (val > 90000) return val + depth * 10;
    if (val < -90000) return val - depth * 10;
    return val;
  }

  const moves = orderMoves(chess.moves({ verbose: true }));

  if (maximizingWhite) {
    let best = -Infinity;
    for (const move of moves) {
      chess.move(move);
      const val = minimax(chess, depth - 1, alpha, beta, false);
      chess.undo();
      if (val > best) best = val;
      if (best > alpha) alpha = best;
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      chess.move(move);
      const val = minimax(chess, depth - 1, alpha, beta, true);
      chess.undo();
      if (val < best) best = val;
      if (best < beta) beta = best;
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function chooseBotMove(chess, level = 2) {
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  // Level 1 (Kolay): occasional random move + shallow evaluation with noise
  if (level === 1 && Math.random() < 0.35) {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  const depth = level === 1 ? 1 : level === 2 ? 2 : 3;
  const botIsWhite = chess.turn() === 'w';
  const ordered = orderMoves(moves);

  let bestMove = ordered[0];
  let bestVal = botIsWhite ? -Infinity : Infinity;

  for (const move of ordered) {
    chess.move(move);
    let val = minimax(chess, depth - 1, -Infinity, Infinity, !botIsWhite);
    chess.undo();

    // Slight randomness so bot doesn't play identical games every time
    const jitter = level === 1 ? (Math.random() - 0.5) * 45 : level === 2 ? (Math.random() - 0.5) * 14 : (Math.random() - 0.5) * 4;
    val += jitter;

    if (botIsWhite) {
      if (val > bestVal) {
        bestVal = val;
        bestMove = move;
      }
    } else {
      if (val < bestVal) {
        bestVal = val;
        bestMove = move;
      }
    }
  }

  return bestMove;
}

// --- AI Game Analyzer (Move-by-Move Evaluation, Accuracy & Best-Move Advice) ---
function findBestMoveAndScore(chess, depth = 2) {
  const moves = orderMoves(chess.moves({ verbose: true }));
  if (moves.length === 0) return { bestMove: null, bestScore: evaluateBoard(chess) };

  const whiteTurn = chess.turn() === 'w';
  let bestMove = moves[0];
  let bestScore = whiteTurn ? -Infinity : Infinity;

  for (const move of moves) {
    chess.move(move);
    const val = minimax(chess, depth - 1, -Infinity, Infinity, !whiteTurn);
    chess.undo();
    if (whiteTurn) {
      if (val > bestScore) { bestScore = val; bestMove = move; }
    } else {
      if (val < bestScore) { bestScore = val; bestMove = move; }
    }
  }
  return { bestMove, bestScore };
}

export function analyzeGame(ChessCtor, sanMoves) {
  const chess = new ChessCtor();
  const plies = [];
  const summary = {
    w: { best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0, totalLoss: 0, count: 0 },
    b: { best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0, totalLoss: 0, count: 0 },
  };

  for (let i = 0; i < sanMoves.length; i++) {
    const mover = chess.turn();
    const { bestMove, bestScore } = findBestMoveAndScore(chess, 2);

    let playedObj = null;
    try { playedObj = chess.move(sanMoves[i]); } catch { break; }
    if (!playedObj) break;

    const playedScore = chess.isGameOver()
      ? evaluateBoard(chess)
      : minimax(chess, 1, -Infinity, Infinity, chess.turn() === 'w');

    let cpLoss = 0;
    const isSameAsBest = bestMove && bestMove.from === playedObj.from && bestMove.to === playedObj.to && bestMove.promotion === playedObj.promotion;
    if (!isSameAsBest && !chess.isCheckmate()) {
      const rawLoss = mover === 'w' ? bestScore - playedScore : playedScore - bestScore;
      cpLoss = Math.max(0, Math.min(1200, Math.round(rawLoss)));
    }

    let grade = 'best', symbol = '⭐', label = 'En İyi Hamle', cls = 'an-best';
    if (cpLoss > 300) { grade = 'blunder'; symbol = '??'; label = 'Büyük Hata'; cls = 'an-blunder'; }
    else if (cpLoss > 150) { grade = 'mistake'; symbol = '?'; label = 'Hata'; cls = 'an-mistake'; }
    else if (cpLoss > 70) { grade = 'inaccuracy'; symbol = '?!'; label = 'Şüpheli Hamle'; cls = 'an-inacc'; }
    else if (cpLoss > 25) { grade = 'good'; symbol = '✅'; label = 'İyi Hamle'; cls = 'an-good'; }

    const s = summary[mover];
    s[grade]++;
    s.totalLoss += Math.min(500, cpLoss);
    s.count++;

    let advice = '';
    if (grade === 'best') {
      advice = `⭐ Harika! ${playedObj.san} bu konumdaki en güçlü hamleydi.`;
    } else if (grade === 'good') {
      advice = `✅ İyi hamle (${playedObj.san}).${bestMove && !isSameAsBest ? ` Alternatif olarak ${bestMove.san} da güçlüydü.` : ''}`;
    } else {
      const lossPawns = (cpLoss / 100).toFixed(1);
      advice = `${symbol} ${label}! ${playedObj.san} yerine ${bestMove ? bestMove.san : '?'} yapmalıydın (-${lossPawns} puan kayıp).`;
    }

    plies.push({
      ply: i + 1,
      mover,
      san: playedObj.san,
      from: playedObj.from,
      to: playedObj.to,
      evalCp: playedScore,
      cpLoss,
      grade,
      symbol,
      label,
      cls,
      bestSan: bestMove ? bestMove.san : null,
      bestFrom: bestMove ? bestMove.from : null,
      bestTo: bestMove ? bestMove.to : null,
      advice,
    });
  }

  const calcAcc = (st) => {
    if (!st.count) return 100;
    const avgLoss = st.totalLoss / st.count;
    return Math.max(15, Math.min(100, Math.round(100 - avgLoss * 0.22)));
  };

  return {
    plies,
    whiteAccuracy: calcAcc(summary.w),
    blackAccuracy: calcAcc(summary.b),
    summary,
  };
}

