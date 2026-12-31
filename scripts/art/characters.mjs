// Characters are drawn by hand as letter grids: a head and a body per direction.
// Sheet layout: rows = down, left, right, up. Columns = idle, step A, step B.
import { Canvas } from './canvas.mjs';

const HEAD = {};
const BODY = {};

// ---- Player: tousled hair ----
HEAD.tousled = {
  down: [
    '.......KK.KK......',
    '.....KK33K32KK....',
    '...KK3443332221K..',
    '..K334443332221K..',
    '.K33444333222211K.',
    '.K33443332222211K.',
    '.K34433322232211K.',
    '.K33323322322111K.',
    '.K232s32s22s2s11K.',
    '..K2ssssssssst1K..',
    '..KsssesssesstsK..',
    '..KtssesssesstK...',
    '...KtsssssssttK...',
    '....KKttttttKK....',
  ],
  side: [ // faces left
    '......KKK.KK......',
    '....KK333K22KK....',
    '...K3344332222KK..',
    '..K344433322221K..',
    '.K3444333222211K..',
    '.K34433332222211K.',
    '.K33333222222211K.',
    '..K3232232222211K.',
    '..Ks2s232222211K..',
    '..Kssss2sts2111K..',
    '..Ksesss2tt211K...',
    '..Ksessssst21K....',
    '..KKsssssttKK.....',
    '....KKtttKK.......',
  ],
  up: [
    '......KK.KK.......',
    '....KK32K222KK....',
    '..K3344333222KK...',
    '..K334443332221K..',
    '.K33444333222211K.',
    '.K33443332222211K.',
    '.K34433332222211K.',
    '.K33433322222211K.',
    '.K33333232222111K.',
    '.K23332223222111K.',
    '..K232222222111K..',
    '..K122222122111K..',
    '...K1121121111K...',
    '....KK1KK1KKK.....',
  ],
};

// ---- Gardener: wide straw hat with a ribbon ----
HEAD.strawhat = {
  down: [
    '......KKKKKK......',
    '....KK444332KK....',
    '...K4443333322K...',
    '...K4433333322K...',
    '..KKRRRRRRRrrrKK..',
    '.K43rRRRRRrrrr22K.',
    'K4433333333332221K',
    'K1333333333322211K',
    '.KK11222222221KK..',
    '..KhhsssssssthhK..',
    '..KhssesssessthK..',
    '..KhssesssessthK..',
    '...KtsussssutgK...',
    '....KKttttttKK....',
  ],
  side: [
    '......KKKKKK......',
    '....KK444332KK....',
    '...K4443333322K...',
    '...K4433333322K...',
    '..KKRRRRRRRrrrKK..',
    '.K43RRRRRRrrrr22K.',
    'K4433333333332221K',
    'K1333333333322211K',
    '.KK1122222221KKK..',
    '...Ksssssthhhg1K..',
    '...KsessshhhhgK...',
    '...KsesssthhggK...',
    '...KKsussttggK....',
    '.....KKtttKKK.....',
  ],
  up: [
    '......KKKKKK......',
    '....KK444332KK....',
    '...K4443333322K...',
    '...K4433333322K...',
    '..KKRRRRRRRrrrKK..',
    '.K43RRRRRRrrrr22K.',
    'K4433333333332221K',
    'K1333333333322211K',
    '.KK11222222211KK..',
    '..KhhhhhhhhhggK...',
    '..KhhhhhhhhgggK...',
    '..KhhhghhhghggK...',
    '...KghhhghhggK....',
    '....KKgKKgKKK.....',
  ],
};

// ---- Neighbour: long dark hair with a flower tucked in ----
HEAD.longhair = {
  down: [
    '......KKKKKK......', '....KK333322KK....', '...K3443332221K...', '..K344433322221K..', '.K34443333222211K.', '.K3443333322RR11K.', '.K344333332RYR11K.',
    '.K3333333222RR11K.', '.K332s3ss32s2211K.', '.K32ssssssssst11K.', '.K32ssesssesst11K.', '.K32ssesssesst11K.', '.K321tssssstt111K.', '.K321KttttttK111K.',
  ],
  side: [
    '......KKKKKK......', '....KK333322KK....', '...K3443332221K...', '..K344433332221K..', '..K3444333322211K.', '.K34433333RR2211K.', '.K3333333RYR2211K.',
    '..K323233RR22211K.', '..Kss2s3222222211K', '..Kssssst22222211K', '..Ksesssst2222211K', '..Ksesssst2222111K', '..KKssssstt222111K', '....KKttttK22111K.',
  ],
  up: [
    '......KKKKKK......', '....KK333322KK....', '...K3443332221K...', '..K344433322221K..', '.K34443333222211K.', '.K34433333222211K.', '.K34433333222211K.',
    '.K33433333222211K.', '.K33333332222211K.', '.K33333322222211K.', '.K33323322222111K.', '.K32323322122111K.', '.K32323222121111K.', '.KK222212211111KK.',
  ],
};

