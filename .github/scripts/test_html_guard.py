#!/usr/bin/env python3
"""اختبار وحدات لحارس HTML — بيثبت إن الثقب اللي كان في ٢١ ديسمبر ٢٠٢٦ اتقفل.

الثقب: convert_charrefs=True كان بيفك &lt; لـ< قبل الـregex، فشرط الوسوم
المهرّبة (TPL) كان ميت — صفحة فيها <pre>&lt;script&gt;</pre> كانت بتعدّي.
"""
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib.util

_spec = importlib.util.spec_from_file_location(
    "html_guard", os.path.join(os.path.dirname(os.path.abspath(__file__)), "html-guard.py"))
html_guard = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(html_guard)


def _hits(html):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "t.html")
        with open(p, "w", encoding="utf-8") as f:
            f.write(html)
        return html_guard.check(p)


class HtmlGuardTest(unittest.TestCase):
    def test_escaped_script_tag_is_caught(self):
        """وسم مهرّب ظاهر للمستخدم لازم يفشل الحارس."""
        hits = _hits("<!doctype html><html><body>"
                     "<pre>&lt;script&gt;alert(1)&lt;/script&gt;</pre></body></html>")
        self.assertTrue(hits, "الحارس عدّى وسم مهرّب — الثقب رجع")
        self.assertEqual(hits[0][0], "template")

    def test_escaped_div_tag_is_caught(self):
        hits = _hits("<!doctype html><html><body><p>&lt;div class=\"x\"&gt;</p></body></html>")
        self.assertTrue(hits)

    def test_visible_js_code_is_caught(self):
        hits = _hits("<!doctype html><html><body><p>function(){document.body}</p></body></html>")
        self.assertTrue(hits)
        self.assertEqual(hits[0][0], "code")

    def test_clean_page_passes(self):
        hits = _hits("<!doctype html><html><body><h1>جنة القرءان</h1>"
                     "<p>نص عادي &amp; رموز آمنة</p></body></html>")
        self.assertEqual(hits, [])

    def test_code_inside_script_is_ignored(self):
        hits = _hits("<!doctype html><html><body><script>var x=1;function(){}</script>"
                     "<p>نص</p></body></html>")
        self.assertEqual(hits, [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
