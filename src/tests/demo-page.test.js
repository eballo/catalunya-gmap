/**
 * @jest-environment node
 */
const fs = require('fs');
const path = require('path');

const web = path.join(__dirname, '../../web');

describe('demo page', () => {
    test('loads no jQuery or Bootstrap', () => {
        const html = fs.readFileSync(path.join(web, 'index.html'), 'utf8');
        expect(html).not.toMatch(/jquery|bootstrap/i);
    });
});
