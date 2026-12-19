from pathlib import Path
import subprocess, sys, shutil
root = Path(__file__).resolve().parent
src = root / "卷一制作资料"
subprocess.run([sys.executable, "-X", "utf8", "make.py"], cwd=src, check=True)
dest = root / "docs"
dest.mkdir(exist_ok=True)
shutil.copyfile(root / "信竞历史图册·卷一.html", dest / "index.html")
(dest / ".nojekyll").touch()
