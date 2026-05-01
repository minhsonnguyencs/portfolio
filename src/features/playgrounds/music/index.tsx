// import React from 'react';
//
// const Music = () => {
//     return (
//         <>
//             <meta charSet="UTF-8" />
//             <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//             <title>Vintage Music Player</title>
//             <style
//                 dangerouslySetInnerHTML={{
//                     __html:
//                         "\n        * {\n            margin: 0;\n            padding: 0;\n            box-sizing: border-box;\n        }\n        \n        body {\n            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n            background: linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 100%);\n            color: #f5f5f5;\n            min-height: 100vh;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            padding: 20px;\n        }\n        \n        .container {\n            width: 100%;\n            max-width: 1200px;\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n        }\n        \n        .header {\n            text-align: center;\n            margin-bottom: 40px;\n        }\n        \n        .header h1 {\n            font-size: 3.5rem;\n            letter-spacing: 5px;\n            text-transform: uppercase;\n            margin-bottom: 10px;\n            text-shadow: 2px 2px 8px rgba(0,0,0,0.5);\n        }\n        \n        .header p {\n            font-size: 1.2rem;\n            color: #b3b3b3;\n            max-width: 600px;\n            margin: 0 auto;\n        }\n        \n        .music-player {\n            width: 100%;\n            display: flex;\n            flex-wrap: wrap;\n            justify-content: center;\n            gap: 40px;\n            padding: 30px;\n            background: rgba(0, 0, 0, 0.4);\n            border-radius: 20px;\n            box-shadow: 0 15px 35px rgba(0,0,0,0.5);\n            backdrop-filter: blur(10px);\n        }\n        \n        .vinyl-section {\n            flex: 1;\n            min-width: 300px;\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n            justify-content: center;\n        }\n        \n        .vinyl-container {\n            position: relative;\n            width: 300px;\n            height: 300px;\n            margin-bottom: 30px;\n        }\n        \n        .vinyl {\n            position: absolute;\n            width: 100%;\n            height: 100%;\n            background: linear-gradient(45deg, #0a0a0a 0%, #2a2a2a 100%);\n            border-radius: 50%;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            box-shadow: 0 0 30px rgba(0,0,0,0.8);\n            overflow: hidden;\n        }\n        \n        .vinyl::before {\n            content: '';\n            position: absolute;\n            width: 95%;\n            height: 95%;\n            background: linear-gradient(45deg, #121212 0%, #000000 100%);\n            border-radius: 50%;\n            border: 2px solid #333;\n        }\n        \n        .vinyl::after {\n            content: '';\n            position: absolute;\n            width: 30%;\n            height: 30%;\n            background: radial-gradient(circle, #d9d9d9 0%, #8c8c8c 100%);\n            border-radius: 50%;\n            z-index: 2;\n            box-shadow: 0 0 10px rgba(255,255,255,0.2);\n        }\n        \n        .vinyl-grooves {\n            position: absolute;\n            width: 90%;\n            height: 90%;\n            border-radius: 50%;\n            background: repeating-radial-gradient(\n                circle,\n                transparent,\n                transparent 3px,\n                rgba(80, 80, 80, 0.2) 3px,\n                rgba(80, 80, 80, 0.2) 4px\n            );\n        }\n        \n        .tonearm {\n            position: absolute;\n            top: -30px;\n            right: -40px;\n            width: 200px;\n            height: 20px;\n            background: linear-gradient(to right, #333, #222);\n            border-radius: 10px;\n            transform: rotate(-25deg);\n            transform-origin: left center;\n            z-index: 5;\n            box-shadow: 0 0 15px rgba(0,0,0,0.7);\n        }\n        \n        .tonearm::after {\n            content: '';\n            position: absolute;\n            right: -15px;\n            top: 50%;\n            transform: translateY(-50%);\n            width: 30px;\n            height: 30px;\n            background: #444;\n            border-radius: 50%;\n        }\n        \n        .controls-section {\n            flex: 1;\n            min-width: 300px;\n            display: flex;\n            flex-direction: column;\n            justify-content: center;\n            padding: 20px;\n        }\n        \n        .now-playing {\n            text-align: center;\n            margin-bottom: 30px;\n        }\n        \n        .now-playing h2 {\n            font-size: 1.8rem;\n            margin-bottom: 10px;\n            color: #d9d9d9;\n        }\n        \n        .now-playing h3 {\n            font-size: 1.4rem;\n            color: #f5f5f5;\n            margin-bottom: 5px;\n        }\n        \n        .now-playing p {\n            font-size: 1.1rem;\n            color: #b3b3b3;\n        }\n        \n        .progress-container {\n            width: 100%;\n            height: 8px;\n            background: #333;\n            border-radius: 4px;\n            margin: 20px 0;\n            overflow: hidden;\n        }\n        \n        .progress {\n            width: 30%;\n            height: 100%;\n            background: linear-gradient(to right, #8c8c8c, #d9d9d9);\n            border-radius: 4px;\n        }\n        \n        .control-buttons {\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            gap: 25px;\n            margin: 20px 0;\n        }\n        \n        .btn {\n            width: 60px;\n            height: 60px;\n            border-radius: 50%;\n            background: #333;\n            border: 2px solid #444;\n            color: #d9d9d9;\n            font-size: 1.5rem;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            cursor: pointer;\n            transition: all 0.3s ease;\n            box-shadow: 0 5px 15px rgba(0,0,0,0.3);\n        }\n        \n        .btn:hover {\n            background: #444;\n            transform: scale(1.1);\n        }\n        \n        .btn-play {\n            width: 70px;\n            height: 70px;\n            background: linear-gradient(135deg, #4d4d4d 0%, #2b2b2b 100%);\n            font-size: 1.8rem;\n        }\n        \n        .btn-play:hover {\n            background: linear-gradient(135deg, #5d5d5d 0%, #3b3b3b 100%);\n        }\n        \n        .playlist {\n            width: 100%;\n            margin-top: 20px;\n        }\n        \n        .playlist h3 {\n            font-size: 1.3rem;\n            margin-bottom: 15px;\n            color: #d9d9d9;\n            padding-left: 10px;\n            border-left: 3px solid #8c8c8c;\n        }\n        \n        .playlist-item {\n            display: flex;\n            align-items: center;\n            padding: 12px 15px;\n            background: rgba(50, 50, 50, 0.5);\n            margin-bottom: 8px;\n            border-radius: 8px;\n            transition: all 0.3s ease;\n            cursor: pointer;\n        }\n        \n        .playlist-item:hover {\n            background: rgba(80, 80, 80, 0.5);\n        }\n        \n        .playlist-item.active {\n            background: rgba(100, 100, 100, 0.5);\n            border-left: 3px solid #d9d9d9;\n        }\n        \n        .playlist-num {\n            font-size: 1rem;\n            color: #8c8c8c;\n            margin-right: 15px;\n            width: 20px;\n        }\n        \n        .playlist-info {\n            flex: 1;\n        }\n        \n        .playlist-name {\n            font-size: 1.1rem;\n            color: #f5f5f5;\n            margin-bottom: 3px;\n        }\n        \n        .playlist-artist {\n            font-size: 0.9rem;\n            color: #b3b3b3;\n        }\n        \n        .playlist-duration {\n            font-size: 0.9rem;\n            color: #8c8c8c;\n        }\n        \n        .music-notes {\n            position: absolute;\n            width: 100%;\n            height: 100%;\n            pointer-events: none;\n        }\n        \n        .note {\n            position: absolute;\n            font-size: 2rem;\n            color: rgba(200, 200, 200, 0.2);\n            animation: float 8s infinite ease-in-out;\n        }\n        \n        .note:nth-child(1) {\n            top: 10%;\n            left: 15%;\n            animation-delay: 0s;\n        }\n        \n        .note:nth-child(2) {\n            top: 25%;\n            right: 20%;\n            animation-delay: 1s;\n        }\n        \n        .note:nth-child(3) {\n            bottom: 15%;\n            left: 20%;\n            animation-delay: 2s;\n        }\n        \n        .note:nth-child(4) {\n            bottom: 30%;\n            right: 15%;\n            animation-delay: 3s;\n        }\n        \n        @keyframes float {\n            0%, 100% {\n                transform: translateY(0) rotate(0deg);\n            }\n            50% {\n                transform: translateY(-20px) rotate(10deg);\n            }\n        }\n        \n        .volume-controls {\n            display: flex;\n            align-items: center;\n            gap: 15px;\n            margin-top: 20px;\n        }\n        \n        .volume-slider {\n            flex: 1;\n            -webkit-appearance: none;\n            height: 6px;\n            background: #333;\n            border-radius: 3px;\n            outline: none;\n        }\n        \n        .volume-slider::-webkit-slider-thumb {\n            -webkit-appearance: none;\n            width: 18px;\n            height: 18px;\n            border-radius: 50%;\n            background: #d9d9d9;\n            cursor: pointer;\n        }\n        \n        @media (max-width: 768px) {\n            .music-player {\n                flex-direction: column;\n                align-items: center;\n            }\n            \n            .header h1 {\n                font-size: 2.5rem;\n            }\n            \n            .vinyl-container {\n                width: 250px;\n                height: 250px;\n            }\n            \n            .tonearm {\n                width: 150px;\n                top: -20px;\n                right: -30px;\n            }\n        }\n    "
//                 }}
//             />
//             <div className="container">
//                 <div className="header">
//                     <h1>Vintage Music Player</h1>
//                     <p>Experience the nostalgia of classic music with modern technology</p>
//                 </div>
//                 <div className="music-player">
//                     <div className="music-notes">
//                         <div className="note">♪</div>
//                         <div className="note">♫</div>
//                         <div className="note">♩</div>
//                         <div className="note">♬</div>
//                     </div>
//                     <div className="vinyl-section">
//                         <div className="vinyl-container">
//                             <div className="vinyl">
//                                 <div className="vinyl-grooves" />
//                             </div>
//                             <div className="tonearm" />
//                         </div>
//                     </div>
//                     <div className="controls-section">
//                         <div className="now-playing">
//                             <h2>NOW PLAYING</h2>
//                             <h3>Bohemian Rhapsody</h3>
//                             <p>Queen • A Night at the Opera</p>
//                         </div>
//                         <div className="progress-container">
//                             <div className="progress" />
//                         </div>
//                         <div className="control-buttons">
//                             <div className="btn">
//                                 <i>⟪</i>
//                             </div>
//                             <div className="btn btn-play">
//                                 <i>▶</i>
//                             </div>
//                             <div className="btn">
//                                 <i>⟫</i>
//                             </div>
//                         </div>
//                         <div className="volume-controls">
//                             <div className="btn">
//                                 <i>🔈</i>
//                             </div>
//                             <input
//                                 type="range"
//                                 className="volume-slider"
//                                 min={0}
//                                 max={100}
//                                 defaultValue={80}
//                             />
//                             <div className="btn">
//                                 <i>🔊</i>
//                             </div>
//                         </div>
//                         <div className="playlist">
//                             <h3>PLAYLIST</h3>
//                             <div className="playlist-item active">
//                                 <div className="playlist-num">1</div>
//                                 <div className="playlist-info">
//                                     <div className="playlist-name">Bohemian Rhapsody</div>
//                                     <div className="playlist-artist">Queen</div>
//                                 </div>
//                                 <div className="playlist-duration">5:55</div>
//                             </div>
//                             <div className="playlist-item">
//                                 <div className="playlist-num">2</div>
//                                 <div className="playlist-info">
//                                     <div className="playlist-name">Hotel California</div>
//                                     <div className="playlist-artist">Eagles</div>
//                                 </div>
//                                 <div className="playlist-duration">6:30</div>
//                             </div>
//                             <div className="playlist-item">
//                                 <div className="playlist-num">3</div>
//                                 <div className="playlist-info">
//                                     <div className="playlist-name">Sweet Child O' Mine</div>
//                                     <div className="playlist-artist">Guns N' Roses</div>
//                                 </div>
//                                 <div className="playlist-duration">5:03</div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//
//     );
// }
//
// export default Music;

import React from "react";
import Link from "next/link";
import {ArrowLeft, Camera} from "lucide-react";

const Music = () => {
    return (
        <div
            className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-800 flex flex-col items-center justify-center px-6 text-white">
            <div className="text-center max-w-lg">
                <div className="flex justify-center mb-8">
                    <Camera className="w-16 h-16 text-neutral-400"/>
                </div>
                <h1 className="text-4xl font-bold mb-4 tracking-tight">Music</h1>
                <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                    This section is currently being built — check back soon.
                </p>
                <Link
                    href="/#playgrounds"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-700 text-neutral-300 hover:border-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    <ArrowLeft className="w-4 h-4"/>
                    Back to Playgrounds
                </Link>
            </div>
        </div>
    );
};

export default Music;
