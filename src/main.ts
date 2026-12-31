import '@fontsource-variable/nunito';
import './style.css';
import Phaser from 'phaser';
import { fitCanvas, view } from './screen';
import { title } from './content';
import { setUpTouch } from './ui/touch';
import { Boot } from './world/Boot';
import { Title } from './world/Title';
import { World } from './world/World';

document.title = title.name;
setUpTouch();

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: view.w,
  height: view.h,
  pixelArt: true,
  roundPixels: true,
  scale: { mode: Phaser.Scale.NONE },
  audio: { noAudio: true },
  // the page handles all input; Phaser's touch handling would cancel taps on the picture
  input: { keyboard: false, mouse: false, touch: false },
  // last resort: a picture that still can't load is invisible, never a black square
  images: { missing: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==' },
  scene: [Boot, Title, World],
});
game.events.once(Phaser.Core.Events.READY, () => fitCanvas(game));
if (import.meta.env.DEV) Object.assign(window, { game }); // lets tests look inside
