export default function getDuration(src) {
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.src = src;

    audio.onloadeddata = () => {
      resolve(audio.duration)
    };

    audio.onerror = () => {
      resolve(0);
    };

  });
} 