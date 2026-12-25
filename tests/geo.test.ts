import { describe, expect, it } from 'vitest';
import {
  angleDiff,
  bearingBetween,
  cardinal16,
  distanceBetween,
  elevationAngleDeg,
  formatDistance,
  fovPosition,
  isInFieldOfView,
  normalizeDeg,
  skyPositionPercent,
} from '../src/geo';
import { chunk } from '../src/terrain';

describe('normalizeDeg', () => {
  it('normalise les angles négatifs', () => {
    expect(normalizeDeg(-90)).toBe(270);
    expect(normalizeDeg(370)).toBe(10);
    expect(normalizeDeg(0)).toBe(0);
  });
});

describe('bearingBetween', () => {
  it('vise le nord quand la cible est au nord', () => {
    expect(bearingBetween(48.85, 2.35, 49.85, 2.35)).toBeCloseTo(0, 5);
  });

  it('vise l\'est approximativement à latitude constante', () => {
    expect(bearingBetween(48.85, 2.35, 48.85, 3.35)).toBeGreaterThan(85);
    expect(bearingBetween(48.85, 2.35, 48.85, 3.35)).toBeLessThan(95);
  });

  it('vise le sud quand la cible est au sud', () => {
    expect(bearingBetween(48.85, 2.35, 47.85, 2.35)).toBeCloseTo(180, 5);
  });
});

describe('distanceBetween', () => {
  it('est nulle pour un même point', () => {
    expect(distanceBetween(48.85, 2.35, 48.85, 2.35)).toBe(0);
  });

  it('est d\'environ 111 km pour un degré de latitude', () => {
    const d = distanceBetween(0, 0, 1, 0);
    expect(d).toBeGreaterThan(110000);
    expect(d).toBeLessThan(112500);
  });
});

describe('angleDiff', () => {
  it('est nulle pour des angles identiques', () => {
    expect(angleDiff(0, 0)).toBe(0);
    expect(angleDiff(123, 123)).toBe(0);
  });

  it('gère le passage par 0°', () => {
    expect(angleDiff(350, 10)).toBe(-20);
    expect(angleDiff(10, 350)).toBe(20);
  });

  it('reste dans [-180, 180]', () => {
    expect(Math.abs(angleDiff(0, 180))).toBe(180);
    expect(Math.abs(angleDiff(90, 270))).toBe(180);
  });
});

describe('isInFieldOfView', () => {
  it('inclut les cibles dans le champ de vision', () => {
    expect(isInFieldOfView(350, 10, 60)).toBe(true);
    expect(isInFieldOfView(40, 10, 60)).toBe(true);
  });

  it('exclut les cibles hors champ', () => {
    expect(isInFieldOfView(120, 10, 60)).toBe(false);
    expect(isInFieldOfView(270, 10, 60)).toBe(false);
  });

  it('respecte la frontière exacte du champ', () => {
    expect(isInFieldOfView(40, 10, 60)).toBe(true);
    expect(isInFieldOfView(40.1, 10, 60)).toBe(false);
  });
});

describe('fovPosition', () => {
  it('centre la direction visée', () => {
    expect(fovPosition(10, 10, 60)).toBe(0);
  });

  it('positionne les cibles à gauche et à droite', () => {
    expect(fovPosition(350, 10, 60)).toBeCloseTo(-2 / 3, 5);
    expect(fovPosition(40, 10, 60)).toBe(1);
  });

  it('retourne null hors du champ de vision', () => {
    expect(fovPosition(120, 10, 60)).toBeNull();
  });
});

describe('elevationAngleDeg', () => {
  it('calcule l\'angle d\'un sommet au-dessus de l\'horizon', () => {
    expect(elevationAngleDeg(2000, 1000, 1000)).toBeCloseTo(45, 5);
  });

  it('est nulle pour un lieu à la même altitude', () => {
    expect(elevationAngleDeg(1000, 1000, 5000)).toBe(0);
  });

  it('est négative pour un lieu en contrebas', () => {
    expect(elevationAngleDeg(0, 1000, 1000)).toBeCloseTo(-45, 5);
    expect(elevationAngleDeg(500, 1000, 1000)).toBeCloseTo(-26.565, 3);
  });
});

describe('skyPositionPercent', () => {
  it('place l\'horizon à sa position de référence', () => {
    expect(skyPositionPercent(0, 55, 60)).toBe(55);
  });

  it('remonte les sommets hauts dans le ciel', () => {
    expect(skyPositionPercent(30, 55, 60)).toBe(5);
  });

  it('borne les positions extrêmes', () => {
    expect(skyPositionPercent(-30, 55, 60)).toBe(95);
    expect(skyPositionPercent(90, 55, 60)).toBe(2);
  });
});

describe('cardinal16', () => {
  it('convertit les cardinaux principaux', () => {
    expect(cardinal16(0)).toBe('N');
    expect(cardinal16(90)).toBe('E');
    expect(cardinal16(180)).toBe('S');
    expect(cardinal16(270)).toBe('O');
  });

  it('convertit les points intermediares', () => {
    expect(cardinal16(45)).toBe('NE');
    expect(cardinal16(163)).toBe('SSE');
    expect(cardinal16(360)).toBe('N');
  });
});

describe('chunk', () => {
  it('découpe en paquets de taille maximale', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([], 100)).toEqual([]);
  });
});

describe('formatDistance', () => {
  it('affiche les mètres sous 1 km', () => {
    expect(formatDistance(850)).toBe('850 m');
    expect(formatDistance(12)).toBe('12 m');
  });

  it('affiche les kilomètres au-dessus', () => {
    expect(formatDistance(12400)).toBe('12,4 km');
    expect(formatDistance(1000)).toBe('1,0 km');
  });
});
