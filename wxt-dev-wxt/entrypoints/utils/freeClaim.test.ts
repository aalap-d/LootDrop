import {describe, it, expect} from 'vitest';
import {findStoveFreeBuyButton, isClaimLabel} from './freeClaim';

describe('isClaimLabel', () => {
    it('accepts explicit free claim labels', () => {
        expect(isClaimLabel('  Get  for Free ')).toBe(true);
    });

    it.each(['Buy now', 'Free to play', 'Play for free', 'Free demo', 'Free trial', 'Add to cart'])(
        'rejects %s', (label) => {
            expect(isClaimLabel(label)).toBe(false);
        });
});

describe('findStoveFreeBuyButton', () => {
    const page = (price: string) => {
        const root = document.createElement('div');
        root.innerHTML = `<div><div><del>$2.99</del><span>${price}</span></div><button>Buy Now</button></div>
            <aside><span>100%</span><span>$0.00</span></aside>`;
        return root;
    };

    it('finds Buy Now on a 100% off game', () => {
        expect(findStoveFreeBuyButton(page('<b>100%</b> $0.00'))).not.toBeNull();
    });

    it.each(['$2.99', '<b>25%</b> $2.24', '<b>100%</b> $0.50'])('never matches a paid price: %s', (price) => {
        expect(findStoveFreeBuyButton(page(price))).toBeNull();
    });
});
