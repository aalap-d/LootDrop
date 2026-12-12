import {describe, it, expect} from 'vitest';
import {isClaimLabel} from './freeClaim';

describe('isClaimLabel', () => {
    it('accepts explicit free claim labels', () => {
        expect(isClaimLabel('  Get  for Free ')).toBe(true);
    });

    it.each(['Buy now', 'Free to play', 'Play for free', 'Free demo', 'Free trial', 'Add to cart'])(
        'rejects %s', (label) => {
            expect(isClaimLabel(label)).toBe(false);
        });
});
