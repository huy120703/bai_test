// components/SearchBar.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Search as SearchIcon, X, Mic, MicOff } from "lucide-react";

type SearchBarProps = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  suggestions?: string[];
  onSearch?: (query: string) => void;
  isLoading?: boolean;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Tìm kiếm theo tiêu đề...",
  suggestions = [],
  onSearch,
  isLoading = false,
}: SearchBarProps) {
  const [local, setLocal] = useState(value);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  // Debounce effect
  useEffect(() => {
    const id = setTimeout(() => {
      onChange(local);
    }, 300);
    return () => clearTimeout(id);
  }, [local, onChange]);

  // Voice recognition (optional feature)
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'vi-VN';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setLocal(transcript);
      if (onSearch) onSearch(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    if (isListening) {
      recognition.start();
    }

    return () => {
      recognition.stop();
    };
  }, [isListening, onSearch]);

  const handleClear = () => {
    setLocal("");
    onChange("");
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setLocal(suggestion);
    onChange(suggestion);
    setShowSuggestions(false);
    if (onSearch) onSearch(suggestion);
  };

  const toggleVoiceSearch = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
    }
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar-wrapper">
        <SearchIcon className="search-bar-icon w-5 h-5" />
        
        <input
          ref={inputRef}
          type="search"
          placeholder={placeholder}
          className="search-bar-input"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onSearch) {
              onSearch(local);
            }
          }}
          aria-label="Tìm kiếm items theo tiêu đề"
        />

        {local && !isLoading && (
          <button
            className={`search-bar-clear ${local ? 'visible' : ''}`}
            onClick={handleClear}
            aria-label="Xóa tìm kiếm"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {isLoading && (
          <div className="search-bar-loading" />
        )}

        {/* Voice search button (optional) */}
        {'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? (
          <button
            className={`search-bar-voice ${isListening ? 'listening' : ''}`}
            onClick={toggleVoiceSearch}
            aria-label={isListening ? "Dừng nhận diện giọng nói" : "Bắt đầu nhận diện giọng nói"}
            type="button"
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        ) : null}
      </div>

      {/* Search suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="search-bar-suggestions visible">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="search-suggestion-item"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}