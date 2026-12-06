/**
 * AIGAMERIA — the game coaching room.
 *
 * The whole application is this one room. There are no hub screens, domain
 * tabs, launchers or menus before it: the room itself holds the three stations
 * — the ceiling projector with the video panel, the teaching board, and the
 * console training station (the Petros-gamepad interface) — and the camera is
 * application controlled so the composition can never be broken by the user.
 */
import { lazy, Suspense } from 'react';

const TrainingRoomStage = lazy(async () => {
  const module = await import('./modules/training-room/TrainingRoomStage');
  return { default: module.TrainingRoomStage };
});

function RoomBootScreen() {
  return (
    <div className="flex h-dvh w-screen flex-col items-center justify-center gap-5 bg-[#04070b] px-8">
      <div className="relative h-12 w-12">
        <span className="absolute inset-0 rounded-full border border-cyan-400/20" />
        <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-cyan-300" />
        <span className="absolute inset-[38%] rounded-full bg-cyan-300/80 blur-[1px]" />
      </div>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="text-[10px] font-bold tracking-[0.34em] text-cyan-300/80">
          AIGAMERIA
        </span>
        <span className="text-[13px] font-medium tracking-tight text-slate-200">
          Preparing your coaching room…
        </span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-[#04070b] text-slate-100 antialiased">
      <Suspense fallback={<RoomBootScreen />}>
        <TrainingRoomStage />
      </Suspense>
    </main>
  );
}
