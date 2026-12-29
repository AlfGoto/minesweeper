import type { CSSProperties } from "react";
import type { CellSkinDefinition, CellSkinPatternContext } from "./types";

// Unlike the other skins, Sumi is one brush painting of the whole 20x20 board.
// Each cell shows its own slice of it, so strokes run from cell to cell.
const BOARD_SIZE = 20;
const HIDDEN_BOARD = 'url("/skin-assets/sumi/hidden-v1.webp")';
const REVEALED_BOARD = 'url("/skin-assets/sumi/revealed-v1.webp")';
// 4x3 sprite: numbers 1-8, then flag and bomb.
const GLYPHS = 'url("/skin-assets/sumi/glyphs-v1.webp")';
const FLAG_GLYPH = 8;
const BOMB_GLYPH = 9;

type Layer = { image: string; size?: string; position?: string };

const toStyle = (layers: Layer[]): CSSProperties => ({
  backgroundImage: layers.map((layer) => layer.image).join(","),
  backgroundSize: layers.map((layer) => layer.size ?? "100% 100%").join(","),
  backgroundPosition: layers.map((layer) => layer.position ?? "0 0").join(","),
  backgroundRepeat: "no-repeat",
  // The number, flag and bomb are painted: hide the text version, keep it for
  // copy, screen readers and the Open Graph image.
  color: "transparent",
  // The ink blot (see getOverlayClass) replaces the default reveal and win animations.
  animation: "none",
});

const boardSlice = (image: string, row: number, col: number): Layer => ({
  image,
  size: `${BOARD_SIZE * 100}% ${BOARD_SIZE * 100}%`,
  position: `${(col / (BOARD_SIZE - 1)) * 100}% ${(row / (BOARD_SIZE - 1)) * 100}%`,
});

const glyph = (index: number): Layer => ({
  image: GLYPHS,
  size: "400% 300%",
  position: `${((index % 4) / 3) * 100}% ${(Math.floor(index / 4) / 2) * 100}%`,
});

/** Ink bleeding from a hidden neighbor onto the paper. */
const inkBleed = (angle: number): Layer => ({
  image: `linear-gradient(${angle}deg, rgba(30,30,30,0.26), rgba(30,30,30,0.07) 16%, transparent 32%)`,
});

// Zero-size layers: loaded with the first cell, never painted. Without them the
// first numbers and flags of a game would appear late.
const PRELOAD: Layer[] = [REVEALED_BOARD, GLYPHS].map((image) => ({
  image,
  size: "0 0",
}));

