import React from "react";
import { Music2, UserPlus, MoreHorizontal, Clock3, List } from "lucide-react";

const songs = [
    {
        id: 1,
        title: "Starfall - Honkai Impact 3rd Ost - Impressions",
        artist: "TIA RAY, HOYO-MiX",
        album: "Starfall (Honkai Impact 3rd Ost - Impressions)",
        date: "Apr 29, 2023",
        duration: "3:11",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "my ordinary life (slowed + reverb) - Slowed",
        artist: "чачкалица",
        album: "my ordinary life (slowed + reverb)",
        date: "Apr 16, 2023",
        duration: "4:46",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "Mary On A Cross",
        artist: "Ghost",
        album: "Seven Inches Of Satanic Panic",
        date: "Apr 16, 2023",
        duration: "4:04",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: 4,
        title: "After Dark",
        artist: "Mr.Kitty",
        album: "Time",
        date: "Apr 10, 2023",
        duration: "3:18",
        cover: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: 5,
        title: "Sweater Weather",
        artist: "The Neighbourhood",
        album: "I Love You.",
        date: "Apr 02, 2023",
        duration: "4:12",
        cover: "https://images.unsplash.com/photo-1499415479124-43c32433a620?q=80&w=300&auto=format&fit=crop",
    },
];

const recommendedSongs = [
    {
        id: 1,
        title: "Fight Back",
        artist: "NEFFEX",
        album: "Fight Back: The Collection",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "Legends Never Die",
        artist: "Against The Current",
        album: "League of Legends",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=300&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "After Dark",
        artist: "Mr.Kitty",
        album: "Time",
        cover: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=300&auto=format&fit=crop",
    },
];

export default function PlaylistView() {
    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-6">
            <div className="rounded-2xl overflow-hidden bg-[#121212] shadow-2xl">
                {/* HEADER */}
                <div className="bg-linear-to-b from-[#5a5a5a] via-[#2d2d2d] to-[#171717] px-6 md:px-10 pt-8 pb-12">
                    <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
                        {/* Playlist Image */}
                        <div className="w-56 h-56 bg-[#222] rounded-md flex items-center justify-center shadow-2xl">
                            <Music2
                                size={90}
                                className="text-gray-500"
                                strokeWidth={1.5}
                            />
                        </div>

                        {/* Playlist Info */}
                        <div className="flex flex-col justify-end">
                            <span className="uppercase text-sm font-semibold tracking-wide text-gray-300">
                                Public Playlist
                            </span>

                            <h1 className="text-5xl md:text-8xl font-extrabold leading-none mt-4">
                                My Playlist #3
                            </h1>

                            <div className="flex items-center gap-2 mt-5 text-white">
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                    <span className="text-sm">+</span>
                                </div>

                                <span className="font-semibold text-lg">
                                    Gadda
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CONTENT */}
                <div className="bg-linear-to-b from-[#171717] to-black px-6 md:px-10 py-8">
                    {/* Top Actions */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6 text-gray-300">
                            <button className="hover:text-white transition">
                                <UserPlus size={34} strokeWidth={1.5} />
                            </button>

                            <button className="hover:text-white transition">
                                <MoreHorizontal size={34} strokeWidth={1.5} />
                            </button>
                        </div>

                        <div className="flex items-center gap-2 text-gray-300">
                            <span className="text-lg">List</span>
                            <List size={24} />
                        </div>
                    </div>

                    {/* Table Header */}
                    <div className="my-8 overflow-x-auto">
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

                    {/* Recommended Header */}
                    <div className="flex items-start justify-between flex-wrap gap-4">
                        <div>
                            <h2 className="text-4xl font-bold">Recommended</h2>

                            <p className="text-gray-400 mt-2 text-lg">
                                Based on your listening
                            </p>
                        </div>

                        <button className="text-white font-semibold text-xl hover:underline">
                            Find more
                        </button>
                    </div>

                    {/* Recommended Songs */}
                    <div className="mt-10 space-y-5">
                        {recommendedSongs.map((song) => (
                            <div
                                key={song.id}
                                className="flex items-center justify-between gap-4 p-3 rounded-xl hover:bg-white/5 transition"
                            >
                                {/* Song Info */}
                                <div className="flex items-center gap-4 min-w-0">
                                    <img
                                        src={song.cover}
                                        alt={song.title}
                                        className="w-16 h-16 rounded object-cover"
                                    />

                                    <div className="min-w-0">
                                        <h3 className="text-2xl font-semibold truncate">
                                            {song.title}
                                        </h3>

                                        <p className="text-gray-400 text-lg truncate">
                                            {song.artist}
                                        </p>
                                    </div>
                                </div>

                                {/* Album */}
                                <div className="hidden md:block text-gray-400 text-lg">
                                    {song.album}
                                </div>

                                {/* Add Button */}
                                <button className="border border-gray-500 hover:border-white px-6 py-2 rounded-full font-semibold transition">
                                    Add
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
