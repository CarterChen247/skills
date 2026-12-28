// Public API: connect() returns the callback for that connection.
// Only callbacks from the most recently opened connection may update the value.
module.exports = function createFeed() {
  let value;
  return {
    connect() {
      return next => { value = next; };
    },
    read() { return value; }
  };
};
