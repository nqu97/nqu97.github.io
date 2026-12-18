#!/usr/bin/env python3
"""Build data for sites/digit-draw from MNIST (LeCun, Cortes and Burges, CC BY-SA 3.0).

Writes:
  sites/digit-draw/model.json  - a 784-64-10 network (ReLU, softmax) trained on all 60,000 training digits,
                                 weights stored as int8 with one scale per layer (base64)
  sites/digit-draw/digits.png  - 6,000 digits (5,000 from the training set, 1,000 from the test set) in a 100-column grid
  sites/digit-draw/digits.json - their labels and the split
Run: python3 scripts/digits/build_digits.py [mnist-dir]  (downloads MNIST to a temp dir if no dir is given)
"""
import base64, gzip, json, os, sys, tempfile, urllib.request
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "sites/digit-draw")
src = sys.argv[1] if len(sys.argv) > 1 else tempfile.mkdtemp()
FILES = ["train-images-idx3-ubyte", "train-labels-idx1-ubyte", "t10k-images-idx3-ubyte", "t10k-labels-idx1-ubyte"]
for f in FILES:
    p = os.path.join(src, f + ".gz")
    if not os.path.exists(p):
        urllib.request.urlretrieve(f"https://ossci-datasets.s3.amazonaws.com/mnist/{f}.gz", p)
def images(f): d = gzip.open(os.path.join(src, f + ".gz")).read(); return np.frombuffer(d, np.uint8, offset=16).reshape(-1, 784)
def labels(f): d = gzip.open(os.path.join(src, f + ".gz")).read(); return np.frombuffer(d, np.uint8, offset=8)
Xtr, ytr, Xte, yte = images(FILES[0]), labels(FILES[1]), images(FILES[2]), labels(FILES[3])

rng = np.random.default_rng(7)
X = Xtr.astype(np.float32) / 255
Xt = Xte.astype(np.float32) / 255
H = 64
W1 = rng.normal(0, np.sqrt(2 / 784), (784, H)).astype(np.float32); b1 = np.zeros(H, np.float32)
W2 = rng.normal(0, np.sqrt(2 / H), (H, 10)).astype(np.float32); b2 = np.zeros(10, np.float32)
params = [W1, b1, W2, b2]; m = [np.zeros_like(p) for p in params]; v = [np.zeros_like(p) for p in params]
def forward(x, P):
    h = np.maximum(0, x @ P[0] + P[1]); z = h @ P[2] + P[3]; z = z - z.max(1, keepdims=True); e = np.exp(z); return h, e / e.sum(1, keepdims=True)
def shift(batch):  # small random shifts so the net copes with digits that are not perfectly centred
    out = np.zeros_like(batch); imgs = batch.reshape(-1, 28, 28)
    for i, im in enumerate(imgs):
        dx, dy = rng.integers(-2, 3, 2); out[i] = np.roll(np.roll(im, dy, 0), dx, 1).reshape(784)
    return out
step, lr = 0, 1e-3
for epoch in range(12):
    idx = rng.permutation(len(X))
    for k in range(0, len(X), 128):
        xb = shift(X[idx[k:k + 128]]); yb = ytr[idx[k:k + 128]]
        h, p = forward(xb, params); g = p.copy(); g[np.arange(len(yb)), yb] -= 1; g /= len(yb)
        dW2 = h.T @ g; db2 = g.sum(0); dh = g @ params[2].T; dh[h <= 0] = 0; dW1 = xb.T @ dh; db1 = dh.sum(0)
        step += 1
        for i, gr in enumerate([dW1, db1, dW2, db2]):
            m[i] = 0.9 * m[i] + 0.1 * gr; v[i] = 0.999 * v[i] + 0.001 * gr * gr
            params[i] -= lr * (m[i] / (1 - 0.9 ** step)) / (np.sqrt(v[i] / (1 - 0.999 ** step)) + 1e-8)
    acc = (forward(Xt, params)[1].argmax(1) == yte).mean()
    print(f"epoch {epoch + 1}: test accuracy {acc:.4f}")

def q8(a):
    s = float(np.abs(a).max()) / 127 or 1.0
    return base64.b64encode(np.clip(np.round(a / s), -127, 127).astype(np.int8).tobytes()).decode(), s
Q = [q8(p) for p in params]
deq = [np.frombuffer(base64.b64decode(b), np.int8).astype(np.float32).reshape(p.shape) * s for (b, s), p in zip(Q, params)]
qacc = float((forward(Xt, deq)[1].argmax(1) == yte).mean())
model = {"about": "784-64-10 MLP trained on the 60,000 MNIST training digits (LeCun, Cortes, Burges; CC BY-SA 3.0). int8 weights, one scale per tensor.",
         "layers": [784, H, 10], "testAccuracy": round(qacc, 4),
         "W1": Q[0][0], "s1": Q[0][1], "b1": Q[1][0], "sb1": Q[1][1], "W2": Q[2][0], "s2": Q[2][1], "b2": Q[3][0], "sb2": Q[3][1]}
json.dump(model, open(os.path.join(OUT, "model.json"), "w"), separators=(",", ":"))
print("quantised test accuracy", qacc)

# subset for training in the browser: balanced picks
sel_tr = np.concatenate([rng.choice(np.where(ytr == d)[0], 500, replace=False) for d in range(10)]); rng.shuffle(sel_tr)
sel_te = np.concatenate([rng.choice(np.where(yte == d)[0], 100, replace=False) for d in range(10)]); rng.shuffle(sel_te)
imgs = np.concatenate([Xtr[sel_tr], Xte[sel_te]]).reshape(-1, 28, 28); labs = np.concatenate([ytr[sel_tr], yte[sel_te]])
cols, n = 100, len(imgs); rows = (n + cols - 1) // cols
sheet = np.zeros((rows * 28, cols * 28), np.uint8)
for i, im in enumerate(imgs): r, c = divmod(i, cols); sheet[r * 28:(r + 1) * 28, c * 28:(c + 1) * 28] = im
Image.fromarray(sheet, "L").save(os.path.join(OUT, "digits.png"), optimize=True)
json.dump({"about": "6,000 MNIST digits (LeCun, Cortes, Burges; CC BY-SA 3.0): the first 5,000 from the training set, the last 1,000 from the test set. 100 per row in digits.png.",
           "cols": cols, "train": 5000, "test": 1000, "labels": "".join(map(str, labs))}, open(os.path.join(OUT, "digits.json"), "w"))
print("digits.png", os.path.getsize(os.path.join(OUT, "digits.png")), "bytes; model.json", os.path.getsize(os.path.join(OUT, "model.json")), "bytes")
