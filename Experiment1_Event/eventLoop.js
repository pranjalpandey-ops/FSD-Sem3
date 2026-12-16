// Visualize event loop using setTimeout, setImmediate, and process.nextTick

console.log('Program Started');

setTimeout(() => {
  console.log('1. setTimeout executed');
}, 0);

setImmediate(() => {
  console.log('2. setImmediate executed');
});

process.nextTick(() => {
  console.log('3. process.nextTick executed');
});

console.log('Program Ended');
