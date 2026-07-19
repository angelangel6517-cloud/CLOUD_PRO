from flask import Blueprint, request, jsonify
import requests
import os
from dotenv import load_dotenv

load_dotenv()

ai_bp = Blueprint("ai", __name__)

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

HEADERS = {
    "Authorization": f"Bearer {OPENROUTER_API_KEY}",
    "Content-Type": "application/json",
}


# ==================================================
# AI Security Assistant
# ==================================================

@ai_bp.route("/security-assistant", methods=["POST"])
def security_assistant():

    try:

        data = request.get_json()

        question = data.get("question", "")

        prompt = f"""
You are an Expert Cyber Security Assistant.

Answer ONLY cybersecurity related questions.

Rules:
- Professional
- Easy to understand
- Maximum 150 words
- Give practical recommendations

Question:
{question}
"""

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers=HEADERS,
            json={
                "model": "openai/gpt-oss-20b:free",
                "messages": [
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]
            }
        )

        result = response.json()

        answer = result["choices"][0]["message"]["content"]

        return jsonify({
            "answer": answer
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


# ==================================================
# AI Incident Report Generator
# ==================================================

@ai_bp.route("/incident-report", methods=["POST"])
def incident_report():

    try:

        data = request.get_json()

        total = data.get("total", 0)
        active = data.get("active", 0)
        resolved = data.get("resolved", 0)
        critical = data.get("critical", 0)

        prompt = f"""
You are a Professional Cyber Security Analyst.

Generate a Security Incident Report.

Threat Statistics

Total Threats : {total}
Active Threats : {active}
Resolved Threats : {resolved}
Critical Threats : {critical}

Generate ONLY these sections:

Threat Summary

Risk Analysis

Recommendations

Professional.
Simple.
Around 200 words.
"""

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers=HEADERS,
            json={
                "model": "openai/gpt-oss-20b:free",
                "messages": [
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]
            }
        )

        result = response.json()

        report = result["choices"][0]["message"]["content"]

        return jsonify({
            "report": report
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500