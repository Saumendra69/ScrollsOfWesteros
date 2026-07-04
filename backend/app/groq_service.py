from groq import Groq
from app.characters import CHARACTERS

def build_messages(character_name, history, user_message):
    system_prompt = CHARACTERS[character_name]["system_prompt"]

    messages = [{"role": "system", "content": system_prompt}]
    messages.extend(history[-20:])
    messages.append({"role": "user", "content": user_message})
    return messages

def get_character_reply(client: Groq, character_name: str, history: list, user_message: str):
    messages = build_messages(character_name, history, user_message)

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=messages,
        temperature=0.9,
        max_tokens=500
    )

    return response.choices[0].message.content.strip()