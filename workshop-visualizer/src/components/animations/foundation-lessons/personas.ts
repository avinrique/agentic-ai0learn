export const personalityNames = [
  { name: 'Physicist', color: '#a78bfa' },
  { name: 'Pirate', color: '#fbbf24' },
  { name: 'Poet', color: '#4ade80' },
];

// Same three system prompts, several questions to switch between.
export const personalityQuestions = [
  {
    question: 'Explain gravity',
    responses: [
      'Gravity is a fundamental force described by Einstein\'s general relativity as the curvature of spacetime caused by mass and energy...',
      'Arrr! Gravity be the force that keeps yer boots on the deck and yer grog in the barrel! Without it, we\'d all be floatin\' off to Davy Jones...',
      'Gravity, that gentle pull — the invisible thread that binds the apple to the earth, the moon to its orbit, and the heart to its longing...',
    ],
  },
  {
    question: 'Why is the sky blue?',
    responses: [
      'Sunlight scatters off air molecules. Shorter blue wavelengths scatter far more strongly than red ones (Rayleigh scattering), so blue light reaches us from every direction...',
      'Arrr! The sun\'s light be bouncin\' off the air, and the blue bits scatter the most. So the whole sky turns the colour o\' the sea, matey!',
      'The sun pours white light into the air, and the air, restless, flings the blue in every direction, so the sky wears the colour it scatters most...',
    ],
  },
  {
    question: 'What is rain?',
    responses: [
      'Water vapour rises and cools, then condenses on tiny particles into droplets. When droplets merge and grow heavy enough, gravity pulls them down as rain...',
      'Arrr, the sea sends her water up to the clouds, and when the clouds be too heavy to carry it, she dumps it right back on our heads!',
      'The sea rises as breath, gathers into grey, and returns as a thousand small falling songs upon the roofs...',
    ],
  },
];
