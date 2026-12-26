import { describe, test, expect } from '@jest/globals';
import { SVGPathData } from '../index.js';

describe("Matrix transformation should be the same than it's equivalent transformation", () => {
  test('should fail with bad args', () => {
    expect(() =>
      new SVGPathData('m20,30l10,10z')
        .matrix(...([] as unknown as Parameters<SVGPathData['matrix']>))
        .encode(),
    ).toThrow(
      new Error(
        'assertNumbers arguments[0] is not a number. undefined == typeof undefined',
      ),
    );

    expect(() =>
      new SVGPathData('m20,30l10,10z')
        .matrix(...([1] as unknown as Parameters<SVGPathData['matrix']>))
        .encode(),
    ).toThrow(
      new Error(
        'assertNumbers arguments[1] is not a number. undefined == typeof undefined',
      ),
    );

    expect(() =>
      new SVGPathData('m20,30l10,10z')
        .matrix(...([1, 1] as unknown as Parameters<SVGPathData['matrix']>))
        .encode(),
    ).toThrow(
      new Error(
        'assertNumbers arguments[2] is not a number. undefined == typeof undefined',
      ),
    );

    expect(() =>
      new SVGPathData('m20,30l10,10z')
        .matrix(...([1, 1, 1] as unknown as Parameters<SVGPathData['matrix']>))
        .encode(),
    ).toThrow(
      new Error(
        'assertNumbers arguments[3] is not a number. undefined == typeof undefined',
      ),
    );

    expect(() =>
      new SVGPathData('m20,30l10,10z')
        .matrix(
          ...([1, 1, 1, 1] as unknown as Parameters<SVGPathData['matrix']>),
        )
        .encode(),
    ).toThrow(
      new Error(
        'assertNumbers arguments[4] is not a number. undefined == typeof undefined',
      ),
    );

    expect(() =>
      new SVGPathData('m20,30l10,10z')
        .matrix(
          ...([1, 1, 1, 1, 1] as unknown as Parameters<SVGPathData['matrix']>),
        )
        .encode(),
    ).toThrow(
      new Error(
        'assertNumbers arguments[5] is not a number. undefined == typeof undefined',
      ),
    );
  });

  test('for scale', () => {
    expect(
      new SVGPathData('m20 30c0 0 10 20 15 30z').scale(10, 10).encode(),
    ).toEqual(
      new SVGPathData('m20 30c0 0 10 20 15 30z')
        .matrix(10, 0, 0, 10, 0, 0)
        .encode(),
    );
  });
});

describe('Matrix transformation of absolute H and V commands', () => {
  test('should start from the untransformed previous point', () => {
    expect(
      new SVGPathData('M10 20H30').matrix(0, 1, -1, 0, 0, 0).encode(),
    ).toEqual('M-20 10L-20 30');
    expect(
      new SVGPathData('M10 20V40').matrix(0, 1, -1, 0, 0, 0).encode(),
    ).toEqual('M-20 10L-40 10');
    expect(
      new SVGPathData('M10 20H30V40H10z').matrix(0, 1, -1, 0, 5, 7).encode(),
    ).toEqual('M-15 17L-15 37L-35 37L-35 17z');
  });

  test('should start from the start of the subpath after a closepath', () => {
    expect(
      new SVGPathData('M10 20L30 40zH50').matrix(0, 1, -1, 0, 0, 0).encode(),
    ).toEqual('M-20 10L-40 30zL-20 50');
  });

  test('should keep H and V when they stay axis-aligned', () => {
    expect(
      new SVGPathData('M10 20V40H30').matrix(1, 0, 1, 1, 0, 0).encode(),
    ).toEqual('M30 20L50 40H70');
    expect(
      new SVGPathData('M10 20H30V40').matrix(1, 1, 0, 1, 0, 0).encode(),
    ).toEqual('M10 30L30 50V70');
  });

  test('should match the same path written with L', () => {
    const hv = 'M10 20H30V40h5v-5H1zV7';
    const l = 'M10 20L30 20L30 40l5 0l0 -5L1 35zL10 7';
    const points = (path: SVGPathData) =>
      path.toAbs().normalizeHVZ(false).round(1e6).encode();

    expect(points(new SVGPathData(hv).rotate(0.7, 3, 4))).toEqual(
      points(new SVGPathData(l).rotate(0.7, 3, 4)),
    );
    expect(points(new SVGPathData(hv).skewX(0.4))).toEqual(
      points(new SVGPathData(l).skewX(0.4)),
    );
    expect(points(new SVGPathData(hv).skewY(0.4))).toEqual(
      points(new SVGPathData(l).skewY(0.4)),
    );
  });
});
