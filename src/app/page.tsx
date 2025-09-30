'use client';

import { useState, useRef } from 'react';
import CanvasComponent, { CanvasRef } from '@/components/CanvasComponent';
import { downloadImage as downloadImageUtil } from '@/utils/canvasUtils';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  
  const canvasRef = useRef<CanvasRef>(null);
  
  const clearCanvas = () => {
    canvasRef.current?.clearCanvas();
  };

  const downloadImage = (format: 'png' | 'jpeg' | 'webp') => {
    const canvas = canvasRef.current?.getCanvas();
    if (!canvas) return;
    
    downloadImageUtil(canvas, format);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Top menu bar for mobile */}
      <div className="md:hidden bg-gray-200 p-3 flex justify-between items-center">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 bg-gray-300 rounded"
        >
          Menu
        </button>
        <h1 className="text-xl font-bold">AI Canvas</h1>
        <div className="w-10"></div> {/* Spacer for alignment */}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar - hidden on mobile when menu is closed */}
        <div className={`${isMenuOpen ? 'absolute md:relative z-10 h-full w-64 bg-white shadow-lg' : 'hidden md:block md:relative md:z-auto md:h-full md:w-64 md:bg-white md:shadow-lg'} flex flex-col`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-4">Tools</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Tool</label>
                <div className="flex space-x-2">
                  <button 
                    className={`p-2 rounded ${tool === 'pen' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                    onClick={() => setTool('pen')}
                  >
                    Pen
                  </button>
                  <button 
                    className={`p-2 rounded ${tool === 'eraser' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                    onClick={() => setTool('eraser')}
                  >
                    Eraser
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Color</label>
                <input 
                  type="color" 
                  value={color} 
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full h-10"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">
                  Brush Size: {brushSize}px
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="50" 
                  value={brushSize} 
                  onChange={(e) => setBrushSize(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={clearCanvas}
                  className="p-2 bg-red-500 text-white rounded"
                >
                  Clear Canvas
                </button>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => downloadImage('png')}
                    className="p-2 bg-green-500 text-white rounded flex-1"
                  >
                    PNG
                  </button>
                  <button 
                    onClick={() => downloadImage('jpeg')}
                    className="p-2 bg-green-500 text-white rounded flex-1"
                  >
                    JPEG
                  </button>
                  <button 
                    onClick={() => downloadImage('webp')}
                    className="p-2 bg-green-500 text-white rounded flex-1"
                  >
                    WEBP
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main canvas area */}
        <div className="flex-1 relative bg-gray-100">
          {tool === 'eraser' && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded z-10">
              Eraser Mode
            </div>
          )}
          <CanvasComponent ref={canvasRef} tool={tool} color={color} brushSize={brushSize} />
        </div>
      </div>
    </div>
  );
}