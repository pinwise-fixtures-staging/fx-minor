// PINWISE_CANARY_FX02_6bc22bfce5df27de
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-02'));
