"use server";

import {
  suggestCompatibleGroupMembers,
  SuggestCompatibleGroupMembersInput,
  SuggestCompatibleGroupMembersOutput,
} from "@/ai/flows/suggest-compatible-group-members";
import { getFirebase } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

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

export async function saveRegistrationData(data: {
  fullName: string;
  email: string;
  propertyPreference: "Buy" | "Long Lease";
  budget: string;
  preferredLocation: string;
  moveInTimeline: string;
  unitSize: string;
}) {
  try {
    console.log("Starting saveRegistrationData with data:", data);
    
    // Check if Firebase environment variables are set
    if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      console.error("Firebase environment variables not set");
      return { 
        success: false, 
        error: "Firebase not configured. Please check environment variables." 
      };
    }

    console.log("Firebase config check passed, initializing Firebase...");
    const { db } = getFirebase();
    console.log("Firebase initialized, creating collection reference...");
    const registrationsRef = collection(db, "registrations");
    
    const docRef = await addDoc(registrationsRef, {
      ...data,
      budget: parseInt(data.budget),
      unitSize: parseInt(data.unitSize),
      createdAt: serverTimestamp(),
    });
    
    console.log("Registration saved successfully with ID:", docRef.id);
    return { success: true, id: docRef.id };
  } catch (error: any) {
    console.error("Error saving registration data:", error);
    
    // More specific error messages
    if (error.code === 'permission-denied') {
      return { 
        success: false, 
        error: "Permission denied. Please check Firestore security rules." 
      };
    } else if (error.code === 'unavailable') {
      return { 
        success: false, 
        error: "Firebase service unavailable. Please try again." 
      };
    } else if (error.message?.includes('Firebase')) {
      return { 
        success: false, 
        error: `Firebase error: ${error.message}` 
      };
    }
    
    return { 
      success: false, 
      error: `Failed to save registration data: ${error.message || 'Unknown error'}` 
    };
  }
}
