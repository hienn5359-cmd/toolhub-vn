"""Automated tests for GamerHub VN seed data, feed parser, curation, and merge pipeline."""

from __future__ import annotations

import json
import shutil
import tempfile
import unittest
from pathlib import Path

from agent.config import PRICING_LABELS, TOOLS_JSON_PATH, VALID_CATEGORIES
from agent.curator import curate_candidates, save_curation_outputs
from agent.merge_tools import merge_pending
from agent.sources import collect_candidates, is_safe_candidate, normalize_url, parse_feed_xml

SAMPLE_RSS = """<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Test Feed</title>
    <item>
      <title>Lossless &lt;b&gt;Scaling&lt;/b&gt; Update</title>
      <link>https://example.com/lossless-scaling</link>
      <description>&lt;p&gt;Frame generation tool for games.&lt;/p&gt;</description>
      <pubDate>Sun, 29 Nov 2026 00:00:00 GMT</pubDate>
    </item>
    <item>
      <title>Free Game Crack Keygen</title>
      <link>https://evil.example.com/crack</link>
      <description>Download crack here</description>
    </item>
  </channel>
</rss>
"""

SAMPLE_ATOM = """<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>GitHub Releases</title>
  <entry>
    <title>Sunshine v1.0</title>
    <link rel="alternate" href="https://github.com/LizardByte/Sunshine/releases/tag/v1.0" />
    <summary>Low latency game streaming host.</summary>
    <updated>2026-11-29T00:00:00Z</updated>
  </entry>
</feed>
"""


class TestGamerHubPipeline(unittest.TestCase):
    def test_seed_catalog_schema_and_safety(self) -> None:
        catalog = json.loads(TOOLS_JSON_PATH.read_text(encoding="utf-8"))
        tools = catalog["tools"]
        self.assertGreaterEqual(len(tools), 15)

        seen_ids = set()
        seen_urls = set()
        for tool in tools:
            self.assertNotIn(tool["id"], seen_ids)
            seen_ids.add(tool["id"])

            norm = normalize_url(tool["url"])
            self.assertNotIn(norm, seen_urls)
            seen_urls.add(norm)

            self.assertIn(tool["category"], VALID_CATEGORIES)
            self.assertIn(tool["pricing"], PRICING_LABELS)
            self.assertTrue(tool["url"].startswith("https://"))
            self.assertTrue(is_safe_candidate(tool["name"], tool["tagline"], tool["url"]))
            self.assertGreaterEqual(len(tool["guide_steps"]), 3)
            self.assertGreaterEqual(len(tool["pros"]), 1)

    def test_rss_and_atom_parsing_filters_unsafe(self) -> None:
        rss_items = parse_feed_xml(SAMPLE_RSS, "TestRSS")
        self.assertEqual(len(rss_items), 1)
        self.assertEqual(rss_items[0].title, "Lossless Scaling Update")
        self.assertEqual(rss_items[0].summary, "Frame generation tool for games.")

        atom_items = parse_feed_xml(SAMPLE_ATOM, "TestAtom")
        self.assertEqual(len(atom_items), 1)
        self.assertEqual(atom_items[0].title, "Sunshine v1.0")
        self.assertIn("github.com/LizardByte/Sunshine", atom_items[0].url)

    def test_collect_candidates_deduplicates_and_reads_inbox(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            inbox = Path(tmp) / "inbox_urls.txt"
            inbox.write_text(
                "# comment\n"
                "https://obsproject.com/ | Duplicate existing\n"
                "https://github.com/LizardByte/Sunshine | Game streaming host\n"
                "https://bad.example.com/aimbot | Aimbot cheat\n",
                encoding="utf-8",
            )
            items, errors = collect_candidates(
                feeds=[],
                existing_urls=["https://www.obsproject.com"],
                inbox_path=inbox,
            )
            self.assertEqual(errors, [])
            self.assertEqual(len(items), 1)
            self.assertEqual(items[0].url, "https://github.com/LizardByte/Sunshine")

    def test_demo_curation_and_merge_end_to_end(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            tools_json = tmp_dir / "tools.json"
            pending_json = tmp_dir / "pending_tools.json"
            tools_js = tmp_dir / "tools-data.js"
            sitemap = tmp_dir / "sitemap.xml"
            drafts_md = tmp_dir / "social_drafts.md"

            shutil.copy2(TOOLS_JSON_PATH, tools_json)
            pending_json.write_text('{"generated_at": "", "items": []}', encoding="utf-8")

            catalog = json.loads(tools_json.read_text(encoding="utf-8"))
            # Ensure demo fixture IDs are absent in temp catalog regardless of real catalog state
            catalog["tools"] = [
                t for t in catalog["tools"]
                if t.get("id") not in {"discord-krisp-guide", "borderless-gaming"}
            ]
            tools_json.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding="utf-8")
            initial_count = len(catalog["tools"])

            result = curate_candidates([], existing_tools=catalog["tools"], demo=True)
            self.assertGreaterEqual(len(result["approved_tools"]), 2)
            self.assertTrue(result["facebook_post"])
            self.assertGreaterEqual(len(result["tiktok_scripts"]), 2)

            added = save_curation_outputs(result, pending_json, drafts_md)
            self.assertEqual(added, len(result["approved_tools"]))
            self.assertIn("Facebook Group", drafts_md.read_text(encoding="utf-8"))

            merged = merge_pending(
                tools_json_path=tools_json,
                pending_json_path=pending_json,
                tools_data_js_path=tools_js,
                sitemap_path=sitemap,
                site_url="https://gamerhub-vn.pages.dev",
            )
            self.assertEqual(merged, added)

            updated_catalog = json.loads(tools_json.read_text(encoding="utf-8"))
            self.assertEqual(len(updated_catalog["tools"]), initial_count + added)
            self.assertEqual(json.loads(pending_json.read_text(encoding="utf-8"))["items"], [])
            self.assertIn("window.GAMERHUB_DATA =", tools_js.read_text(encoding="utf-8"))
            self.assertIn("https://gamerhub-vn.pages.dev/?tool=obs-studio", sitemap.read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
