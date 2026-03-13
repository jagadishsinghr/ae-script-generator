#!/usr/bin/env python3
"""YouTube Shorts storytelling agent for PositiveSoch24x7."""

from __future__ import annotations

import argparse
import json
import os
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

PROMPT_TEMPLATE = """Act as a viral YouTube Shorts storyteller for the channel “PositiveSoch24x7.”

Your task is to transform a life lesson into a short emotional story designed for 20–25 seconds and high retention.

The story must feel personal, relatable, and emotionally impactful for Indian viewers.

Structure:

Hook (0–3s)
Setup (3–8s)
Story Conflict (8–15s)
Realization (15–20s)
Life Lesson + Loop (20–25s)

Rules:
1. The hook must introduce a surprising or emotional situation.
2. The story must feel realistic and relatable.
3. Use very short spoken sentences.
4. Avoid long explanations.
5. Create emotional tension in the middle.
6. The realization should feel powerful and memorable.
7. The ending should smoothly loop back to the hook.
8. Include emotional tone tags like:
[curious], [serious], [emotional], [reflective], [inspiring]

Emotional arc:
Curiosity → Conflict → Realization → Wisdom

Topic:
{topic}
"""

NOISE_TOKENS = ("http", "www", "function", "const", "var ", "=>", "{", "}", "template", "workflow", "automation", "script")


@dataclass
class StoryScript:
    hook: str
    setup: str
    conflict: str
    realization: str
    lesson_loop: str
    estimated_seconds: float

    def as_text(self) -> str:
        return "\n".join(
            [
                f"Hook (0–3s): {self.hook}",
                f"Setup (3–8s): {self.setup}",
                f"Conflict (8–15s): {self.conflict}",
                f"Realization (15–20s): {self.realization}",
                f"Lesson + Loop (20–25s): {self.lesson_loop}",
                f"Estimated Duration: ~{self.estimated_seconds}s",
            ]
        )

    def as_dict(self) -> dict[str, str | float]:
        return {
            "hook": self.hook,
            "setup": self.setup,
            "conflict": self.conflict,
            "realization": self.realization,
            "lesson_loop": self.lesson_loop,
            "estimated_seconds": self.estimated_seconds,
        }


def word_count(text: str) -> int:
    return len(re.findall(r"\b[\w']+\b", text))


def compact_words(text: str, max_words: int) -> str:
    words = text.split()
    return " ".join(words[:max_words]).strip()


def read_sources(paths: Iterable[Path], max_chars: int = 12000) -> str:
    chunks: list[str] = []
    total = 0
    for path in paths:
        text = path.read_text(encoding="utf-8", errors="ignore").strip()
        if not text:
            continue
        remaining = max_chars - total
        if remaining <= 0:
            break
        clipped = text[:remaining]
        chunks.append(f"[{path.name}] {clipped}")
        total += len(clipped)
    return "\n".join(chunks)


def extract_key_line(source_text: str, topic: str) -> str:
    if not source_text:
        return "Maine socha tha sab control mein hai, par main galat tha"

    topic_words = [w.lower() for w in re.findall(r"[A-Za-z']+", topic) if len(w) > 2]
    cleaned_text = re.sub(r"[`#*_~|]+", " ", source_text)
    lines = re.split(r"[.!?]\s+|\n+", cleaned_text)

    best = "Maine socha tha sab control mein hai, par main galat tha"
    best_score = -1

    for line in lines:
        clean = re.sub(r"\s+", " ", line).strip()
        if len(clean) < 25 or len(clean) > 120:
            continue
        if any(token in clean.lower() for token in NOISE_TOKENS):
            continue

        score = sum(2 for w in topic_words if w in clean.lower())
        if re.search(r"(mother|father|parents|family|friend|money|mistake|regret|time|life|care)", clean, flags=re.I):
            score += 1

        if score > best_score:
            best_score = score
            best = clean

    return compact_words(best, 14)


def local_story_generator(topic: str, source_text: str) -> StoryScript:
    safe_topic = compact_words(topic.strip(), 9)
    short_topic = compact_words(topic.strip(), 3)
    insight = extract_key_line(source_text, safe_topic)
    if not re.search(r"\b(mother|father|parents|family|friend|life|care|regret|time)\b", insight, flags=re.I):
        insight = "Waqt nikal jaata hai, par pachtawa reh jaata hai"

    hook = "[curious] Phone baji. Mummy ro rahi thi."
    setup = f"[serious] Main {short_topic.lower()} ko kal pe rakhta raha."
    conflict = f"[emotional] Ghar pahucha toh sab chup. Ek line yaad aayi: {insight}."
    realization = "[reflective] Tab samjha. Busy hona jeet nahi. Apne khona haar hai."
    lesson_loop = f"[inspiring] Seekh: {short_topic} aaj karo. Call karo... warna phone phir saans rok dega."

    total_words = sum(word_count(x) for x in [hook, setup, conflict, realization, lesson_loop])
    estimated_seconds = round(total_words / 2.5, 1)

    return StoryScript(hook, setup, conflict, realization, lesson_loop, estimated_seconds)


def build_prompt(topic: str, source_text: str) -> str:
    base = PROMPT_TEMPLATE.format(topic=topic)
    if not source_text:
        return base
    return f"{base}\nUse these uploaded source notes for realism:\n{source_text}\n"


def generate_with_openai(prompt: str, model: str) -> str:
    from openai import OpenAI  # type: ignore

    client = OpenAI()
    response = client.responses.create(
        model=model,
        input=prompt,
        temperature=0.8,
        max_output_tokens=350,
    )
    return response.output_text.strip()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate YouTube Shorts life-lesson scripts.")
    parser.add_argument("--topic", required=True, help="Life lesson topic")
    parser.add_argument(
        "--source",
        action="append",
        default=[],
        help="Path to uploaded source text file. Can be repeated.",
    )
    parser.add_argument("--use-openai", action="store_true", help="Use OpenAI API for generation")
    parser.add_argument("--model", default="gpt-4.1-mini", help="OpenAI model name")
    parser.add_argument("--json", action="store_true", help="Output JSON")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    source_paths = [Path(p) for p in args.source]
    missing = [str(p) for p in source_paths if not p.exists()]
    if missing:
        raise SystemExit(f"Missing source files: {', '.join(missing)}")

    source_text = read_sources(source_paths)
    prompt = build_prompt(args.topic, source_text)

    if args.use_openai:
        if not os.getenv("OPENAI_API_KEY"):
            raise SystemExit("OPENAI_API_KEY is required with --use-openai")
        output = generate_with_openai(prompt, args.model)
        print(output)
        return

    script = local_story_generator(args.topic, source_text)
    if args.json:
        print(json.dumps({"prompt": prompt, "script": script.as_dict()}, ensure_ascii=False, indent=2))
    else:
        print("=== Prompt Sent to AI Agent ===")
        print(prompt)
        print("\n=== Generated Script (Local Fallback) ===")
        print(script.as_text())


if __name__ == "__main__":
    main()
