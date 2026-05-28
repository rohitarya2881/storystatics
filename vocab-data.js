// ═══════════════════════════════════════════
//  VOCAB-DATA.JS
//  SSC Vocabulary Stories
//  (Folk Dance chapters aayenge baad mein!)
// ═══════════════════════════════════════════

const VOCAB_DATA = [
  {
    id: 'vocab-folder',
    label: '📝 SSC Vocabulary',
    type: 'vocab-folder',
    subfolders: [
      {
        id: 'vocab-placeholder',
        label: 'Folk Dance (Coming Soon)',
        chapters: [
          {
            id: 'vocab-soon',
            title: 'Folk Dance Stories — Coming Soon!',
            subtitle: 'Jaldi aayenge Folk Dance ke interesting stories...',
            tag: 'VOCAB',
            tagClass: 'tv',
            type: 'vocab',
            desc: 'Folk Dance notes upload karo aur ye section bhar jaayega! Abhi Classical Dance padho 👆',
            chips: { words: ['Coming Soon', 'Folk Dance', 'Upload Karo'], cls: 'tv' },
            note: '<b>Note:</b> Ye placeholder chapter hai. Folk Dance ka PDF upload karo aur ye section update ho jaayega!',
            paras: [
              {
                n: '🎭 Coming Soon',
                text: 'Is jagah par <span class="h1">Folk Dance</span> ke interesting stories aayenge — Garba, Bihu, Bhangra, Ghoomar aur bahut kuch! Abhi ke liye Classical Dance wale chapters padho — bahut kuch seekhne wala hai!'
              }
            ]
          }
        ]
      }
    ]
  }
];
