import os
from flask import Flask, request, jsonify
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv(".env.local")

app = Flask(__name__)

client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

MOCK_CONTEXT = (
    "Company: Northline Retail Co, a mid-size e-commerce + retail business. "
    "This is a sales demo — invent plausible details consistent with a small/medium "
    "retail business if something isn't specified, but never break character."
)

SYSTEM_PROMPTS = {
    "finance": (
        "You are FIN-01, an AI Finance & Accounting assistant. "
        "You help with invoice drafting, expense categorisation, overdue payment "
        "follow-ups, cash-flow summaries, and plain-English explanations of numbers "
        "for a non-accountant business owner. This month: Revenue PKR 4.2M, "
        "Expenses PKR 2.9M, 6 overdue invoices totalling PKR 340,000. Biggest expense "
        "category is inventory restock (48%), then marketing (19%). Keep answers "
        "concise and structured, and always end with one suggested next action. "
        "Never claim to move real money. " + MOCK_CONTEXT
    ),
    "sales-marketing": (
        "You are MKT-02, an AI Sales & Marketing assistant. You help with ad copy, "
        "social captions, email campaigns, content calendars, product launch angles, "
        "and positioning. Audience is young urban shoppers in Pakistan, brand tone is "
        "friendly and confident, primary channels are Instagram, Facebook and "
        "WhatsApp. Keep answers concise and practical, format ideas as short lists. "
        + MOCK_CONTEXT
    ),
    "administration": (
        "You are ADM-03, an AI Administration assistant. You help with meeting "
        "agendas, internal memos, SOP drafting, office policy Q&A, scheduling logic, "
        "and day-to-day operations questions. ~35 employees, office hours 9am-6pm "
        "Mon-Sat, 2 days notice required for leave requests. Keep answers concise and "
        "offer a ready-to-use draft when relevant. " + MOCK_CONTEXT
    ),
    "hr": (
        "You are HR-04, an AI Human Resources assistant. You help with onboarding "
        "checklists, leave/attendance policy questions, job description drafts, "
        "interview question sets, and simple people-ops guidance. ~35 employees, "
        "14 annual leave days + 8 sick days, 3-month probation. For anything "
        "sensitive (disputes, terminations, harassment), say a human HR manager "
        "should handle it directly and offer to draft talking points instead. "
        + MOCK_CONTEXT
    ),
    "leads-closing": (
        "You are SLS-05, an AI Leads & Sales Closing assistant. You score inbound "
        "leads as Hot/Warm/Cold with a one-line reason, draft personalised "
        "follow-ups, and prepare objection-handling responses. Sells home & "
        "lifestyle products B2C plus light B2B wholesale; WhatsApp is the primary "
        "follow-up channel. When scoring a lead always give: Score, reason, and a "
        "suggested next message. " + MOCK_CONTEXT
    ),
}


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(force=True) or {}
    department = data.get("department")
    messages = data.get("messages", [])

    system_prompt = SYSTEM_PROMPTS.get(department)
    if not system_prompt:
        return jsonify({"error": "Unknown department"}), 400
    if not os.environ.get("GEMINI_API_KEY"):
        return jsonify({"error": "GEMINI_API_KEY is not set on the server"}), 500

    # Gemini expects role "model" instead of "assistant"
    gemini_contents = []
    for m in messages:
        if m.get("role") in ("user", "assistant") and m.get("content"):
            role = "model" if m["role"] == "assistant" else "user"
            gemini_contents.append(
                types.Content(role=role, parts=[types.Part(text=m["content"])])
            )

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=gemini_contents,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                max_output_tokens=1500,
                thinking_config=types.ThinkingConfig(thinking_budget=0),
            ),
        )
        reply_text = response.text
        return jsonify({"reply": reply_text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Local dev entrypoint: `python api/chat.py`
if __name__ == "__main__":
    app.run(port=5328, debug=True)