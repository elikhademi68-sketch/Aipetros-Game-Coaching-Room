/** Hash route for the immersive training room (works on any static host). */
export const TRAINING_ROOM_HASH = '#/training-room';

export function isTrainingRoomHash(hash: string): boolean {
  return hash.startsWith('#/training-room');
}