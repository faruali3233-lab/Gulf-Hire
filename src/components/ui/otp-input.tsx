"use client";

import React, { useState, useRef, useEffect, ChangeEvent, KeyboardEvent } from 'react';
import { cn } from "@/lib/utils"

interface OtpInputProps {
  onComplete: (otp: string) => void;
  length?: number;
}

export function OtpInput({ onComplete, length = 6 }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>(new Array(length).fill(null));

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return; // Allow only digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    const combinedOtp = newOtp.join('');
    if (combinedOtp.length === length) {
      onComplete(combinedOtp);
    } else if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/\D/g, '');
    if (pasteData.length === length) {
      const newOtp = pasteData.split('');
      setOtp(newOtp);
      onComplete(pasteData);
      inputRefs.current[length - 1]?.focus();
    }
  }

  return (
    <div className="flex justify-center items-center space-x-2" onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className={cn(
            "w-12 h-14 text-center text-2xl font-semibold border rounded-xl shadow-sm",
            "focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-200",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "bg-background text-foreground"
          )}
        />
      ))}
    </div>
  );
}