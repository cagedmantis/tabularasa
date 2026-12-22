// Jest's jsdom environment, on the jsdom version this repository pins.
//
// jest-environment-jsdom bundles jsdom 26, whose parse5 7 dependency has
// advisories that only parse5 8 fixes (and so only jsdom 27+). Jest documents
// this way of choosing the jsdom version: hand it to the abstract environment.
const JSDOMEnvironment = require('@jest/environment-jsdom-abstract').default;
const jsdom = require('jsdom');

module.exports = class extends JSDOMEnvironment {
    constructor(config, context) {
        super(config, context, jsdom);
    }
};
