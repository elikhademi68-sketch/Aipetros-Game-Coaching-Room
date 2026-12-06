/**
 * Entry pill for the immersive training room, mounted in the main HUD.
 */
interface TrainingRoomEntryButtonProps {
  onEnter: () => void;
  accentHex?: string;
}

export function TrainingRoomEntryButton({
  onEnter,
  accentHex = '#38bdf8',
}: TrainingRoomEntryButtonProps) {
  return (
    <button
      type="button"
      onClick={onEnter}
      data-testid="open-training-room"
      className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/14 bg-[#070c14]/78 px-3 py-1.5 text-[11px] font-semibold text-slate-100 shadow-[0_10px_26px_rgba(0,0,0,0.42)] backdrop-blur-xl transition-colors hover:border-white/30 hover:text-white"
      style={{ boxShadow: `inset 0 0 0 1px ${accentHex}33` }}
    >
      <span
        className="flex h-4 w-4 items-center justify-center rounded-full"
        style={{ backgroundColor: `${accentHex}2e`, color: accentHex }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentHex }} />
      </span>
      Enter 3D Training Room
    </button>
  );
}

export default TrainingRoomEntryButton;