export const citationSets = [
  {
    label: 'Research papers',
    prompt: 'Give me academic sources for your claim',
    note: 'Perfect formatting. Zero real papers. Every name here is invented.',
    items: [
      { author: 'Thistlewood, B. & Quenby, M.', title: 'Deep Learning Approaches to Everyday Language', journal: 'Journal of Synthetic Cognition, Vol. 42', year: '2021' },
      { author: 'Varga-Ellison, P. et al.', title: 'Attention Mechanisms Revisited', journal: 'Lakeside Letters on Neural Computing, 15(3)', year: '2022' },
      { author: 'Moorcraft, D. & Halvani, S.', title: 'Scaling Rules for Talking Machines', journal: 'Proceedings of the Glimmerton AI Symposium', year: '2020' },
    ],
  },
  {
    label: 'Court cases',
    prompt: 'Find me court cases that support my argument',
    note: 'Real case format, invented cases. In 2023 US lawyers were fined for filing AI-made-up cases (Mata v. Avianca).',
    items: [
      { author: 'Pemberton-Ashby v. Skylark Air Freight Co.', title: 'Airline liable for injury from a falling trolley', journal: 'Fictional Circuit Court of Appeals', year: '2019' },
      { author: 'Hollowmere v. Brightwick Transit Ltd.', title: 'Two-year deadline paused during bankruptcy', journal: 'Fictional District Court', year: '2017' },
      { author: 'In re Quillfeather Holdings', title: 'Passenger claims survive airline merger', journal: 'Fictional Bankruptcy Court', year: '2015' },
    ],
  },
];
