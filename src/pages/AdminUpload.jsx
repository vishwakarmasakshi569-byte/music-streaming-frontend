import React from "react";
import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function AdminUpload() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!title || !artist || !file) {
      alert("All fields required");
      return;
    }

    try {
      setLoading(true);

      // 1️⃣ Upload audio to storage
      const filePath = `audio/${Date.now()}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from("audio-files")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2️⃣ Get public URL
      const { data: urlData } = supabase.storage
        .from("audio-files")
        .getPublicUrl(filePath);

      const audioUrl = urlData.publicUrl;

      // 3️⃣ Save metadata to DB
      const { error: dbError } = await supabase.from("tracks").insert({
        title,
        artist,
        audio_url: audioUrl,
      });

      if (dbError) throw dbError;

      alert("Audio uploaded successfully 🎉");

      // reset form
      setTitle("");
      setArtist("");
      setFile(null);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Upload Panel</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />
      <br /><br />

      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br /><br />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
