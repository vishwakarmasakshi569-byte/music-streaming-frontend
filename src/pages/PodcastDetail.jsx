import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAudio } from "../context/AudioContext";

export default function PodcastDetail() {
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const [episodes, setEpisodes] = useState([]);
    const { playTrack } = useAudio();

    useEffect(() => {
        setLoading(true);
        fetch(`http://localhost:5000/episodes/${id}`)
            .then(res => res.json())
            .then(data => {
                setEpisodes(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-gray-500">Loading episodes...</p>
                </div>
            </div>
        );
    }

    if (!loading && episodes.length === 0) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <p className="text-gray-500 text-sm">
                    No episodes available 🎧
                </p>
            </div>
        );
    }



    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <h2 className="text-xl font-semibold mb-4">Episodes</h2>

            {episodes.map((ep) => (
                <div
                    key={ep.id}
                    className="mb-4 p-3 border rounded transition hover:shadow-lg hover:-translate-y-1"
                >


                    <button
                        onClick={() =>
                            playTrack(
                                {
                                    title: ep.title,
                                    audioUrl: ep.audio_url,
                                },
                                episodes.map((e) => ({
                                    title: e.title,
                                    audioUrl: e.audio_url,
                                }))
                            )
                        }
                    >
                        ▶ Play
                    </button>
                </div>
            ))}
        </div>
    );


}
