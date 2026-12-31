"use client";
const list = [["Soft piano", "piano"], ["Rain", "nature"], ["Ocean waves", "nature"], ["Night wind", "ambient"], ["Deep drone", "ambient"]];
export default function Tracks({ room }: { room?: string }) {
  return <div className="tiles">{list.map(([name, r], i) => (!room || r === room) && <button key={name} onClick={() => dispatchEvent(new CustomEvent("play-track", { detail: i }))}>Play {name.toLowerCase()}</button>)}</div>;
}