// ---- Youngster: knitted hat with a pompom ----
HEAD.pompom = {
  down: [
    '.......KKKK.......', '......KyyzzK......', '....KKKyzzzKKK....', '...KRRRRRRrrrrK...', '..KRRRRRRRrrrrrK..', '.KRRRRRRRRRrrrrrK.', '.KRRRRRRRRRrrrrrK.',
    '.KyyzyyzyyzyyzzzK.', '.KyyzyyzyyzyyzzzK.', '..K2s2ssss2ss21K..', '..KsssesssesstsK..', '..KtssesssesstsK..', '...KtusssssutK....', '....KKttttttKK....',
  ],
  side: [
    '........KKKK......', '.......KyyzzK.....', '....KKKKyzzzKKK...', '...KRRRRRRrrrrrK..', '..KRRRRRRRrrrrrrK.', '..KRRRRRRRRrrrrrK.', '.KRRRRRRRRRrrrrrK.',
    '.KyyzyyzyyzyyzzzK.', '.KyyzyyzyyzyyzzzK.', '..Kss2ss2222211K..', '..Ksesss2st211K...', '..Ksessssst21K....', '..KKsussssttKK....', '....KKttttKK......',
  ],
  up: [
    '.......KKKK.......', '......KyyzzK......', '....KKKyzzzKKK....', '...KRRRRRRrrrrK...', '..KRRRRRRRrrrrrK..', '.KRRRRRRRRRrrrrrK.', '.KRRRRRRRRRrrrrrK.',
    '.KyyzyyzyyzyyzzzK.', '.KyyzyyzyyzyyzzzK.', '..K322322222211K..', '..K322222222111K..', '..K122221221111K..', '...K1121121111K...', '....KKKKKKKKKK....',
  ],
};

BODY.coat = {
  down: [[
    '....KyyyyyyyzK....',
    '...KaKzyyyzzKbK...',
    '..KabKayzabbKbcK..',
    '..KabKayybbbKbcK..',
    '..KssKaazbbcKstK..',
    '...KKKabbbccKKK...',
    '....KcccccccK.....',
    '....KppqKKppqK....',
    '....KwwxKKwwxK....',
    '.....KKK..KKK.....',
  ], [
    '....KyyyyyyyzK....',
    '...KaKzyyyzzKbK...',
    '..KabKayzabbKbcK..',
    '..KabKayybbbKstK..',
    '..KbbKaazbbcKKK...',
    '..KssKabbbccK.....',
    '...KKcccccccK.....',
    '....KppqKwwxK.....',
    '....KppqKKKK......',
    '....KwwxK.........',
    '.....KKK..........',
  ]],
  side: [[
    '....KyyyyyzzK.....',
    '.....KzyybzyzK....',
    '.....KaabbKzyK....',
    '.....KaKabbKK.....',
    '.....KaKabbcK.....',
    '.....KaKstbcK.....',
    '.....KccKKccK.....',
    '......KppqqK......',
    '......KwwwxK......',
    '......KKKKK.......',
  ], [
    '....KyyyyyzzK.....',
    '.....KzyybzyKK....',
    '.....KaabbbKzyK...',
    '....KKabKabbKK....',
    '...KsaabKKbbcK....',
    '...KKKaabbbccK....',
    '.....KcccccccK....',
    '....KppqKKqqqK....',
    '...KwwwK..KqqxK...',
    '...KKKKK...KxxK...',
    '............KK....',
  ], [
    '....KyyyyyzzK.....',
    '.....KzyybzyKK....',
    '.....KaabbbKzyK...',
    '.....KabKabKKK....',
    '.....KabKaabsK....',
    '.....KaabKKKKK....',
    '.....KcccccccK....',
    '....KqqqKKppqK....',
    '...KxxxK..KppwK...',
    '...KKKKK...KwwK...',
    '............KK....',
  ]],
  up: [[
    '....KzyyyyyzzK....',
    '...KaKzzzyzKKbK...',
    '..KabKaazybbKbcK..',
    '..KabKabzybbKbcK..',
    '..KssKabbzbcKstK..',
    '...KKKabbbccKKK...',
    '....KcccccccK.....',
    '....KppqKKppqK....',
    '....KwwxKKwwxK....',
    '.....KKK..KKK.....',
  ], [
    '....KzyyyyyzzK....',
    '...KaKzzzyzKKbK...',
    '..KabKaazybbKbcK..',
    '..KabKabzybbKstK..',
    '..KbbKabbzbcKKK...',
    '..KssKabbbccK.....',
    '...KKcccccccK.....',
    '....KppqKwwxK.....',
    '....KppqKKKK......',
    '....KwwxK.........',
    '.....KKK..........',
  ]],
};

