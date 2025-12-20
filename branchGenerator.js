const adjectives = [
  'quick', 'lazy', 'sleepy', 'noisy', 'hungry', 'brave', 'calm', 'eager',
  'gentle', 'happy', 'jolly', 'kind', 'lively', 'nice', 'proud', 'witty',
  'zealous', 'bright', 'clever', 'fancy', 'shiny', 'swift', 'cool', 'epic',
  'smart', 'awesome', 'super', 'mega', 'ultra', 'hyper'
];

const nouns = [
  'panda', 'tiger', 'eagle', 'shark', 'dolphin', 'falcon', 'phoenix', 'dragon',
  'wolf', 'bear', 'hawk', 'lion', 'cheetah', 'leopard', 'jaguar', 'cobra',
  'python', 'viper', 'raven', 'owl', 'fox', 'lynx', 'panther', 'otter',
  'badger', 'raccoon', 'squirrel', 'rabbit', 'deer', 'moose'
];

const prefixes = [
  'feature', 'fix', 'hotfix', 'bugfix', 'enhancement', 'refactor',
  'update', 'improve', 'add', 'remove', 'optimize', 'cleanup'
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateRandomNumber() {
  return Math.floor(Math.random() * 1000);
}

export function generateBranchName(options = {}) {
  const {
    includePrefix = true,
    includeNumber = true,
    separator = '-'
  } = options;

  const parts = [];

  if (includePrefix) {
    parts.push(getRandomElement(prefixes));
  }

  parts.push(getRandomElement(adjectives));
  parts.push(getRandomElement(nouns));

  if (includeNumber) {
    parts.push(generateRandomNumber());
  }

  return parts.join(separator);
}

export function generateMultipleBranchNames(count = 5, options = {}) {
  const branches = [];
  for (let i = 0; i < count; i++) {
    branches.push(generateBranchName(options));
  }
  return branches;
}
