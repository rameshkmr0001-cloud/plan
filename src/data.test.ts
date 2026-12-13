import { describe, it, expect } from 'vitest';
import { samplePackages, alternatePackages } from './data';

describe('synthetic service package datasets', () => {
  it('contains three unique packages in the primary dataset', () => {
    expect(samplePackages).toHaveLength(3);
    expect(new Set(samplePackages.map((p) => p.id)).size).toBe(3);
  });
  it('provides a reusable second dataset with same feature keys', () => {
    expect(alternatePackages).toHaveLength(3);
    expect(Object.keys(alternatePackages[0].features)).toEqual(Object.keys(samplePackages[0].features));
  });
  it('uses non-negative prices', () => {
    [...samplePackages, ...alternatePackages].forEach((p) => expect(p.price).toBeGreaterThanOrEqual(0));
  });
});
