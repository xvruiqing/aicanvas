'use client';

import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';

interface CanvasComponentProps {
  tool: string;
  color: string;
  brushSize: number;
}

export interface CanvasRef {
  clearCanvas: () => void;
  getCanvas: () => HTMLCanvasElement | null;
}

const CanvasComponent = forwardRef<CanvasRef, CanvasComponentProps>(({ tool, color, brushSize }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useImperativeHandle(ref, () => ({
    clearCanvas,
    getCanvas: () => canvasRef.current
  }));

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set initial canvas size
    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = rect.height;
        
        // Redraw any existing content if needed after resize
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
          ctx.lineWidth = tool === 'eraser' ? brushSize * 2 : brushSize;
          contextRef.current = ctx;
        }
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Update context when color or brushSize changes
  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
      contextRef.current.lineWidth = tool === 'eraser' ? brushSize * 2 : brushSize;
    }
  }, [tool, color, brushSize]);

  const startDrawing = (e: React.MouseEvent) => {
    const { offsetX, offsetY } = e.nativeEvent;
    if (contextRef.current) {
      contextRef.current.beginPath();
      contextRef.current.moveTo(offsetX, offsetY);
      contextRef.current.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
      contextRef.current.lineWidth = tool === 'eraser' ? brushSize * 2 : brushSize;
    }
  };

  const draw = (e: React.MouseEvent) => {
    const { offsetX, offsetY } = e.nativeEvent;
    if (contextRef.current) {
      contextRef.current.lineTo(offsetX, offsetY);
      contextRef.current.stroke();
    }
  };

  const stopDrawing = () => {
    if (contextRef.current) {
      contextRef.current.closePath();
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas && contextRef.current) {
      contextRef.current.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      className="w-full h-full cursor-crosshair bg-white"
    />
  );
});

CanvasComponent.displayName = 'CanvasComponent';

export default CanvasComponent;