const thumb = (bg, emoji) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
      <rect width='240' height='240' rx='24' fill='${bg}'/>
      <text x='50%' y='56%' font-size='108' text-anchor='middle' dominant-baseline='middle'>${emoji}</text>
    </svg>`,
  )}`

export const plantCategories = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', price: 15, image: thumb('#2f6b3a', '🌿') },
      { name: 'Spider Plant', price: 12, image: thumb('#3a7d44', '🪴') },
      { name: 'Peace Lily', price: 18, image: thumb('#245c36', '🌱') },
      { name: 'Boston Fern', price: 14, image: thumb('#1f6b4d', '🌾') },
      { name: 'Aloe Vera', price: 10, image: thumb('#4c8c3f', '🌵') },
      { name: 'Areca Palm', price: 25, image: thumb('#2e7d52', '🌴') },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', price: 16, image: thumb('#7c5ea3', '💜') },
      { name: 'Rosemary', price: 11, image: thumb('#4f7942', '🌿') },
      { name: 'Mint', price: 8, image: thumb('#3fa34d', '🍃') },
      { name: 'Basil', price: 7, image: thumb('#2f8f46', '🌱') },
      { name: 'Jasmine', price: 20, image: thumb('#e8c3d8', '🌸') },
      { name: 'Eucalyptus', price: 19, image: thumb('#5b8c85', '🌿') },
    ],
  },
  {
    category: 'Succulents',
    plants: [
      { name: 'Echeveria', price: 9, image: thumb('#7fae6f', '🌵') },
      { name: 'Jade Plant', price: 13, image: thumb('#4a7c59', '🪴') },
      { name: 'Haworthia', price: 10, image: thumb('#5f8f6b', '🌵') },
      { name: 'Aloe Mini', price: 8, image: thumb('#6ba368', '🌱') },
      { name: 'Barrel Cactus', price: 12, image: thumb('#3f6b3f', '🌵') },
      { name: 'Zebra Plant', price: 11, image: thumb('#8fae5f', '🪴') },
    ],
  },
]
