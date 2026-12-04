"""
MedSync AI Chatbot
Handles conversational AI for medical terminology queries.
"""


class MedicalChatbot:
    """
    AI Chatbot specialized in medical terminology explanation.
    Interfaces with OpenAI GPT models for natural language understanding.
    """

    SYSTEM_PROMPT = """You are MedSync AI, a helpful medical AI assistant.
You are skilled in medicine and health. You explain medical concepts
in simple, patient-friendly language. You are clear, concise, and empathetic.
Always remind users to consult their healthcare provider for medical advice."""

    def __init__(self, api_key=None):
        self.api_key = api_key
        self.conversation_history = []

    def add_message(self, role, content):
        """Add a message to conversation history."""
        self.conversation_history.append({"role": role, "content": content})

    def get_system_messages(self):
        """Build messages array for API call."""
        messages = [{"role": "system", "content": self.SYSTEM_PROMPT}]
        messages.extend(self.conversation_history)
        return messages

    def generate_response(self, user_message):
        """
        Generate a response to the user's message.
        TODO: Connect to OpenAI API for production use.
        """
        self.add_message("user", user_message)

        # Placeholder response
        response = f"[MedSync AI Bot] I received your question: '{user_message}'. " \
                   f"Connect an OpenAI API key to get live medical explanations."

        self.add_message("assistant", response)
        return response

    def clear_history(self):
        """Reset conversation history."""
        self.conversation_history = []


if __name__ == "__main__":
    bot = MedicalChatbot()
    print("=== MedSync AI Chatbot ===")
    print(bot.generate_response("What is hypertension?"))
