/**
 * @jest-environment jsdom
 */

// What the bundle does when the page is ready: draw the map only where there is one.

import { beforeEach, describe, expect, jest, test } from "@jest/globals";

const mockMapManager = {
    getMarkers: jest.fn(() => [{}]),
    resize: jest.fn(),
};

jest.mock('../app/catalunya-gmap-monument', () => ({
    __esModule: true,
    default: jest.fn().mockImplementation(() => ({
        mapManager: mockMapManager,
        create: jest.fn(() => Promise.resolve(mockMapManager)),
    })),
}));

jest.mock('../app/catalunya-gmap-extra', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import '../app/catalunya-gmap-main';
import MonumentBuilder from '../app/catalunya-gmap-monument';

describe('the start when the page is ready', () => {
    const ready = async () => {
        document.dispatchEvent(new Event('DOMContentLoaded'));
        await Promise.resolve();
    };

    beforeEach(() => MonumentBuilder.mockClear());

    test('draws the map when the page has one', async () => {
        document.body.innerHTML = '<div id="gMap"></div>';
        await ready();
        expect(MonumentBuilder).toHaveBeenCalledWith('gMap');
    });

    test('does nothing on a page with no map', async () => {
        document.body.innerHTML = '<div id="passport-map"></div>';
        await ready();
        expect(MonumentBuilder).not.toHaveBeenCalled();
    });
});