export const LOOKS = {
  player: {
    head: 'tousled', body: 'coat',
    pal: {
      K: '#221a26',
      1: '#1d1a24', 2: '#2a2733', 3: '#3a3746', 4: '#5a5870',
      s: '#b97a50', t: '#955a3c', e: '#24151a',
      a: '#7fa8cc', b: '#5580ae', c: '#3d5c8a',
      y: '#fbd468', z: '#d99a3c',
      p: '#8a7466', q: '#66524e', w: '#a8643e', x: '#7a4232',
    },
  },
  gardener: {
    head: 'strawhat', body: 'coat',
    pal: {
      K: '#42293a',
      1: '#b07a3e', 2: '#d3a253', 3: '#edc873', 4: '#fbe5a0',
      R: '#d8674e', r: '#ac4543',
      h: '#f3ece2', g: '#c9bcc0',
      s: '#f6cfa6', t: '#d99c7c', e: '#4a2c34', u: '#f0a58c', p: '#7d8a62',
      a: '#b98bb4', b: '#94678f', c: '#6e4a70',
      y: '#f7ecd2', z: '#d8c3a4',
      q: '#5b6a4c', w: '#8a6a4a', x: '#654a3a',
    },
  },
  neighbour: {
    head: 'longhair', body: 'coat',
    pal: {
      K: '#2f2238', 1: '#3a2c48', 2: '#4f3c5c', 3: '#6a5276', 4: '#957a9c', R: '#fff1dc', Y: '#fbd468',
      s: '#d9a27c', t: '#b57a60', e: '#33202c',
      a: '#f0a27a', b: '#d8775c', c: '#b05448', y: '#fff1dc', z: '#e0c3a0', p: '#e7c987', q: '#c39a5c', w: '#7a4a4a', x: '#5a363c',
    },
  },
  youngster: {
    head: 'pompom', body: 'coat',
    pal: {
      K: '#263a3c', 1: '#5e3b30', 2: '#80523a', 3: '#a06c48', R: '#5fa79a', r: '#3f8280', y: '#fbeecb', z: '#e0c795',
      s: '#f3c79c', t: '#cf9574', e: '#3b2530', u: '#ee9c80',
      a: '#f7d57c', b: '#e0ac4e', c: '#b88036', p: '#6d7ba0', q: '#4f5b80', w: '#c25c46', x: '#8c3e3a',
    },
  },
};

export function characterSheet({ head, body, pal }) {
  const sheet = new Canvas(96, 128);
  const H = HEAD[head], B = BODY[body];
  const draw = (col, row, headMap, bodyMap, flip, flipBody, bob) => {
    const f = new Canvas(32, 32);
    const top = 5;
    f.map(7, top + 13, bodyMap, pal, flipBody);
    f.map(7, top + bob, headMap, pal, flip);
    sheet.blit(f, col * 32, row * 32);
  };
  for (const [row, dir] of [[0, 'down'], [3, 'up']]) {
    draw(0, row, H[dir], B[dir][0], false, false, 0);
    draw(1, row, H[dir], B[dir][1], false, false, 1);
    draw(2, row, H[dir], B[dir][1], false, true, 1);
  }
  for (const [row, flip] of [[1, false], [2, true]]) {
    for (let c = 0; c < 3; c++) draw(c, row, H.side, B.side[c], flip, flip, c ? 1 : 0);
  }
  return sheet;
}

export function shadow() {
  const c = new Canvas(20, 9);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 20; x++) {
    if (((x - 9.5) / 9.6) ** 2 + ((y - 4) / 4.3) ** 2 <= 1) c.set(x, y, '#2c3a4a', 96);
  }
  return c;
}
