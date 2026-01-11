export interface TagCategory {
  id: string;
  name: string;
  nameJa: string;
  tags: string[];
}

export const tagCategories: TagCategory[] = [
  {
    id: 'genre',
    name: 'Genre',
    nameJa: 'ジャンル',
    tags: [
      'J-Pop', 'K-Pop', 'City Pop', 'Bedroom Pop', 'Synth Pop', 'Dream Pop', 'Art Pop',
      'Rock', 'Hard Rock', 'Alternative Rock', 'Punk Rock', 'Pop Punk', 'Math Rock', 'Shoegaze',
      'Heavy Metal', 'Power Metal', 'Nu Metal', 'Metalcore', 'Djent', 'Industrial Metal',
      'EDM', 'House', 'Techno', 'Trance', 'Dubstep', 'Drum and Bass', 'Future Bass',
      'Kawaii Future Bass', 'Trap', 'Eurobeat', 'Synthwave', 'Vaporwave', 'Lo-fi Hip Hop',
      'Jazz', 'Acid Jazz', 'Smooth Jazz', 'Funk', 'Nu-Jazz', 'Electro Swing', 'Big Band',
      'Classical', 'Baroque', 'Romantic', 'Orchestral', 'Film Score', 'Epic', 'Cinematic',
      'Hip Hop', 'Rap', 'R&B', 'Soul', 'Neo-Soul', 'Reggaeton',
      'Acoustic', 'Folk', 'Country', 'Reggae', 'Ska', 'Gospel', 'Blues', 'Enka', 'Anison'
    ]
  },
  {
    id: 'vocals',
    name: 'Vocals',
    nameJa: 'ボーカル',
    tags: [
      'Male Vocals', 'Female Vocals', 'Androgynous Vocals',
      'Clean Vocals', 'Husky', 'Raspy', 'Breathier', 'Whisper', 'Belting', 'Falsetto',
      'Operatic', 'Screaming', 'Growling', 'Rapping', 'Spoken Word',
      'Emotional', 'Melancholic', 'Cute', 'Kawaii', 'Aggressive', 'Energetic',
      'Ethereal', 'Angelic', 'Robotic', 'Auto-tuned', 'Vocoder',
      'Duet', 'Choir', 'Gang Vocals', 'Backing Vocals', 'A Cappella', 'Echo', 'Reverb', 'Delay'
    ]
  },
  {
    id: 'instruments',
    name: 'Instruments',
    nameJa: '楽器',
    tags: [
      'Acoustic Guitar', 'Electric Guitar', 'Distorted Guitar', 'Clean Guitar', 'Bass', 'Upright Bass',
      'Violin', 'Cello', 'Strings Section',
      'Piano', 'Grand Piano', 'Electric Piano', 'Synthesizer', 'Organ', 'Harpsichord',
      'Acoustic Drums', 'Electronic Drums', '808', 'Breakbeats', 'Blast Beat', 'Double Bass Drum', 'Congas',
      'Saxophone', 'Trumpet', 'Flute', 'Brass Section',
      'Koto', 'Shamisen', 'Taiko', 'Sitar', 'Erhu'
    ]
  },
  {
    id: 'mood',
    name: 'Mood',
    nameJa: 'ムード',
    tags: [
      'Uplifting', 'Happy', 'Cheerful', 'Energetic', 'Playful', 'Hopeful', 'Anthemic', 'Catchy',
      'Sad', 'Dark', 'Melancholic', 'Depressing', 'Angry', 'Ominous', 'Haunting',
      'Chill', 'Relaxing', 'Atmospheric', 'Dreamy', 'Psychedelic', 'Futuristic',
      'Cyberpunk', 'Noir', 'Mysterious', 'Epic', 'Dramatic'
    ]
  },
  {
    id: 'tempo',
    name: 'Tempo',
    nameJa: 'テンポ',
    tags: [
      'Slow', 'Medium', 'Fast', 'Up-tempo', 'Rapid',
      '80 BPM', '120 BPM', '140 BPM', '170 BPM',
      'Groovy', 'Syncopated', 'Swing', 'Shuffle', 'Polyrhythm',
      '4/4', '3/4', '6/8'
    ]
  },
  {
    id: 'production',
    name: 'Production',
    nameJa: '年代・音質',
    tags: [
      '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s',
      'Modern', 'Retro', 'Old School',
      'Lo-fi', 'High Fidelity', 'Wide Stereo', 'Production Magic',
      'Reverb', 'Delay', 'Distortion'
    ]
  }
];
