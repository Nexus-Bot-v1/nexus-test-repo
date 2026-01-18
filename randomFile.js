// This is a random file generated for testing purposes.
// It contains a simple function that returns a random greeting.

function getRandomGreeting() {
  const greetings = [
    'Hello, world!',
    'Hi there!',
    'Greetings!',
    'Welcome!',
    'Good day!',
    'Howdy!',
    'Hey!'
  ];
  const idx = Math.floor(Math.random() * greetings.length);
  return greetings[idx];
}

console.log(getRandomGreeting());
