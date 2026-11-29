"""Fetch and deduplicate tool candidates from RSS/Atom feeds and local inbox."""

from __future__ import annotations

import html
import re
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from .config import BLOCKED_KEYWORDS

USER_AGENT = "GamerHubVN-Agent/1.0 (+https://github.com/gamerhub-vn)"
HTML_TAG_RE = re.compile(r"<[^>]+>")
WHITESPACE_RE = re.compile(r"\s+")


@dataclass(frozen=True)
class CandidateItem:
    title: str
    url: str
    summary: str
    source: str
    published: str = ""


def strip_html(raw: str) -> str:
    """Remove HTML tags and collapse whitespace into clean plain text."""
    unescaped = html.unescape(raw or "")
    cleaned = HTML_TAG_RE.sub(" ", unescaped)
    return WHITESPACE_RE.sub(" ", cleaned).strip()


def normalize_url(url: str) -> str:
    """Normalize URL for reliable duplicate detection."""
    parsed = urllib.parse.urlsplit(url.strip())
    host = parsed.netloc.lower()
    if host.startswith("www."):
        host = host[4:]
    path = parsed.path.rstrip("/")
    return f"{host}{path}"


def is_safe_candidate(title: str, summary: str, url: str) -> bool:
    """Reject cracks, cheats, malware-prone keywords, or invalid URLs."""
    if not url.startswith(("http://", "https://")):
        return False
    combined = f"{title} {summary} {url}".lower()
    return not any(kw in combined for kw in BLOCKED_KEYWORDS)


def _local_name(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


def parse_feed_xml(xml_text: str, source_name: str) -> list[CandidateItem]:
    """Parse RSS 2.0 or Atom XML feeds using Python stdlib."""
    root = ET.fromstring(xml_text)
    root_name = _local_name(root.tag).lower()
    items: list[CandidateItem] = []

    if root_name == "rss":
        for node in root.findall("./channel/item"):
            title = strip_html(node.findtext("title") or "")
            link = (node.findtext("link") or "").strip()
            desc = strip_html(node.findtext("description") or "")[:400]
            pub = (node.findtext("pubDate") or "").strip()
            if title and link and is_safe_candidate(title, desc, link):
                items.append(CandidateItem(title, link, desc, source_name, pub))
        return items

    if root_name == "feed":
        for entry in root:
            if _local_name(entry.tag).lower() != "entry":
                continue
            title = ""
            link = ""
            summary = ""
            published = ""
            for child in entry:
                cname = _local_name(child.tag).lower()
                if cname == "title":
                    title = strip_html(child.text or "")
                elif cname == "link":
                    rel = child.attrib.get("rel", "alternate")
                    href = (child.attrib.get("href") or "").strip()
                    if href and (not link or rel == "alternate"):
                        link = href
                elif cname in ("summary", "content"):
                    if not summary and child.text:
                        summary = strip_html(child.text)[:400]
                elif cname in ("updated", "published") and not published:
                    published = (child.text or "").strip()
            if title and link and is_safe_candidate(title, summary, link):
                items.append(CandidateItem(title, link, summary, source_name, published))
    return items


def fetch_url_text(url: str, timeout: int = 12) -> str:
    """Download feed XML politely with timeout and custom User-Agent."""
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
        charset = resp.headers.get_content_charset() or "utf-8"
        return raw.decode(charset, errors="replace")


def load_inbox_candidates(path: Path) -> list[CandidateItem]:
    """Read optional manual URLs/notes from agent/inbox_urls.txt (one per line: url | note)."""
    if not path.exists():
        return []
    candidates: list[CandidateItem] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        if "|" in stripped:
            url_part, note_part = stripped.split("|", 1)
        else:
            url_part, note_part = stripped, "Đề xuất thủ công từ inbox_urls.txt"
        url = url_part.strip()
        note = note_part.strip()
        if is_safe_candidate(note, note, url):
            candidates.append(
                CandidateItem(
                    title=urllib.parse.urlsplit(url).netloc or url,
                    url=url,
                    summary=note,
                    source="Manual Inbox",
                )
            )
    return candidates


def collect_candidates(
    feeds: Iterable[dict[str, str]],
    existing_urls: Iterable[str],
    inbox_path: Path | None = None,
    max_per_feed: int = 4,
) -> tuple[list[CandidateItem], list[str]]:
    """Collect deduplicated safe candidates across feeds + optional inbox file."""
    seen = {normalize_url(u) for u in existing_urls if u}
    collected: list[CandidateItem] = []
    errors: list[str] = []

    if inbox_path is not None:
        for item in load_inbox_candidates(inbox_path):
            key = normalize_url(item.url)
            if key not in seen:
                seen.add(key)
                collected.append(item)

    for feed in feeds:
        name = feed["name"]
        url = feed["url"]
        try:
            xml_text = fetch_url_text(url)
            parsed = parse_feed_xml(xml_text, name)
        except (urllib.error.URLError, TimeoutError, ET.ParseError, ValueError) as exc:
            errors.append(f"{name}: {exc}")
            continue

        added_here = 0
        for item in parsed:
            key = normalize_url(item.url)
            if key in seen:
                continue
            seen.add(key)
            collected.append(item)
            added_here += 1
            if added_here >= max_per_feed:
                break

    return collected, errors
