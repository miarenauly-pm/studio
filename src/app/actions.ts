"use server";

import {
  suggestCompatibleGroupMembers,
  SuggestCompatibleGroupMembersInput,
  SuggestCompatibleGroupMembersOutput,
} from "@/ai/flows/suggest-compatible-group-members";

export async function getSuggestions(
  input: SuggestCompatibleGroupMembersInput
): Promise<SuggestCompatibleGroupMembersOutput> {
  try {
    const suggestions = await suggestCompatibleGroupMembers(input);
    return suggestions;
  } catch (error) {
    console.error("Error in getSuggestions server action:", error);
    // In a real app, you'd want more robust error handling and logging.
    // For now, we'll return an empty array or re-throw.
    return { suggestedMembers: [] };
  }
}
