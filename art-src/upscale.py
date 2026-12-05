"""
Optional: 4x AI super-resolution of the nine design panels (better than a plain resize).

Setup (once):
  python3 -m venv .venv-sr && .venv-sr/bin/pip install "opencv-contrib-python-headless<5"
  curl -L -o art-src/.cache/EDSR_x4.pb \
    https://raw.githubusercontent.com/Saafke/EDSR_Tensorflow/master/models/EDSR_x4.pb
Run:
  .venv-sr/bin/python -I art-src/upscale.py      (≈40 s per panel on CPU)
Then: npm run art
"""
import os
import cv2

CACHE = os.path.join('art-src', '.cache')
BOARD = os.path.join('art-src', 'source', 'design-board.webp')
COLS = [(0, 544), (555, 1113), (1125, 1671)]
ROWS = [(0, 307), (316, 611), (621, 940)]
INSET = 2

board = cv2.imread(BOARD)
sr = cv2.dnn_superres.DnnSuperResImpl_create()
sr.readModel(os.path.join(CACHE, 'EDSR_x4.pb'))
sr.setModel('edsr', 4)
os.makedirs(os.path.join(CACHE, 'up'), exist_ok=True)
n = 1
for y0, y1 in ROWS:
    for x0, x1 in COLS:
        panel = board[y0 + INSET:y1 - INSET + 1, x0 + INSET:x1 - INSET + 1]
        cv2.imwrite(os.path.join(CACHE, 'up', f'p{n}.png'), sr.upsample(panel))
        print('panel', n, 'done', flush=True)
        n += 1
