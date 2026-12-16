#!/usr/bin/env python3
"""Print and verify both public CV pages from a previously built static site."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread

LANGUAGES = ("fr", "en")
NAME = "Noah David"
CSP = (
    "default-src 'none'; style-src 'self' 'unsafe-inline'; "
    "font-src 'self' data:; img-src 'self' data:; form-action 'none'; base-uri 'none'"
)


class LocalPrintHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        target = Path(self.translate_path(self.path)).resolve()
        root = Path(self.directory)
        if not target.is_relative_to(root):
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None

    def end_headers(self):
        self.send_header("Content-Security-Policy", CSP)
        super().end_headers()

    def log_message(self, format, *args):
        pass


def command(arguments):
    result = subprocess.run(arguments, capture_output=True, text=True, timeout=30)
    if result.returncode:
        last_lines = "\n".join(result.stderr.strip().splitlines()[-4:])
        raise RuntimeError(f"{Path(arguments[0]).name} a échoué.\n{last_lines}")
    return result.stdout


def verify_pdf(pdf, browser_url):
    information = command(["pdfinfo", str(pdf)])
    title = re.search(r"^Title:\s*(.+)", information, re.MULTILINE)
    pages = re.search(r"^Pages:\s*(\d+)", information, re.MULTILINE)
    if title is None or NAME.casefold() not in title.group(1).casefold():
        raise ValueError(f"Titre PDF sans le nom {NAME!r} dans {pdf.name}.")
    if pages is None or int(pages.group(1)) < 1:
        raise ValueError(f"Aucune page PDF détectée dans {pdf.name}.")
    page_count = int(pages.group(1))
    sizes = command(["pdfinfo", "-f", "1", "-l", str(page_count), str(pdf)])
    dimensions = re.findall(r"^Page\s+\d+\s+size:\s+(\S+) x (\S+) pts", sizes, re.MULTILINE)
    if len(dimensions) != page_count or any(
        abs(float(width) - 595.28) > 1.5 or abs(float(height) - 841.89) > 1.5
        for width, height in dimensions
    ):
        raise ValueError(f"Le format A4 portrait est requis sur toutes les pages de {pdf.name}.")

    extracted = command(["pdftotext", "-layout", str(pdf), "-"])
    if NAME.casefold() not in " ".join(extracted.split()).casefold():
        raise ValueError(f"Le nom {NAME!r} doit être présent dans le texte sélectionnable de {pdf.name}.")
    annotations = command(["pdfinfo", "-url", str(pdf)])
    if browser_url in extracted or re.search(r"(?:127\.0\.0\.1|localhost)(?=[:/\s])", annotations):
        raise ValueError(f"Adresse du serveur local dans {pdf.name}. Utiliser des liens publics absolus dans le CV imprimé.")
    return title.group(1), page_count


def print_cvs(dist, temp, chrome):
    handler = partial(LocalPrintHandler, directory=dist)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        browser_url = f"http://127.0.0.1:{server.server_port}"
        printer = Thread(target=server.serve_forever, daemon=True)
        printer.start()
        outputs = []
        try:
            for lang in LANGUAGES:
                pdf = temp / f"cv_noah_david_{lang}.pdf"
                profile = temp / f"{lang}-profile"
                command([
                    chrome,
                    "--headless",
                    "--no-first-run",
                    "--no-default-browser-check",
                    "--disable-background-networking",
                    "--disable-component-update",
                    "--disable-sync",
                    "--no-proxy-server",
                    "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
                    "--lang=" + ("fr-FR" if lang == "fr" else "en-US"),
                    f"--user-data-dir={profile}",
                    "--no-pdf-header-footer",
                    f"--print-to-pdf={pdf}",
                    f"{browser_url}/{lang}/cv/",
                ])
                title, pages = verify_pdf(pdf, browser_url)
                outputs.append((pdf, title, pages))
        finally:
            server.shutdown()
            printer.join()
    return outputs


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dist", type=Path, default=Path("dist"))
    parser.add_argument("--output-dir", type=Path, required=True, help="Dossier explicite pour les deux PDF.")
    parser.add_argument("--chrome", default=os.environ.get("CHROME") or shutil.which("google-chrome") or shutil.which("chromium"))
    args = parser.parse_args()
    if not args.chrome:
        parser.error("Google Chrome ou Chromium est requis. Utiliser --chrome pour préciser son chemin.")
    for tool in ("pdfinfo", "pdftotext"):
        if not shutil.which(tool):
            parser.error(f"{tool} est requis pour la vérification des PDF.")

    dist = args.dist.resolve()
    out = args.output_dir.resolve()
    for lang in LANGUAGES:
        cv = (dist / lang / "cv" / "index.html").resolve()
        if not cv.is_relative_to(dist) or not cv.is_file():
            parser.error(f"Page du build introuvable : {cv}. Lancer le build du site d’abord.")

    with TemporaryDirectory(prefix="portfolio-cv-print-") as directory:
        outputs = print_cvs(dist, Path(directory), args.chrome)
        out.mkdir(parents=True, exist_ok=True)
        with TemporaryDirectory(prefix=".cv-pdf-", dir=out) as staging:
            for pdf, _, _ in outputs:
                shutil.copyfile(pdf, Path(staging) / pdf.name)
            for pdf, title, pages in outputs:
                destination = out / pdf.name
                (Path(staging) / pdf.name).replace(destination)
                print(f"{destination} · {pages} page(s) A4 · {title}")


if __name__ == "__main__":
    try:
        main()
    except (OSError, RuntimeError, ValueError, subprocess.TimeoutExpired) as error:
        raise SystemExit(str(error))
