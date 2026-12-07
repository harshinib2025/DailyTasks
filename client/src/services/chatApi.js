const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function sendChatMessage(message) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/ai/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.success || typeof result.reply !== "string") {
      throw new Error(result?.error || "Nexa AI could not complete that request. Please try again.");
    }

    return result.reply;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Unable to reach the Nexa AI server. Make sure the backend is running.");
    }
    throw error;
  }
}
