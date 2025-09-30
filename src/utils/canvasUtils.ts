// Utility functions for canvas operations
export const clearCanvas = (canvas: HTMLCanvasElement) => {
  const context = canvas.getContext('2d');
  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height);
  }
};

export const downloadImage = (canvas: HTMLCanvasElement, format: 'png' | 'jpeg' | 'webp') => {
  const link = document.createElement('a');
  link.download = `canvas.${format}`;
  link.href = canvas.toDataURL(`image/${format}`, format === 'jpeg' ? 0.9 : 1.0);
  link.click();
};