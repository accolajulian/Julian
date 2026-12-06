"use client";

import { upload } from "@vercel/blob/client";
import { useRef, useState } from "react";

const MAX_BYTES = 50 * 1024 * 1024;

/**
 * "Your song": paste a link (Untitled, Dropbox, Drive, SoundCloud…) or upload an
 * audio file. Either way the field's value ends up as a link: an uploaded file is
 * sent to Vercel Blob and its URL becomes the value, so the inquiry email always
 * carries something you can click.
 */
export function SongField({
  id,
  name,
  value,
  placeholder,
  invalid,
  describedBy,
  uploadsEnabled,
  onChange,
  onBlur,
}: {
  id: string;
  name: string;
  value: string;
  placeholder?: string;
  invalid: boolean;
  describedBy?: string;
  uploadsEnabled: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setUploadError(null);
    if (file.size > MAX_BYTES) {
      setUploadError("That file is over 50 MB. Please paste a link instead.");
      return;
    }
    if (file.type && !file.type.startsWith("audio/")) {
      setUploadError("Please choose an audio file, like an MP3 or WAV.");
      return;
    }
    const safe = file.name.replace(/[^\w.\- ]+/g, "").replace(/\s+/g, "-").slice(-80) || "song";
    setProgress(0);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const blob = await upload(`songs/${safe}`, file, {
        access: "public",
        handleUploadUrl: "/api/song-upload",
        multipart: file.size > 8 * 1024 * 1024,
        abortSignal: controller.signal,
        onUploadProgress: ({ percentage }) => setProgress(Math.round(percentage)),
      });
      setFileName(file.name);
      onChange(blob.url);
    } catch {
      if (!controller.signal.aborted) {
        setUploadError("The upload didn’t go through. Please try again or paste a link instead.");
      }
    } finally {
      abortRef.current = null;
      setProgress(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function clearFile() {
    setFileName(null);
    onChange("");
  }

  const uploading = progress !== null;

  return (
    <div className="song-field">
      {fileName ? (
        <div className="song-field__file">
          <span className="song-field__check" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="song-field__name">{fileName}</span>
          <button type="button" className="song-field__remove" onClick={clearFile}>
            Remove
          </button>
          <input type="hidden" id={id} name={name} value={value} />
        </div>
      ) : (
        <div className="song-field__row">
          <input
            id={id}
            name={name}
            type="text"
            inputMode="url"
            value={value}
            placeholder={placeholder}
            maxLength={1000}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            disabled={uploading}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
          />
          {uploadsEnabled ? (
            <>
              <span className="song-field__or" aria-hidden="true">
                or
              </span>
              {uploading ? (
                <button type="button" className="song-field__upload" onClick={() => abortRef.current?.abort()}>
                  Cancel upload · {progress}%
                </button>
              ) : (
                <button type="button" className="song-field__upload" onClick={() => fileRef.current?.click()}>
                  Upload file
                </button>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="audio/*,.mp3,.wav,.m4a,.aac,.flac,.aiff,.aif"
                className="visually-hidden"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(e) => onFile(e.target.files?.[0])}
              />
            </>
          ) : null}
        </div>
      )}
      {uploading ? (
        <div className="song-field__bar" role="progressbar" aria-valuenow={progress ?? 0} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${progress}%` }} />
        </div>
      ) : null}
      {uploadError ? (
        <p className="field__error" role="alert">
          {uploadError}
        </p>
      ) : null}
    </div>
  );
}
