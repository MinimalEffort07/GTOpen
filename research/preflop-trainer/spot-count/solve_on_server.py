#!/usr/bin/env python3
"""Ask a GTOpen server to build, solve and save one Preflop Lab game, as the page does.

    python3 research/preflop-trainer/spot-count/solve_on_server.py \
        --server http://127.0.0.1:3747 \
        --config research/preflop-trainer/spot-count/coinpoker-nl50-6max-100bb.json \
        --name spot-count-coinpoker-nl50 --log out/solve.json

Throwaway (map: the preflop trainer, ticket "Count the spots of a real solved
game"). The server solves the way it picks itself, on the graphics card when
the game fits; the requests are the Preflop Lab's own (BUILD GAME, then SOLVE
with 3,000 rounds and a gap of 0.005 bb). The game is saved by the server as
saves/preflop/<name>.gtop in the folder the server runs from.

A server holds ONE preflop game: building replaces the game that is open.
This script therefore refuses a server that has a game open, unless told
--replace. Point it at a server started for this purpose, never at the app
somebody is using.
"""
import argparse
import json
import sys
import time
import urllib.error
import urllib.request


def call(server, path, body=None, timeout=3600):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(server + path, data=data, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode() or "null")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--server", required=True)
    ap.add_argument("--config", required=True)
    ap.add_argument("--name", required=True)
    ap.add_argument("--iterations", type=int, default=3000)
    ap.add_argument("--target-gap", type=float, default=0.005)
    ap.add_argument("--log")
    ap.add_argument("--replace", action="store_true")
    a = ap.parse_args()

    cfg = json.load(open(a.config))
    cfg = cfg.get("config", cfg)
    log = {"config": cfg, "request": {"iterations": a.iterations, "target_gap": a.target_gap}, "status": []}

    code, version = call(a.server, "/api/version")
    if code != 200:
        sys.exit(f"no GTOpen server at {a.server}: {code} {version}")
    # keep what identifies the program; its change log link is the owner's page
    version = {k: version.get(k) for k in ("version", "commit", "date", "server_level")}
    print("server", version)
    log["server"] = version

    code, session = call(a.server, "/api/preflop/session")
    if code == 200 and not a.replace:
        sys.exit("this server has a game open; building would replace it. Use a server of your own (or --replace).")

    code, est = call(a.server, "/api/preflop/estimate", cfg)
    if code != 200:
        sys.exit(f"estimate refused: {code} {est}")
    print("estimate", json.dumps(est))
    log["estimate"] = est

    t0 = time.time()
    code, built = call(a.server, "/api/preflop/spot", cfg)
    if code != 200:
        sys.exit(f"build refused: {code} {built}")
    print(f"built in {time.time() - t0:.1f} s", json.dumps(built))
    log["built"] = built
    log["build_seconds"] = time.time() - t0

    t0 = time.time()
    code, started = call(a.server, "/api/preflop/solve", {"iterations": a.iterations, "target_gap": a.target_gap})
    if code != 200:
        sys.exit(f"solve refused: {code} {started}")
    last = None
    while True:
        time.sleep(2)
        code, st = call(a.server, "/api/preflop/status")
        if code != 200:
            sys.exit(f"status failed: {code} {st}")
        # one line per accuracy check, and one when the solve ends
        seen = (st.get("accuracy_iteration"), st.get("state"))
        if seen != last:
            last = seen
            row = {
                "seconds": round(time.time() - t0, 1), "state": st.get("state"),
                "iteration": st.get("iteration"), "accuracy_iteration": st.get("accuracy_iteration"),
                "gap_total": st.get("gap_total"), "gpu": st.get("gpu"), "gpu_note": st.get("gpu_note"),
            }
            log["status"].append(row)
            print(json.dumps(row))
            sys.stdout.flush()
        if st.get("state") != "running":
            break
    log["solve_seconds"] = time.time() - t0
    log["final"] = st
    print(f"solve ended after {log['solve_seconds']:.0f} s: {st.get('state')}, {st.get('stop_reason')}")
    if st.get("error"):
        sys.exit(f"the solve failed: {st['error']}")

    code, saved = call(a.server, "/api/preflop/save", {"name": a.name})
    if code != 200:
        sys.exit(f"save refused: {code} {saved}")
    print("saved", json.dumps(saved), f"as saves/preflop/{a.name}.gtop in the server's folder")
    log["saved"] = saved
    if a.log:
        with open(a.log, "w") as f:
            json.dump(log, f, indent=1)
        print("log", a.log)


if __name__ == "__main__":
    main()
