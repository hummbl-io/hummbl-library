"""Smoke test for version import."""

import hummbl_library


def test_version_is_string():
    assert isinstance(hummbl_library.__version__, str)


def test_version_not_empty():
    assert hummbl_library.__version__ != ""
