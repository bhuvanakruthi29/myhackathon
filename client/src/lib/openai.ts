// This file contains OpenAI integration utilities
// The actual OpenAI calls are handled on the server side for security

export interface ChatResponse {
  response: string;
  messageId: string;
}

export interface ChatRequest {
  message: string;
  userId: string;
}

// This would typically contain helper functions for formatting chat messages,
// parsing responses, etc. The actual API calls are made from the server.
export const formatChatMessage = (message: string): string => {
  return message.trim();
};

export const isValidChatMessage = (message: string): boolean => {
  return message.trim().length > 0 && message.length <= 1000;
};
