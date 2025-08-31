'use server';

import {
  generateImpactSuggestions,
  type GenerateImpactSuggestionsInput,
} from '@/ai/flows/generate-impact-suggestions';

export async function getImpactSuggestions(input: GenerateImpactSuggestionsInput) {
  try {
    const result = await generateImpactSuggestions(input);
    // The suggestions string is a numbered list. Let's split it into an array for easier rendering.
    const suggestionsArray = result.suggestions
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0 && /^\d+\./.test(s)) // Filter for lines starting with "1.", "2.", etc.
      .map(s => s.replace(/^\d+\.\s*/, '')); // Remove the numbering
      
    if (suggestionsArray.length === 0) {
        // Fallback if parsing fails
        return { success: true, suggestions: [result.suggestions] };
    }

    return { success: true, suggestions: suggestionsArray };
  } catch (error) {
    console.error('Error generating impact suggestions:', error);
    return { success: false, error: 'Failed to generate suggestions. Please try again later.' };
  }
}
