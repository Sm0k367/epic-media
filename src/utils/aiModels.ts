import { AIModel } from '../types';

export const AI_MODELS: AIModel[] = [
  // Image Generation
  {
    id: 'flux-pro',
    name: 'FLUX Pro',
    type: 'image',
    description: 'Ultra-realistic image generation with advanced control',
    cost: 50,
    icon: '🎨',
    category: 'Image Generation',
    features: ['4K Resolution', 'Advanced Control', 'Style Transfer', 'Real-time Preview'],
  },
  {
    id: 'sdxl',
    name: 'Stable Diffusion XL',
    type: 'image',
    description: 'Fast and reliable image generation',
    cost: 30,
    icon: '🖼️',
    category: 'Image Generation',
    features: ['High Quality', 'Fast Generation', 'Multiple Styles', 'Batch Processing'],
  },
  {
    id: 'midjourney-v6',
    name: 'Midjourney V6',
    type: 'image',
    description: 'Artistic and creative image generation',
    cost: 60,
    icon: '✨',
    category: 'Image Generation',
    features: ['Artistic Styles', 'Creative Control', 'Upscaling', 'Variations'],
  },

  // Video Generation
  {
    id: 'runway-gen3',
    name: 'Runway Gen-3',
    type: 'video',
    description: 'Professional video generation with motion control',
    cost: 150,
    icon: '🎬',
    category: 'Video Generation',
    features: ['Motion Control', '1080p Output', 'Real-time Preview', 'Advanced Effects'],
  },
  {
    id: 'pika-labs',
    name: 'Pika Labs',
    type: 'video',
    description: 'Fast video generation from text and images',
    cost: 120,
    icon: '🎥',
    category: 'Video Generation',
    features: ['Text to Video', 'Image to Video', 'Fast Processing', 'HD Quality'],
  },
  {
    id: 'stable-video',
    name: 'Stable Video Diffusion',
    type: 'video',
    description: 'Consistent video generation with smooth motion',
    cost: 100,
    icon: '📹',
    category: 'Video Generation',
    features: ['Smooth Motion', 'Consistency', 'Multiple Formats', 'Batch Processing'],
  },

  // Audio Generation
  {
    id: 'elevenlabs-tts',
    name: 'ElevenLabs TTS',
    type: 'audio',
    description: 'Natural-sounding text-to-speech with multiple voices',
    cost: 20,
    icon: '🎙️',
    category: 'Audio Generation',
    features: ['Natural Voices', 'Multiple Languages', 'Emotion Control', 'Real-time'],
  },
  {
    id: 'musicgen',
    name: 'MusicGen',
    type: 'audio',
    description: 'AI music generation from text descriptions',
    cost: 40,
    icon: '🎵',
    category: 'Audio Generation',
    features: ['Genre Control', 'Mood Selection', 'Custom Duration', 'High Quality'],
  },
  {
    id: 'stable-audio',
    name: 'Stable Audio',
    type: 'audio',
    description: 'High-quality audio and music generation',
    cost: 35,
    icon: '🔊',
    category: 'Audio Generation',
    features: ['Sound Effects', 'Music Generation', 'Voice Synthesis', 'Batch Processing'],
  },

  // 3D Models
  {
    id: 'tripo-3d',
    name: 'Tripo 3D',
    type: '3d',
    description: 'Fast 3D model generation from images',
    cost: 80,
    icon: '🎯',
    category: '3D Generation',
    features: ['Fast Generation', 'High Quality', 'Multiple Formats', 'Texturing'],
  },
  {
    id: 'stable-3d',
    name: 'Stable 3D',
    type: '3d',
    description: 'Professional 3D model creation',
    cost: 100,
    icon: '🏗️',
    category: '3D Generation',
    features: ['Advanced Texturing', 'Rigging Support', 'Animation Ready', 'Export Options'],
  },

  // Animations
  {
    id: 'deforum',
    name: 'Deforum with Keyframes',
    type: 'animation',
    description: 'Advanced animation generation with keyframe control',
    cost: 120,
    icon: '🎞️',
    category: 'Animation',
    features: ['Keyframe Control', 'Smooth Transitions', 'Advanced Effects', 'Custom Duration'],
  },
];

export const getModelsByType = (type: string): AIModel[] => {
  return AI_MODELS.filter((model) => model.type === type);
};

export const getModelById = (id: string): AIModel | undefined => {
  return AI_MODELS.find((model) => model.id === id);
};

export const getCategories = (): string[] => {
  return Array.from(new Set(AI_MODELS.map((model) => model.category)));
};

export const getModelsByCategory = (category: string): AIModel[] => {
  return AI_MODELS.filter((model) => model.category === category);
};

export const calculateTotalCost = (modelIds: string[]): number => {
  return modelIds.reduce((total, id) => {
    const model = getModelById(id);
    return total + (model?.cost || 0);
  }, 0);
};
