from __future__ import annotations

import json
import os
import shutil
import subprocess
from pathlib import Path

import pytest

JS_DIR = Path(__file__).resolve().parent / "js"
NODE = shutil.which("node")

# A missing node must fail the gate, not silently skip the regression tests
# (a skipped suite looks green). Opt out explicitly with SPRUCEMARKS_ALLOW_NO_NODE=1.
ALLOW_NO_NODE = os.environ.get("SPRUCEMARKS_ALLOW_NO_NODE") == "1"

pytestmark = pytest.mark.skipif(
    NODE is None and ALLOW_NO_NODE,
    reason="node not installed (SPRUCEMARKS_ALLOW_NO_NODE=1)",
)


def test_node_is_available() -> None:
    assert NODE is not None, (
        "node not found on PATH; install Node.js, or set SPRUCEMARKS_ALLOW_NO_NODE=1 "
        "to deliberately skip the background logic tests"
    )


def run(name: str, *args: str) -> dict:
    proc = subprocess.run(
        [NODE, str(JS_DIR / "scenarios.mjs"), name, *args],
        capture_output=True, text=True, encoding="utf-8", timeout=60, check=False,
    )
    assert proc.returncode == 0, proc.stderr
    return json.loads(proc.stdout.strip().splitlines()[-1])


def test_sort_reorders_when_index_digits_concatenate_identically() -> None:
    titles = run("collision")["titles"]
    assert titles == sorted(titles)


@pytest.mark.parametrize(("sorting", "expected"), [("off", ["c", "a", "b"]), ("on", ["a", "b", "c"])])
def test_bookmark_deleted_before_sort_respects_the_folder_setting(sorting: str, expected: list[str]) -> None:
    result = run("addThenDelete", sorting)
    assert result == {"titles": expected, "queue": []}


def test_folder_deleted_before_sort_leaves_no_queue_entry() -> None:
    assert run("folderGone") == {"queue": []}


def test_failed_import_sort_does_not_turn_automatic_sorting_off() -> None:
    assert run("importError") == {"active": False}
