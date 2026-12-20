/**
 * Only the marker styles that are actually drawn are shipped: 7 and 6 by the
 * maps, 8 by the lists and panels that reuse the plugin's copy of these images.
 */

import {describe, expect, test} from "@jest/globals";
import fs from "fs";
import path from "path";

const images = path.join(__dirname, '../../web/images');

const categories = ['civil', 'militar', 'religios', 'altres'].flatMap((type) =>
    fs.readdirSync(path.join(images, type), { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => [type, entry.name]));

describe('marker images', () => {
    test.each(categories)('%s/%s ships styles 6, 7 and 8 only', (type, category) => {
        const files = fs.readdirSync(path.join(images, type, category)).filter((file) => file.endsWith('.png'));
        expect(files.sort()).toEqual([6, 7, 8].map((style) => `${category}${style}.png`));
    });

    test('controls ships only the button icons', () => {
        const files = fs.readdirSync(path.join(images, 'controls')).filter((file) => file.endsWith('.png'));
        expect(files.sort()).toEqual(['03.png', '04.png', '05.png', '06.png']);
    });
});
