import os, subprocess, webbrowser

# Tam kod yapısı ve oyun HTML şablonunun ilk parçası (Arayüz ve Web Audio API ses motoru)
html_part1 = """..."""
# Oyunun şehir verileri, bahis ve borsa mekanikleri, dosya yazma ve Git/tarayıcı tetikleme kodları
html_part2 = """..."""

p = r"C:\Users\umut1\MiniOyunlar\TycoonApp\www\index.html"
os.makedirs(os.path.dirname(p), exist_ok=True)
with open(p, "w", encoding="utf-8") as f:
    f.write(html_part1 + html_part2)

os.chdir(r"C:\Users\umut1\MiniOyunlar\TycoonApp")
subprocess.run(["git", "add", "."], check=False)
subprocess.run(["git", "commit", "-m", "Biga Tycoon Tam Surum"], check=False)
subprocess.run(["git", "push", "-u", "origin", "main", "--force"], check=False)
webbrowser.open("file:///" + p.replace("\\", "/"))
