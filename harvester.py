#!/usr/bin/env python3
"""
Local Harvester Script (Python 3.11)
Scans directories for .mp3, .wav, and .flac audio files.
Extracts metadata (title, artist, ISRC, ISWC) and computes SHA-256 hash of the first 5MB.
Outputs JSON formatted objects for each file with status flagging ('GREEN' vs 'PENDING').
"""

import hashlib
import json
import os
import sys

try:
    import mutagen
except ImportError:
    mutagen = None


def calculate_hash(file_path: str, max_bytes: int = 5 * 1024 * 1024) -> str:
    """Calculates the SHA-256 hash of the first 5MB of a file."""
    sha256 = hashlib.sha256()
    try:
        with open(file_path, "rb") as f:
            chunk = f.read(max_bytes)
            sha256.update(chunk)
        return sha256.hexdigest()
    except Exception as e:
        return f"HASH_ERROR: {str(e)}"


def get_tag_value(tags, keys) -> str:
    """Helper function to extract string values from mutagen tag structures."""
    if not tags:
        return ""
    for k in keys:
        # Direct key lookup
        if k in tags:
            val = tags[k]
            if isinstance(val, list) and len(val) > 0:
                return str(val[0]).strip()
            elif hasattr(val, "text") and val.text:
                return str(val.text[0]).strip()
            elif val:
                return str(val).strip()

        # Case-insensitive lookup
        if hasattr(tags, "keys"):
            for tag_key in tags.keys():
                if str(tag_key).lower() == k.lower():
                    val = tags[tag_key]
                    if isinstance(val, list) and len(val) > 0:
                        return str(val[0]).strip()
                    elif hasattr(val, "text") and val.text:
                        return str(val.text[0]).strip()
                    elif val:
                        return str(val).strip()
    return ""


def extract_metadata(file_path: str) -> dict:
    """Extracts title, artist, isrc, and iswc metadata using mutagen."""
    metadata = {
        "title": "",
        "artist": "",
        "isrc": "",
        "iswc": ""
    }

    if mutagen is None:
        return metadata

    try:
        audio = mutagen.File(file_path)
        if audio is not None and hasattr(audio, "tags") and audio.tags:
            tags = audio.tags
            metadata["title"] = get_tag_value(tags, ["title", "TIT2", "TITLE"])
            metadata["artist"] = get_tag_value(tags, ["artist", "TPE1", "ARTIST"])
            metadata["isrc"] = get_tag_value(tags, ["isrc", "TSRC", "ISRC"])
            metadata["iswc"] = get_tag_value(tags, ["iswc", "TXXX:ISWC", "ISWC"])
    except Exception:
        pass

    return metadata


def scan_folder(folder_path: str) -> list[dict]:
    """Walks directory for .mp3/.wav/.flac files and prints JSON object for each."""
    valid_extensions = (".mp3", ".wav", ".flac")
    processed_records = []

    if not os.path.exists(folder_path) or not os.path.isdir(folder_path):
        print(f"Error: Directory '{folder_path}' does not exist or is not a valid folder.", file=sys.stderr)
        return processed_records

    for root, _, files in os.walk(folder_path):
        for filename in files:
            if filename.lower().endswith(valid_extensions):
                file_path = os.path.join(root, filename)
                file_hash = calculate_hash(file_path)
                meta = extract_metadata(file_path)

                # Status is 'GREEN' if no ISRC and no ISWC, else 'PENDING'
                has_codes = bool(meta["isrc"] or meta["iswc"])
                status = "PENDING" if has_codes else "GREEN"

                record = {
                    "path": file_path,
                    "hash": file_hash,
                    "status": status,
                    "title": meta["title"],
                    "artist": meta["artist"],
                    "isrc": meta["isrc"],
                    "iswc": meta["iswc"]
                }
                processed_records.append(record)
                print(json.dumps(record, indent=2))

    return processed_records


def main():
    """Entry point. Scans a specified folder or runs a mock demonstration on 3 dummy files."""
    if len(sys.argv) > 1 and os.path.exists(sys.argv[1]):
        folder_to_scan = sys.argv[1]
        scan_folder(folder_to_scan)
    else:
        # Mock demonstration with 3 dummy files
        print("--- Running Mock Scan Demonstration (3 Dummy Files) ---")
        
        dummy_files = [
            {
                "path": "/mock_audio/01_midnight_echoes.mp3",
                "mock_bytes": b"MP3_MOCK_HEADER_DATA_5MB_SAMPLE" * 160000,
                "title": "Midnight Echoes",
                "artist": "Luna Eclipse",
                "isrc": "",
                "iswc": ""
            },
            {
                "path": "/mock_audio/02_neon_horizon.flac",
                "mock_bytes": b"FLAC_MOCK_HEADER_DATA_5MB_SAMPLE" * 160000,
                "title": "Neon Horizon",
                "artist": "Synthwave Collective",
                "isrc": "USX9Y2600001",
                "iswc": ""
            },
            {
                "path": "/mock_audio/03_acoustic_drift.wav",
                "mock_bytes": b"WAV_MOCK_HEADER_DATA_5MB_SAMPLE" * 160000,
                "title": "Acoustic Drift",
                "artist": "Solar Trio",
                "isrc": "GBAYE0601234",
                "iswc": "T-034524681-1"
            }
        ]

        for dummy in dummy_files:
            # Hash first 5MB
            sha256 = hashlib.sha256()
            sha256.update(dummy["mock_bytes"][:5 * 1024 * 1024])
            file_hash = sha256.hexdigest()

            isrc = dummy["isrc"]
            iswc = dummy["iswc"]
            has_codes = bool(isrc or iswc)
            status = "PENDING" if has_codes else "GREEN"

            record = {
                "path": dummy["path"],
                "hash": file_hash,
                "status": status,
                "title": dummy["title"],
                "artist": dummy["artist"],
                "isrc": isrc,
                "iswc": iswc
            }
            print(json.dumps(record, indent=2))


if __name__ == "__main__":
    main()
