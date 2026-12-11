#!/usr/bin/env python3
"""Regenerate the downloadable CV artifacts from the canonical Markdown CV.

The canonical CV header carries an email address and a phone number. AGENTS.md
forbids personal contact info in this repository, and the published gh-pages
branch is git history too, so both values are stripped before the document is
generated. The sanitized CV keeps the name, title, location, work
authorization, LinkedIn and GitHub.

The pipeline is: sanitize, export to DOCX with the career repo's export_cv.py,
convert to PDF with LibreOffice, then read the PDF back with pdftotext and
check that the words survived and that no contact info leaked.

Usage:
    python scripts/build-cv-artifacts.py --repo <career-repo> [--source cv/Carlos_Gomez_Data_Engineer_CV_2026-12.md]
"""

from __future__ import annotations

import argparse
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
PHONE = re.compile(r"\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}")
DOCX_NAME = "Carlos_Gomez_Data_Engineer_CV.docx"
PDF_NAME = "Carlos_Gomez_Data_Engineer_CV.pdf"
SOFFICE_CANDIDATES = (
    r"C:\Program Files\LibreOffice\program\soffice.exe",
    r"C:\Program Files (x86)\LibreOffice\program\soffice.exe",
)
PDFTOTEXT_CANDIDATES = (
    r"C:\Program Files\MiKTeX\miktex\bin\x64\pdftotext.exe",
    r"C:\Program Files\poppler\Library\bin\pdftotext.exe",
    r"C:\Program Files\poppler\bin\pdftotext.exe",
)


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def sanitize(text: str) -> str:
    """Drop the email address and the phone number from the contact line."""
    lines = text.splitlines()
    for index, line in enumerate(lines):
        if not (EMAIL.search(line) or PHONE.search(line)):
            continue
        parts = [part.strip() for part in line.split("·")]
        kept = [
            part
            for part in parts
            if part and not EMAIL.search(part) and not PHONE.search(part)
        ]
        lines[index] = " · ".join(kept)
    return "\n".join(lines)


def find_soffice() -> str:
    found = shutil.which("soffice")
    if found:
        return found
    for candidate in SOFFICE_CANDIDATES:
        if Path(candidate).exists():
            return candidate
    fail("LibreOffice was not found. Install it or put soffice on the PATH.")


def find_pdftotext() -> str:
    found = shutil.which("pdftotext")
    if found:
        return found
    for candidate in PDFTOTEXT_CANDIDATES:
        if Path(candidate).exists():
            # The career repo's export_cv.py resolves pdftotext with shutil.which,
            # so the folder has to be on the PATH of the child process too.
            folder = str(Path(candidate).parent)
            os.environ["PATH"] = folder + os.pathsep + os.environ.get("PATH", "")
            return candidate
    fail("pdftotext was not found. Install poppler or put it on the PATH.")


def run(command: list[str], cwd: Path | None = None) -> str:
    result = subprocess.run(
        command,
        cwd=str(cwd) if cwd else None,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if result.returncode != 0:
        fail(f"command failed: {' '.join(command)}\n{result.stdout}\n{result.stderr}")
    return result.stdout


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, help="path to the career repo")
    parser.add_argument(
        "--source",
        default="cv/Carlos_Gomez_Data_Engineer_CV_2026-12.md",
        help="path of the canonical CV inside the career repo",
    )
    parser.add_argument(
        "--out",
        default="public",
        help="folder of this repo where the artifacts are written",
    )
    args = parser.parse_args()

    repo = Path(args.repo).resolve()
    source = repo / args.source
    exporter = repo / "tools" / "export_cv.py"
    if not source.exists():
        fail(f"the canonical CV was not found: {source}")
    if not exporter.exists():
        fail(f"export_cv.py was not found: {exporter}")

    out_dir = (Path(__file__).resolve().parent.parent / args.out).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    soffice = find_soffice()
    pdftotext = find_pdftotext()

    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        sanitized = work / source.name
        sanitized.write_text(sanitize(source.read_text(encoding="utf-8")), encoding="utf-8")

        if EMAIL.search(sanitized.read_text(encoding="utf-8")) or PHONE.search(
            sanitized.read_text(encoding="utf-8")
        ):
            fail("the sanitized CV still contains contact information")

        docx = work / DOCX_NAME
        run(
            [
                sys.executable,
                str(exporter),
                "docx",
                str(sanitized),
                "--out",
                str(docx),
            ],
            cwd=repo,
        )

        run([soffice, "--headless", "--convert-to", "pdf", "--outdir", str(work), str(docx)])
        pdf = work / PDF_NAME
        if not pdf.exists():
            fail(f"LibreOffice did not produce {pdf}")

        verification = run(
            [
                sys.executable,
                str(exporter),
                "verify",
                str(pdf),
                "--source",
                str(sanitized),
            ],
            cwd=repo,
        )
        if "SAME WORDS IN THE SAME ORDER" not in verification:
            fail(f"the PDF does not match the source:\n{verification}")
        print("PDF text matches the source: SAME WORDS IN THE SAME ORDER")

        pdf_text = run([pdftotext, "-q", str(pdf), "-"])
        if EMAIL.search(pdf_text) or PHONE.search(pdf_text):
            fail("the PDF contains contact information")

        with zipfile.ZipFile(docx) as archive:
            document = archive.read("word/document.xml").decode("utf-8", errors="replace")
        if EMAIL.search(document) or PHONE.search(document):
            fail("the DOCX contains contact information")

        shutil.copyfile(docx, out_dir / DOCX_NAME)
        shutil.copyfile(pdf, out_dir / PDF_NAME)

    print(f"wrote {out_dir / DOCX_NAME}")
    print(f"wrote {out_dir / PDF_NAME}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
