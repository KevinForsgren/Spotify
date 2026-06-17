import React from "react";
import {
  Heart,
  Shuffle,
  Download,
  List,
  Clock3,
  Play,
} from "lucide-react";

const songs = [
  {
    id: 1,
    title: "Starfall - Honkai Impact 3rd Ost - Impressions",
    artist: "TIA RAY, HOYO-MiX",
    album: "Starfall (Honkai Impact 3rd Ost - Impressions)",
    date: "Apr 29, 2023",
    duration: "3:11",
    cover:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "my ordinary life (slowed + reverb) - Slowed",
    artist: "чачкалица",
    album: "my ordinary life (slowed + reverb)",
    date: "Apr 16, 2023",
    duration: "4:46",
    cover:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Mary On A Cross",
    artist: "Ghost",
    album: "Seven Inches Of Satanic Panic",
    date: "Apr 16, 2023",
    duration: "4:04",
    cover:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "After Dark",
    artist: "Mr.Kitty",
    album: "Time",
    date: "Apr 10, 2023",
    duration: "3:18",
    cover:
      "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    album: "I Love You.",
    date: "Apr 02, 2023",
    duration: "4:12",
    cover:
      "https://images.unsplash.com/photo-1499415479124-43c32433a620?q=80&w=300&auto=format&fit=crop",
  },
];

export default function PlaylistPage() {
  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-6">
      <div className="rounded-2xl overflow-hidden bg-[#121212] shadow-2xl">
        {/* Header */}
        <div className="bg-linear-to-b from-[#6f3bff] via-[#45248c] to-[#1a1234] px-6 md:px-10 pt-8 pb-12">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
            {/* Playlist Cover */}
            <div className="w-56 h-56 rounded-md bg-linear-to-br from-[#5d22ff] via-[#9c7dff] to-[#d9fff2] flex items-center justify-center shadow-2xl">
              <Heart
                size={90}
                fill="white"
                className="text-white drop-shadow-lg"
              />
            </div>

            {/* Playlist Info */}
            <div className="flex flex-col justify-end">
              <span className="uppercase text-sm font-semibold tracking-wide text-gray-200">
                Playlist
              </span>

              <h1 className="text-5xl md:text-8xl font-extrabold leading-none mt-3">
                Liked Songs
              </h1>

              <div className="flex items-center gap-2 mt-5 text-gray-300 text-sm md:text-base">
                <span className="font-semibold text-white">Gadda</span>
                <span>•</span>
                <span>6 songs, 22 min 27 sec</span>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-linear-to-b from-[#1b1433] to-[#121212] px-6 md:px-10 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-5">
              {/* Play Button */}
              <button className="w-16 h-16 rounded-full bg-[#1ed760] flex items-center justify-center hover:scale-105 transition-transform">
                <Play
                  fill="black"
                  className="text-black ml-1"
                  size={28}
                />
              </button>

              <button className="text-gray-300 hover:text-white transition">
                <Shuffle size={28} />
              </button>

              <button className="text-gray-300 hover:text-white transition">
                <Download size={28} />
              </button>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-lg">List</span>
              <List size={24} />
            </div>
          </div>

          {/* Table Header */}
          <div className="mt-8 overflow-x-auto">
            <div className="min-w-225">
              <div className="grid grid-cols-[60px_3fr_2fr_1.5fr_80px] text-gray-400 text-sm border-b border-white/10 pb-3 px-4">
                <span>#</span>
                <span>Title</span>
                <span>Album</span>
                <span>Date added</span>
                <div className="flex justify-end">
                  <Clock3 size={18} />
                </div>
              </div>

              {/* Songs */}
              <div className="mt-2">
                {songs.map((song, index) => (
                  <div
                    key={song.id}
                    className="grid grid-cols-[60px_3fr_2fr_1.5fr_80px] items-center px-4 py-3 rounded-lg hover:bg-white/10 transition group"
                  >
                    {/* Number */}
                    <div className="text-gray-400 text-lg">
                      {index + 1}
                    </div>

                    {/* Song Info */}
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={song.cover}
                        alt={song.title}
                        className="w-14 h-14 rounded object-cover"
                      />

                      <div className="min-w-0">
                        <h3 className="text-white font-medium truncate">
                          {song.title}
                        </h3>

                        <p className="text-gray-400 text-sm truncate">
                          {song.artist}
                        </p>
                      </div>
                    </div>

                    {/* Album */}
                    <div className="text-gray-400 truncate pr-4">
                      {song.album}
                    </div>

                    {/* Date */}
                    <div className="text-gray-400">
                      {song.date}
                    </div>

                    {/* Duration */}
                    <div className="text-gray-400 text-right">
                      {song.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}