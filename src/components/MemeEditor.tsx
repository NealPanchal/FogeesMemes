import React, { useState, useRef, useCallback } from 'react';
import { Download, Share2, Upload, Type, Palette, AlignLeft, AlignCenter, AlignRight, Plus, Trash2, Move, Bold, Italic, Underline } from 'lucide-react';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import { MemeTemplate, TextElement } from '../types/meme';

interface MemeEditorProps {
  template: MemeTemplate;
  onBack: () => void;
}

export default function MemeEditor({ template, onBack }: MemeEditorProps) {
  const [textElements, setTextElements] = useState<TextElement[]>([
    {
      id: '1',
      text: 'Caption',
      x: 50,
      y: 20,
      fontSize: 32,
      color: '#000000',
      fontWeight: 'normal',
      textAlign: 'center',
      width: 300,
      height: 40,
      fontFamily: 'Arial',
      italic: false,
      underline: false
    }
  ]);
  
  const [selectedElement, setSelectedElement] = useState<string | null>('1');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customImage, setCustomImage] = useState<string | null>(null);

  const selectedTextElement = textElements.find(el => el.id === selectedElement);

  const handleMouseDown = useCallback((e: React.MouseEvent, elementId: string) => {
    e.preventDefault();
    setSelectedElement(elementId);
    setIsDragging(true);
    
    const element = textElements.find(el => el.id === elementId);
    if (element) {
      const rect = e.currentTarget.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  }, [textElements]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !selectedElement) return;
    
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;
    
    const newX = e.clientX - canvasRect.left - dragOffset.x;
    const newY = e.clientY - canvasRect.top - dragOffset.y;
    
    setTextElements(prev => prev.map(el => 
      el.id === selectedElement 
        ? { ...el, x: Math.max(0, Math.min(newX, 350)), y: Math.max(0, Math.min(newY, 350)) }
        : el
    ));
  }, [isDragging, selectedElement, dragOffset]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const updateTextElement = (id: string, updates: Partial<TextElement>) => {
    setTextElements(prev => prev.map(el => 
      el.id === id ? { ...el, ...updates } : el
    ));
  };

  const addTextElement = () => {
    const newElement: TextElement = {
      id: Date.now().toString(),
      text: 'NEW TEXT',
      x: 100,
      y: 150,
      fontSize: 24,
      color: '#000000',
      fontWeight: 'bold',
      textAlign: 'center',
      width: 200,
      height: 30,
      fontFamily: 'Arial',
      italic: false,
      underline: false
    };
    setTextElements(prev => [...prev, newElement]);
    setSelectedElement(newElement.id);
  };

  const deleteTextElement = (id: string) => {
    setTextElements(prev => prev.filter(el => el.id !== id));
    if (selectedElement === id) {
      setSelectedElement(textElements[0]?.id || null);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCustomImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateMeme = async () => {
    try {
      // Create a canvas element
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        alert('Canvas not supported in this browser');
        return;
      }

      // Create image element
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      // Wait for image to load
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = customImage || template.url;
      });

      // Set canvas dimensions to match image
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw the background image
      ctx.drawImage(img, 0, 0);

      // Calculate scale factors
      const displayWidth = canvasRef.current?.offsetWidth || 400;
      const displayHeight = canvasRef.current?.offsetHeight || 400;
      const scaleX = canvas.width / displayWidth;
      const scaleY = canvas.height / displayHeight;

      // Draw text elements
      textElements.forEach((element) => {
        // Scale position and size
        const scaledX = element.x * scaleX;
        const scaledY = element.y * scaleY;
        const scaledFontSize = element.fontSize * Math.min(scaleX, scaleY);
        const scaledWidth = element.width * scaleX;

        // Set font properties
        const fontStyle = element.italic ? 'italic' : 'normal';
        const fontWeight = element.fontWeight;
        const fontFamily = element.fontFamily === 'Impact' ? 'Impact, "Arial Black", sans-serif' : 
                          element.fontFamily === 'Arial' ? 'Arial, sans-serif' :
                          element.fontFamily === 'Times' ? '"Times New Roman", serif' :
                          element.fontFamily === 'Courier' ? '"Courier New", monospace' :
                          element.fontFamily === 'Comic Sans' ? '"Comic Sans MS", cursive' :
                          'Arial, sans-serif';
        
        ctx.font = `${fontStyle} ${fontWeight} ${scaledFontSize}px ${fontFamily}`;
        ctx.fillStyle = element.color;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = scaledFontSize * 0.1; // Stroke width relative to font size
        ctx.textBaseline = 'top';

        // Handle text alignment
        let textX = scaledX;
        if (element.textAlign === 'center') {
          ctx.textAlign = 'center';
          textX = scaledX + scaledWidth / 2;
        } else if (element.textAlign === 'right') {
          ctx.textAlign = 'right';
          textX = scaledX + scaledWidth;
        } else {
          ctx.textAlign = 'left';
        }

        // Split text into lines if needed (basic word wrapping)
        const words = element.text.split(' ');
        const lines: string[] = [];
        let currentLine = '';

        words.forEach(word => {
          const testLine = currentLine + (currentLine ? ' ' : '') + word;
          const metrics = ctx.measureText(testLine);
          if (metrics.width > scaledWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            currentLine = testLine;
          }
        });
        if (currentLine) lines.push(currentLine);

        // Draw each line
        lines.forEach((line, index) => {
          const lineY = scaledY + (index * scaledFontSize * 1.2);
          
          // Draw text stroke (outline) - only if text color is light
          const isLightColor = element.color === '#ffffff' || element.color === '#FFFFFF' || 
                               (element.color.startsWith('#') && parseInt(element.color.slice(1), 16) > 0x888888);
          
          if (isLightColor) {
            ctx.strokeText(line, textX, lineY);
          }
          
          // Draw text fill
          ctx.fillText(line, textX, lineY);
          
          // Draw underline if needed
          if (element.underline) {
            const metrics = ctx.measureText(line);
            const underlineY = lineY + scaledFontSize * 0.1;
            ctx.beginPath();
            ctx.moveTo(textX - (element.textAlign === 'center' ? metrics.width / 2 : 0), underlineY);
            ctx.lineTo(textX + (element.textAlign === 'center' ? metrics.width / 2 : metrics.width), underlineY);
            ctx.strokeStyle = element.color;
            ctx.lineWidth = scaledFontSize * 0.05;
            ctx.stroke();
            // Reset stroke properties
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = scaledFontSize * 0.1;
          }
        });
      });

      // Convert canvas to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          saveAs(blob, `fogochain-meme-${Date.now()}.png`);
        } else {
          alert('Failed to generate image blob');
        }
      }, 'image/png', 1.0);

    } catch (error) {
      console.error('Error generating meme:', error);
      if (error instanceof Error) {
        alert(`Error generating meme: ${error.message}`);
      } else {
        alert('Unknown error occurred while generating meme');
      }
    }
  };

  const shareToDiscord = () => {
    const tweetText = encodeURIComponent('Just created an epic meme with FogoChain Meme Generator! 🔥 #FogoChain #Memes #Crypto');
    const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;
    window.open(tweetUrl, '_blank', 'width=550,height=420');
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Back to Templates
          </button>
          <h1 className="text-xl font-medium text-white">Editor</h1>
          <div className="flex space-x-3">
            <button
              onClick={generateMeme}
              className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
            <button
              onClick={shareToDiscord}
              className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors flex items-center space-x-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Canvas */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-lg p-6">
              <div
                ref={canvasRef}
                className="relative w-full max-w-lg mx-auto bg-white rounded overflow-hidden cursor-crosshair"
                style={{ display: 'inline-block' }}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                <img
                  src={customImage || template.url}
                  alt="Meme template"
                  className="w-full h-auto block"
                  draggable={false}
                />
                
                {textElements.map((element) => (
                  <div
                    key={element.id}
                    data-text-element="true"
                    className={`absolute cursor-move select-none user-select-none ${
                      selectedElement === element.id ? 'ring-1 ring-orange-500' : ''
                    }`}
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      fontSize: element.fontSize,
                      color: element.color,
                      fontWeight: element.fontWeight,
                      textAlign: element.textAlign,
                      fontFamily: element.fontFamily === 'Impact' ? 'Impact, "Arial Black", sans-serif' : 
                                 element.fontFamily === 'Arial' ? 'Arial, sans-serif' :
                                 element.fontFamily === 'Times' ? '"Times New Roman", serif' :
                                 element.fontFamily === 'Courier' ? '"Courier New", monospace' :
                                 element.fontFamily === 'Comic Sans' ? '"Comic Sans MS", cursive' :
                                 'Arial, sans-serif',
                      fontStyle: element.italic ? 'italic' : 'normal',
                      textDecoration: element.underline ? 'underline' : 'none',
                      lineHeight: '1.1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: element.textAlign === 'center' ? 'center' : element.textAlign === 'right' ? 'flex-end' : 'flex-start',
                      userSelect: 'none',
                      WebkitUserSelect: 'none',
                      MozUserSelect: 'none',
                      msUserSelect: 'none'
                    }}
                    onMouseDown={(e) => handleMouseDown(e, element.id)}
                  >
                    {element.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            {/* Upload Custom Image */}
            <div className="bg-gray-900 rounded-lg p-4">
              <h3 className="text-white text-sm mb-3">Custom Image</h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-3 py-2 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 transition-colors text-sm"
              >
                Upload Image
              </button>
            </div>

            {/* Text Elements */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white text-sm">Text Elements</h3>
                <button
                  onClick={addTextElement}
                  className="p-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              
              <div className="space-y-2">
                {textElements.map((element) => (
                  <div
                    key={element.id}
                    className={`flex items-center space-x-2 p-2 rounded cursor-pointer text-xs ${
                      selectedElement === element.id ? 'bg-orange-500/20' : 'bg-gray-800'
                    }`}
                    onClick={() => setSelectedElement(element.id)}
                  >
                    <span className="text-white flex-1 truncate">{element.text}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTextElement(element.id);
                      }}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Text Properties */}
            {selectedTextElement && (
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-white text-sm mb-3">Text Properties</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Text</label>
                    <input
                      type="text"
                      value={selectedTextElement.text}
                      onChange={(e) => updateTextElement(selectedTextElement.id, { text: e.target.value })}
                      className="w-full px-2 py-1 bg-gray-800 text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Font Family</label>
                    <select
                      value={selectedTextElement.fontFamily}
                      onChange={(e) => updateTextElement(selectedTextElement.id, { fontFamily: e.target.value })}
                      className="w-full px-2 py-1 bg-gray-800 text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    >
                      <option value="Arial">Arial</option>
                      <option value="Impact">Impact</option>
                      <option value="Times">Times New Roman</option>
                      <option value="Courier">Courier New</option>
                      <option value="Comic Sans">Comic Sans MS</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Font Weight</label>
                    <select
                      value={selectedTextElement.fontWeight}
                      onChange={(e) => updateTextElement(selectedTextElement.id, { fontWeight: e.target.value })}
                      className="w-full px-2 py-1 bg-gray-800 text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    >
                      <option value="normal">Normal</option>
                      <option value="bold">Bold</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Text Style</label>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => updateTextElement(selectedTextElement.id, { fontWeight: selectedTextElement.fontWeight === 'bold' ? 'normal' : 'bold' })}
                        className={`p-1 rounded transition-colors ${
                          selectedTextElement.fontWeight === 'bold'
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        <Bold className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => updateTextElement(selectedTextElement.id, { italic: !selectedTextElement.italic })}
                        className={`p-1 rounded transition-colors ${
                          selectedTextElement.italic
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        <Italic className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => updateTextElement(selectedTextElement.id, { underline: !selectedTextElement.underline })}
                        className={`p-1 rounded transition-colors ${
                          selectedTextElement.underline
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        <Underline className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Font Size</label>
                    <input
                      type="range"
                      min="12"
                      max="72"
                      value={selectedTextElement.fontSize}
                      onChange={(e) => updateTextElement(selectedTextElement.id, { fontSize: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <span className="text-gray-400 text-xs">{selectedTextElement.fontSize}px</span>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={selectedTextElement.color}
                        onChange={(e) => updateTextElement(selectedTextElement.id, { color: e.target.value })}
                        className="w-8 h-6 rounded"
                      />
                      <input
                        type="text"
                        value={selectedTextElement.color}
                        onChange={(e) => updateTextElement(selectedTextElement.id, { color: e.target.value })}
                        className="flex-1 px-2 py-1 bg-gray-800 text-white rounded text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">Alignment</label>
                    <div className="flex space-x-2">
                      {[
                        { value: 'left', icon: AlignLeft },
                        { value: 'center', icon: AlignCenter },
                        { value: 'right', icon: AlignRight }
                      ].map(({ value, icon: Icon }) => (
                        <button
                          key={value}
                          onClick={() => updateTextElement(selectedTextElement.id, { textAlign: value as any })}
                          className={`p-1 rounded transition-colors ${
                            selectedTextElement.textAlign === value
                              ? 'bg-orange-500 text-white'
                              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}