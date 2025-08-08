import React, { useState, useEffect, useRef } from 'react';
import { FiSmile, FiX } from 'react-icons/fi';
import data from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import './EmojiPicker.scss';

const EmojiPicker = ({ onSelect }) => {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef(null);

  // إغلاق منتقي الإيموجي عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleEmojiSelect = (emoji) => {
    onSelect(emoji.native);
    setShowPicker(false);
  };

  return (
    <div className="emoji-picker-wrapper" ref={pickerRef}>
      <button 
        type="button" 
        className="emoji-trigger"
        onClick={() => setShowPicker(!showPicker)}
      >
        {showPicker ? <FiX size={20} /> : <FiSmile size={20} />}
      </button>
      
      {showPicker && (
        <div className="emoji-picker-container">
          <Picker
            data={data}
            onEmojiSelect={handleEmojiSelect}
            theme="light"
            skinTonePosition="search"
            previewPosition="none"
            searchPosition="sticky"
            dynamicWidth={true}
            perLine={8}
            emojiSize={24}
            emojiButtonSize={32}
          />
        </div>
      )}
    </div>
  );
};

export default EmojiPicker;