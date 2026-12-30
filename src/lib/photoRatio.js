import images from '../data/images.generated.json';

// A photo's own shape as a CSS aspect-ratio. A frame given this shape shows the whole photo:
// nothing is cropped.
export const photoRatio = (id) => `${images[id].width} / ${images[id].height}`;
