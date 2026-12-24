"use client";
import { sfx } from "@/lib/sfx";

export default function HostControls({
  isHost,
  phase,
  gameOver,
  dayResolved,
  onStartGame,
  onBeginNight,
  onPlayAgain,
}) {
  // After a page reload at the end of a game only the phase says it is over.
  const finished = !!gameOver || phase === "complete";
  const canBeginNight = !finished && phase === "day" && dayResolved;

  return (
    <div className="w95">
      <div className="w95-title">
        <span>MANAGER_OVERRIDE.EXE</span>
        <span className="w95-ctl">x</span>
      </div>

      <div className="p-3 flex flex-col gap-2">
        {!isHost ? (
          <div className="override-note py-2">
            ⚠ MANAGER CLEARANCE REQUIRED
            <br />
            — host controls the floor —
          </div>
        ) : (
          <>
            <div className="override-label">Phase Controls</div>
            <div className="override-sep" />

            {phase === "lobby" && (
              <button
                onClick={() => {
                  sfx.good();
                  onStartGame();
                }}
                className="btn95 override-btn"
              >
                START AUDIT SEQUENCE
              </button>
            )}

            {canBeginNight && (
              <button
                onClick={() => {
                  sfx.click();
                  onBeginNight();
                }}
                className="btn95 override-btn"
              >
                INITIATE NIGHT SHIFT
              </button>
            )}

            {finished && (
              <button
                onClick={() => {
                  sfx.good();
                  onPlayAgain();
                }}
                className="btn95 override-btn"
              >
                REOPEN BRANCH
              </button>
            )}

            {!finished && phase !== "lobby" && !canBeginNight && (
              <div className="override-note py-2">
                {phase === "day"
                  ? "VOTE IN PROGRESS..."
                  : "WAITING FOR SUB-ROUTINES..."}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
