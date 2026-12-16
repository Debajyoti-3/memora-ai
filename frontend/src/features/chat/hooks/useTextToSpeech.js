import { useCallback, useEffect, useRef, useState } from "react";

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const utteranceRef = useRef(null);

  const isSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";

  const stopSpeaking = useCallback(() => {
    if (isSupported) {
      utteranceRef.current = null;
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingMessageId(null);
  }, [isSupported]);

  const speakText = useCallback(
    (text, messageId = null) => {
      if (!isSupported) {
        setErrorMessage("Speech playback is not supported in this browser.");
        return;
      }

      const spokenText = text?.trim();
      if (!spokenText) return;

      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(spokenText);
      utteranceRef.current = utterance;
      utterance.lang = navigator.language || "en-IN";
      utterance.onstart = () => {
        if (utteranceRef.current === utterance) {
          setIsSpeaking(true);
          setSpeakingMessageId(messageId);
        }
      };
      utterance.onend = () => {
        if (utteranceRef.current === utterance) {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setSpeakingMessageId(null);
        }
      };
      utterance.onerror = () => {
        if (utteranceRef.current === utterance) {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setSpeakingMessageId(null);
          setErrorMessage("Speech playback failed. Please try again.");
        }
      };

      setErrorMessage(null);
      setIsSpeaking(true);
      setSpeakingMessageId(messageId);
      window.speechSynthesis.speak(utterance);
    },
    [isSupported],
  );

  useEffect(
    () => () => {
      if (isSupported) {
        utteranceRef.current = null;
        window.speechSynthesis.cancel();
      }
    },
    [isSupported],
  );

  return {
    isSupported,
    isSpeaking,
    speakingMessageId,
    errorMessage,
    speakText,
    stopSpeaking,
  };
};
