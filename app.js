import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/+esm";

const game = new Chess();
const boardEl = document.querySelector("#board");
const output = document.querySelector("#output");
const fenEl = document.querySelector("#fen");
const depthEl = document.querySelector("#depth");
let selected = null, engine = null, ready = false, active = false;

const glyph = {wk:"♔",wq:"♕",wr:"♖",wb:"♗",wn:"♘",wp:"♙",bk:"♚",bq:"♛",br:"♜",bb:"♝",bn:"♞",bp:"♟"};
const files = "abcdefgh";
function render(){
  boardEl.innerHTML = "";
  const board = game.board();
  for(let r=0;r<8;r++) for(let c=0;c<8;c++){
    const sq = files[c] + (8-r), piece = board[r][c];
    const btn = document.createElement("button");
    btn.className = "square " + ((r+c)%2===0?"light":"dark") + (selected===sq?" selected":"");
    btn.textContent = piece ? glyph[piece.color+piece.type] : "";
    btn.setAttribute("aria-label",sq);
    btn.onclick = ()=>tap(sq);
    boardEl.appendChild(btn);
  }
  fenEl.value = game.fen();
  document.querySelector("#turn").textContent =
    game.isCheckmate() ? "Chiếu hết" : game.isDraw() ? "Ván hòa" :
    (game.turn()==="w"?"Lượt Trắng":"Lượt Đen") + (game.isCheck()?" • Đang bị chiếu":"");
}
function tap(sq){
  if(selected){
    try{
      const move = game.move({from:selected,to:sq,promotion:"q"});
      if(move){ selected=null; render(); return; }
    }catch(e){}
  }
  const p = game.get(sq);
  selected = p && p.color===game.turn() ? sq : null;
  render();
}
function initEngine(){
  try{
    // Lite single-thread build is selected for mobile memory/compatibility.
    engine = new Worker("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js");
    engine.onmessage = e => {
      const line = String(e.data);
      if(line==="uciok"){engine.postMessage("isready");return;}
      if(line==="readyok"){ready=true;output.textContent="Stockfish đã sẵn sàng. Nhấn PHÂN TÍCH THẾ CỜ.";return;}
      if(line.startsWith("info ")){
        const d = line.match(/\bdepth (\d+)/)?.[1];
        const cp = line.match(/\bscore cp (-?\d+)/)?.[1];
        const mate = line.match(/\bscore mate (-?\d+)/)?.[1];
        const pv = line.match(/\bpv (.+)$/)?.[1];
        if(d) output.textContent = `Depth: ${d}\nĐánh giá: ${mate ? "Mate " + mate : cp ? (Number(cp)/100).toFixed(2) + " pawn" : "đang tính"}\nBiến: ${pv||"…"}`;
      }
      if(line.startsWith("bestmove")){output.textContent += "\n\n"+line;active=false;}
    };
    engine.onerror = ()=>{output.textContent="Không tải được Stockfish. Kiểm tra mạng hoặc đường dẫn engine.";};
    engine.postMessage("uci");
  }catch(err){output.textContent="Lỗi khởi động engine: "+err.message;}
}
document.querySelector("#analyze").onclick = ()=>{
  if(!engine || !ready){output.textContent="Engine đang tải. Hãy chờ vài giây rồi thử lại.";return;}
  engine.postMessage("stop");
  engine.postMessage("position fen "+game.fen());
  engine.postMessage("go depth "+Number(depthEl.value));
  output.textContent="Đang phân tích…";
  active=true;
};
document.querySelector("#stop").onclick=()=>{if(engine&&active)engine.postMessage("stop");};
document.querySelector("#reset").onclick=()=>{game.reset();selected=null;render();};
document.querySelector("#undo").onclick=()=>{game.undo();selected=null;render();};
document.querySelector("#loadFen").onclick=()=>{
  try{game.load(fenEl.value.trim());selected=null;render();output.textContent="Đã nạp FEN hợp lệ.";}
  catch(e){output.textContent="FEN không hợp lệ: "+e.message;}
};
depthEl.oninput=()=>document.querySelector("#depthLabel").textContent=depthEl.value;
document.querySelector("#image").onchange=e=>{
  const f=e.target.files?.[0];if(!f)return;
  const img=document.querySelector("#preview");img.src=URL.createObjectURL(f);img.hidden=false;
};
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();initEngine();
