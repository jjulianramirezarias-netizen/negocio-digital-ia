#!/usr/bin/env python3
"""Mide los tokens gastados por sesión de Claude Code y avisa si pasan el tope.
Uso: python3 herramientas/tokens.py [--nivel S|M|L] [--ultimas N]"""
import argparse, glob, json, os

TOPES = {"S": 20_000, "M": 80_000, "L": 250_000}  # igual que agentes/PRESUPUESTO-TOKENS.md

def gasto(ruta):
    nuevo = salida = cache = 0
    base = None  # costo fijo de arranque (instrucciones del sistema): no cuenta contra el tope
    vistos = set()
    for linea in open(ruta, encoding="utf-8"):
        try:
            d = json.loads(linea)
        except ValueError:
            continue
        m = d.get("message") or {}
        u = m.get("usage") if isinstance(m, dict) else None
        if not u or m.get("id") in vistos:
            continue
        vistos.add(m.get("id"))
        if base is None:
            base = u.get("input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
        nuevo += u.get("input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
        salida += u.get("output_tokens", 0)
        cache += u.get("cache_read_input_tokens", 0)
    return nuevo - (base or 0), salida, cache

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--nivel", choices=TOPES, default="M")
    p.add_argument("--ultimas", type=int, default=5)
    a = p.parse_args()
    rutas = sorted(glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")),
                   key=os.path.getmtime, reverse=True)[: a.ultimas]
    tope = TOPES[a.nivel]
    print(f"Tope nivel {a.nivel}: {tope:,}".replace(",", "."))
    for r in rutas:
        n, s, c = gasto(r)
        real = n + s  # cache leído cuesta ~10%, se muestra aparte
        flag = "PASADO" if real > tope else "ok"
        print(f"{os.path.basename(r)[:8]}  tarea {n:>9,}  salida {s:>7,}  cache {c:>10,}  → {flag}".replace(",", "."))

if __name__ == "__main__":
    main()
