"""CPU inference benchmark for the open models in the decision matrix.

Weights are randomly initialized because model downloads are not available
in this environment. Latency depends on architecture, not on the weight
values, so timings match the pretrained versions. Accuracy figures come from
the published papers and model documentation, not from this script.
"""
import json, time, statistics, os
import numpy as np
import torch, torchvision
from transformers import BertConfig, BertModel, DistilBertConfig, DistilBertModel
import xgboost as xgb
import lightgbm as lgb

torch.set_num_threads(os.cpu_count())
torch.manual_seed(0)
np.random.seed(0)
RUNS, WARM = 50, 10
out = {"cpu_threads": os.cpu_count(), "torch": torch.__version__}


def time_it(fn, runs=RUNS, warm=WARM):
    for _ in range(warm):
        fn()
    ts = []
    for _ in range(runs):
        t = time.perf_counter(); fn(); ts.append((time.perf_counter() - t) * 1000)
    return round(statistics.median(ts), 2)


def params(m):
    return sum(p.numel() for p in m.parameters())


def fp32_mb(m):
    return round(params(m) * 4 / 1e6, 1)


# Vision: one 224x224 RGB image
img = torch.randn(1, 3, 224, 224)
for name, ctor in [("MobileNetV3-Large", torchvision.models.mobilenet_v3_large),
                   ("EfficientNet-B0", torchvision.models.efficientnet_b0)]:
    m = ctor(weights=None).eval()
    with torch.inference_mode():
        ms = time_it(lambda: m(img))
    out[name] = {"params": params(m), "size_mb": fp32_mb(m), "latency_ms": ms}

# NLP encoders: one sequence of 128 tokens
ids = torch.randint(1000, 20000, (1, 128))
mask = torch.ones_like(ids)
for name, model in [("BERT-base", BertModel(BertConfig())),
                    ("DistilBERT", DistilBertModel(DistilBertConfig()))]:
    model.eval()
    with torch.inference_mode():
        ms = time_it(lambda: model(input_ids=ids, attention_mask=mask))
    out[name] = {"params": params(model), "size_mb": fp32_mb(model), "latency_ms": ms}

# Tabular: Higgs-like shape, 28 numeric features, binary target
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score
X, y = make_classification(n_samples=200_000, n_features=28, n_informative=18,
                           n_redundant=4, flip_y=0.05, class_sep=0.8, random_state=42)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
common = dict(n_estimators=500, learning_rate=0.1)
models = {
    "XGBoost": xgb.XGBClassifier(max_depth=8, tree_method="hist", n_jobs=-1, **common),
    "LightGBM": lgb.LGBMClassifier(num_leaves=255, n_jobs=-1, verbose=-1, **common),
}
for name, m in models.items():
    t = time.perf_counter(); m.fit(Xtr, ytr); train_s = time.perf_counter() - t
    auc = roc_auc_score(yte, m.predict_proba(Xte)[:, 1])
    row = Xte[:1]
    ms = time_it(lambda: m.predict_proba(row))
    t = time.perf_counter(); m.predict_proba(Xte); batch_s = time.perf_counter() - t
    path = f"/tmp/{name}.model"
    if name == "XGBoost":
        m.get_booster().save_model(path + ".json"); size = os.path.getsize(path + ".json")
    else:
        m.booster_.save_model(path + ".txt"); size = os.path.getsize(path + ".txt")
    out[name] = {"train_s": round(train_s, 1), "auc": round(auc, 4), "latency_ms": ms,
                 "rows_per_s": int(len(Xte) / batch_s), "size_mb": round(size / 1e6, 1)}

print(json.dumps(out, indent=2))
json.dump(out, open(os.path.join(os.path.dirname(__file__), "results.json"), "w"), indent=2)
