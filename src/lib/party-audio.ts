/** A rejected audible autoplay must never silently mute a party viewer. */
export async function playPartyVideo(video: HTMLVideoElement, enableSound = false): Promise<boolean> {
  if (enableSound) {
    video.defaultMuted = false;
    video.muted = false;
    if (video.volume === 0) video.volume = 1;
  }
  try {
    await video.play();
    return true;
  } catch {
    return false;
  }
}