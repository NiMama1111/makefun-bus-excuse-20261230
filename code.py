import os

line = "The driver saw my raised hand, gave a sympathetic nod, and kept the bus rolling because apparently my stop was only a suggestion."
print(line)
out = os.environ.get("MAKEFUN_OUTPUT_DIR")
if out:
    with open(os.path.join(out, "entry.txt"), "w") as f:
        f.write(f"{line}\n")