export const sumiSkin: CellSkinDefinition = {
  // Greys shown while the painting loads.
  green: "bg-[#9a9a9a]",
  lightGreen: "bg-[#9a9a9a]",
  gray: "bg-[#f1f1ef] transition-none",
  silver: "bg-[#f1f1ef] transition-none",
  ogColors: {
    hidden: "#8f8f8f",
    hiddenAlt: "#a3a3a3",
    revealed: "#ececea",
    revealedAlt: "#f4f4f3",
  },
  flagEmoji: "🏳️",
  bombEmoji: "💣",
  number: {
    0: "",
    1: "text-neutral-600",
    2: "text-neutral-700",
    3: "text-neutral-700",
    4: "text-neutral-800",
    5: "text-neutral-900",
    6: "text-neutral-950",
    7: "text-neutral-950",
    8: "text-black",
  },
  // In a game, an ink blot shrinks away when a cell is revealed.
  getOverlayClass: ({ cellStatus, cellValue, previewColumns }) =>
    cellStatus === "revealed" && cellValue !== "bomb" && !previewColumns
      ? "before:pointer-events-none before:absolute before:inset-0 before:rounded-[46%_54%_50%_50%] before:bg-[#111111] before:opacity-0 before:content-[''] before:animate-[inkBlot_0.32s_ease-out] motion-reduce:before:animate-none"
      : "",
  getOverlayStyle: ({
    row,
    col,
    previewColumns,
    cellValue,
    cellStatus,
    isHiddenOrFlagged,
    topIsUnrevealed,
    rightIsUnrevealed,
    bottomIsUnrevealed,
    leftIsUnrevealed,
  }: CellSkinPatternContext): CSSProperties => {
    const boardRow = row % BOARD_SIZE;
    // Small previews pick columns across the whole board, to keep the gradient.
    const boardCol = previewColumns
      ? Math.floor(((col + 0.5) * BOARD_SIZE) / previewColumns)
      : col;
    const hidden = boardSlice(HIDDEN_BOARD, boardRow, boardCol);
    const revealed = boardSlice(REVEALED_BOARD, boardRow, boardCol);
    const preload = row === 0 && col === 0 ? PRELOAD : [];

    // A won game shows the whole painting.
    if (cellStatus === "winning") return toStyle([...preload, hidden]);

    if (cellStatus === "revealed" && cellValue === "bomb") {
      return toStyle([...preload, glyph(BOMB_GLYPH), revealed]);
    }

    if (isHiddenOrFlagged) {
      return toStyle([
        ...preload,
        ...(cellStatus === "flagged" ? [glyph(FLAG_GLYPH)] : []),
        hidden,
      ]);
    }

    return toStyle([
      ...preload,
      ...(typeof cellValue === "number" && cellValue > 0
        ? [glyph(cellValue - 1)]
        : []),
      ...(topIsUnrevealed ? [inkBleed(180)] : []),
      ...(rightIsUnrevealed ? [inkBleed(270)] : []),
      ...(bottomIsUnrevealed ? [inkBleed(0)] : []),
      ...(leftIsUnrevealed ? [inkBleed(90)] : []),
      revealed,
    ]);
  },
  name: "Sumi",
  slug: "sumi",
  description:
    "A black and white Minesweeper board painted with a calligraphy brush: wavering ink lines, grey wash cells, and hand-brushed numbers, flags, and bombs.",
  longDescription:
    "Sumi is the black ink of East Asian calligraphy, and this skin paints the whole board with it. The grid lines are long brush strokes that never run perfectly straight, and the unrevealed cells are filled with a soft grey wash that fades from left to right across the board. Revealing a cell wipes the ink away and leaves bare paper, with a number painted in one to three strokes: the higher the number, the darker the ink. Flags are white brush strokes, bombs are ink splashes, and there is no color anywhere, so your eyes go straight to the numbers.",
  keywords: [
    "sumi minesweeper skin",
    "black and white minesweeper",
    "ink minesweeper theme",
    "calligraphy minesweeper skin",
    "brush minesweeper design",
    "grayscale minesweeper theme",
  ],
  faq: [
    {
      question: "What is the Sumi skin in Minesweeper?",
      answer:
        "Sumi is a black and white Minesweeper skin where the grid, the cells, the numbers, the flags, and the bombs all look painted with a calligraphy brush.",
    },
    {
      question: "How do you tell the numbers apart without colors?",
      answer:
        "By their shape and by their ink. The 1 is a medium grey, and the ink gets darker and thicker with each number up to a black 8.",
    },
    {
      question: "Why does each part of the board look different?",
      answer:
        "The skin is a single painting of the full 20×20 board, not one repeated tile. Lines run from one cell to the next, and the grey wash gets lighter from left to right.",
    },
  ],
  translations: {
    fr: {
      name: "Sumi",
      description:
        "Un plateau de Démineur en noir et blanc peint au pinceau de calligraphie : lignes d'encre tremblées, cases au lavis gris, chiffres, drapeaux et bombes tracés à la main.",
      longDescription:
        "Le sumi est l'encre noire de la calligraphie d'Asie de l'Est, et ce skin peint tout le plateau avec. Les lignes de la grille sont de longs coups de pinceau jamais tout à fait droits, et les cases non révélées sont remplies d'un lavis gris qui s'éclaircit de gauche à droite. Révéler une case efface l'encre et laisse le papier nu, avec un chiffre peint en un à trois traits : plus le chiffre est grand, plus l'encre est noire. Les drapeaux sont des coups de pinceau blancs, les bombes des éclaboussures d'encre, et il n'y a aucune couleur : le regard va droit aux chiffres.",
      keywords: [
        "skin démineur sumi",
        "démineur noir et blanc",
        "thème démineur encre",
        "skin démineur calligraphie",
        "design démineur pinceau",
        "thème démineur niveaux de gris",
      ],
      faq: [
        {
          question: "Qu'est-ce que le skin Sumi dans le Démineur ?",
          answer:
            "Sumi est un skin de Démineur en noir et blanc où la grille, les cases, les chiffres, les drapeaux et les bombes semblent tous peints au pinceau de calligraphie.",
        },
        {
          question: "Comment distinguer les chiffres sans couleurs ?",
          answer:
            "Par leur forme et par leur encre. Le 1 est gris moyen, puis l'encre devient plus foncée et plus épaisse à chaque chiffre, jusqu'au 8 tout noir.",
        },
        {
          question: "Pourquoi chaque partie du plateau est-elle différente ?",
          answer:
            "Le skin est une seule peinture du plateau 20×20 entier, pas une case répétée. Les lignes passent d'une case à l'autre, et le lavis gris s'éclaircit de gauche à droite.",
        },
      ],
    },
    es: {
      name: "Sumi",
      description:
        "Un tablero de Buscaminas en blanco y negro pintado con pincel de caligrafía: líneas de tinta temblorosas, casillas en aguada gris y números, banderas y bombas trazados a mano.",
      longDescription:
        "El sumi es la tinta negra de la caligrafía de Asia Oriental, y este skin pinta con ella todo el tablero. Las líneas de la cuadrícula son largas pinceladas que nunca son del todo rectas, y las casillas sin revelar están cubiertas por una aguada gris que se aclara de izquierda a derecha. Al revelar una casilla, la tinta desaparece y queda el papel desnudo, con un número pintado en uno a tres trazos: cuanto mayor es el número, más oscura es la tinta. Las banderas son pinceladas blancas, las bombas son salpicaduras de tinta y no hay ningún color: la mirada va directa a los números.",
      keywords: [
        "skin buscaminas sumi",
        "buscaminas blanco y negro",
        "tema buscaminas tinta",
        "skin buscaminas caligrafía",
        "diseño buscaminas pincel",
        "tema buscaminas escala de grises",
      ],
      faq: [
        {
          question: "¿Qué es el skin Sumi en el Buscaminas?",
          answer:
            "Sumi es un skin de Buscaminas en blanco y negro donde la cuadrícula, las casillas, los números, las banderas y las bombas parecen pintados con un pincel de caligrafía.",
        },
        {
          question: "¿Cómo se distinguen los números sin colores?",
          answer:
            "Por su forma y por su tinta. El 1 es gris medio, y la tinta se vuelve más oscura y gruesa con cada número, hasta llegar al 8 negro.",
        },
        {
          question: "¿Por qué cada parte del tablero es diferente?",
          answer:
            "El skin es una sola pintura del tablero completo de 20×20, no una casilla repetida. Las líneas pasan de una casilla a otra y la aguada gris se aclara de izquierda a derecha.",
        },
      ],
    },
  },
};
