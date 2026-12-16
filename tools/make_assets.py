#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (960x540) com PIL.

Cena: funil escuro roxo com neon rosa — degraus de alcance, cliques e
conversões acendendo, canais à direita com barras.
"""
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
L, A = 960, 540
FUNDO = (20, 9, 31)
VIDRO = (42, 26, 64)
BORDA = (96, 64, 140)
TEXTO = (250, 245, 255)
SUAVE = (196, 181, 253)
ROXO = (168, 85, 247)
ROSA = (236, 72, 153)
MAGENTA = (217, 70, 239)


def fonte(tamanho, negrito=False):
    nome = "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"
    caminho = "/usr/share/fonts/truetype/dejavu/" + nome
    if os.path.exists(caminho):
        return ImageFont.truetype(caminho, tamanho)
    return ImageFont.load_default()


def cena(t):
    """t em 0..1: o funil enche de cima para baixo."""
    img = Image.new("RGB", (L, A), FUNDO)
    dr = ImageDraw.Draw(img)
    dr.ellipse([-220, -240, 380, 220], fill=(52, 22, 92))
    dr.ellipse([700, 340, 1180, 720], fill=(74, 18, 58))
    dr.ellipse([30, 24, 82, 76], fill=ROXO, outline=ROSA, width=3)
    dr.text((56, 38), "175", font=fonte(18, True), fill=TEXTO, anchor="ma")
    dr.text((98, 26), "Marketing Essencial", font=fonte(26, True), fill=TEXTO)
    dr.text((98, 58), "público, mensagem e canais para iniciantes", font=fonte(14), fill=SUAVE)
    for i, rotulo in enumerate(["Funil", "Persona", "Canais"]):
        x = 640 + i * 102
        cor = ROSA if i == 0 else VIDRO
        dr.rounded_rectangle([x, 30, x + 92, 66], 18, fill=cor, outline=BORDA, width=2)
        dr.text((x + 46, 40), rotulo, font=fonte(13, i == 0), fill=TEXTO, anchor="ma")

    # funil à esquerda
    degraus = [("11.000", "ALCANCE", 430, (124, 58, 237)),
               ("471", "CLIQUES", 330, ROXO),
               ("37,14", "CONVERSÕES", 230, ROSA)]
    y = 116
    for i, (numero, rotulo, largura, cor) in enumerate(degraus):
        x = 40 + (430 - largura) // 2
        cheio = t * 3 > i
        dr.rounded_rectangle([x, y, x + largura, y + 104], 20,
                             fill=cor if cheio else VIDRO, outline=BORDA, width=2)
        dr.text((x + largura // 2, y + 14), numero, font=fonte(42, True),
                fill=TEXTO, anchor="ma")
        dr.text((x + largura // 2, y + 70), rotulo, font=fonte(13, True),
                fill=(233, 213, 255), anchor="ma")
        y += 122

    # canais à direita
    dr.rounded_rectangle([510, 116, 930, 482], 22, fill=VIDRO, outline=BORDA, width=2)
    dr.text((534, 134), "CANAIS · CONVERSÕES", font=fonte(14, True), fill=(240, 171, 252))
    canais = [("Instagram", 11.52, ROXO), ("WhatsApp (lista)", 14.58, ROSA),
              ("Google (busca)", 6.0, MAGENTA), ("Parceria com salões ★", 5.04, (232, 121, 249))]
    y = 176
    for nome, valor, cor in canais:
        dr.text((534, y), nome, font=fonte(15), fill=TEXTO)
        dr.text((906, y), f"{valor:.2f}".replace(".", ","), font=fonte(15, True),
                fill=TEXTO, anchor="ra")
        dr.rounded_rectangle([534, y + 26, 906, y + 40], 7, fill=(52, 32, 84))
        dr.rounded_rectangle([534, y + 26, 534 + int(372 * valor / 14.58 * t), y + 40], 7, fill=cor)
        y += 64
    dr.text((534, y + 2), "score da mensagem 100/100", font=fonte(15, True), fill=(240, 171, 252))
    return img


def main():
    os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
    cena(1.0).save(os.path.join(RAIZ, "assets", "print.png"))
    quadros = [cena(i / 19) for i in range(20)] + [cena(1.0)] * 6
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=110, loop=0)
    print("assets gerados: print.png, demo.gif")


if __name__ == "__main__":
    main()
