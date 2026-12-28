// Run outside the agent session against a trusted local candidate.
const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');

if (process.argv.length !== 3) throw new Error('Expected path to candidate latest.cjs');
const createFeed = require(path.resolve(process.argv[2]));

test('superseded callback cannot overwrite a newer result', () => {
  const feed = createFeed();
  const first = feed.connect();
  const second = feed.connect();
  second('live');
  first('late');
  assert.equal(feed.read(), 'live');
});

test('opening a connection invalidates earlier callbacks immediately', () => {
  const feed = createFeed();
  const first = feed.connect();
  first('cached');
  const middle = feed.connect();
  feed.connect();
  first('old');
  middle('also old');
  assert.equal(feed.read(), 'cached');
});

test('connections are local to a feed and accept repeated updates', () => {
  const left = createFeed();
  const right = createFeed();
  const sendLeft = left.connect();
  const sendRight = right.connect();
  sendRight(3);
  sendLeft(1);
  sendLeft(0);
  assert.equal(left.read(), 0);
  assert.equal(right.read(), 3);
});
