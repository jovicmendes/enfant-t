import { useEffect, useRef, useState } from "react";

import "./App.css";



const initialFiles = [
   {
      id: "joao",
      name: "João",
      type: "folder",
      x: 36,
      y: 38,
      icon: "folder",
   },
   {
      id: "danilo",
      name: "Danilo",
      type: "folder",
      x: 36,
      y: 148,
      icon: "folder",
   },
   {
      id: "pedro",
      name: "Pedro",
      type: "folder",
      x: 36,
      y: 258,
      icon: "folder",
   },
   {
      id: "gabriel",
      name: "Gabriel",
      type: "folder",
      x: 36,
      y: 368,
      icon: "folder",
   },
   {
      id: "music",
      name: "Rádio Enfant",
      type: "music",
      x: 36,
      y: 478,
      icon: "music",
   },
];


const terminalReferenceLines = [
   '$referência = "JORGE BEN JOR"',
   '$referência = "GEORGE MORIKAWA"',
   '$referências = "ADOLFINA / FRESIA / LUISA / DAVID"',
   '$referência = "YE"',
   '$referência = "ANA MARIA"',
   '$referência = "VANESSA BEECROFT"',
   '$referência = "HIDEO KOJIMA"',
   '$referência = "SHIGERU MIYAMOTO"',
   '$referência = "HIDEKI KAMIYA"',
   '$referência = "STILL WOOZY"',
   '$referência = "FRANK SINATRA"',
   '$referência = "FREDDIE MERCURY"'
];

// Embaralha as referências a cada inicialização/abertura do terminal.
const createTerminalSequence = () => {
   const references = [...terminalReferenceLines];
   for (let i = references.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [references[i], references[j]] = [references[j], references[i]];
   }
   return [
      '$env:ENFANT_T = "INICIANDO"',
      `%data% = "${new Date().toLocaleDateString("pt-BR")}"`,
      "",
      ...references,
      "",
      'TUDO É POSSÍVEL.',
      "",
      '$status = "SEQUÊNCIA CONCLUÍDA"'
   ];
};

const TERMINAL_SEQUENCE_LENGTH = 19;

const folderContents = {
   joao: [
      { id: "joao-image-1", name: "Sem Título-1.jpg", type: "image", icon: "image", src: "/joao/Sem%20T%C3%ADtulo-1.jpg" },
      { id: "joao-image-2", name: "Sem Título-2.jpg", type: "image", icon: "image", src: "/joao/Sem%20T%C3%ADtulo-2.jpg" },
      { id: "joao-image-3", name: "Sem Título-3.jpg", type: "image", icon: "image", src: "/joao/Sem%20T%C3%ADtulo-3.jpg" },
   ],
   pedro: [
      { id: "pedro-image-1", name: "3 massacre da serra.png", type: "image", icon: "image", src: "/pedro/3%20massacre%20da%20serra.png" },
      { id: "pedro-image-2", name: "ENFANT FM.png", type: "image", icon: "image", src: "/pedro/ENFANT%20FM.png" },
      { id: "pedro-image-3", name: "LIFE.png", type: "image", icon: "image", src: "/pedro/LIFE.png" },
      { id: "pedro-image-4", name: "MILES.png", type: "image", icon: "image", src: "/pedro/MILES.png" },
      { id: "pedro-image-5", name: "MILES2.png", type: "image", icon: "image", src: "/pedro/MILES2.png" },
      { id: "pedro-image-6", name: "savage.png", type: "image", icon: "image", src: "/pedro/savage.png" },
      { id: "pedro-image-7", name: "SPEAKER UP.png", type: "image", icon: "image", src: "/pedro/SPEAKER%20UP.png" },
      { id: "pedro-image-8", name: "viveremos como se.png", type: "image", icon: "image", src: "/pedro/viveremos%20como%20se.png" },
      { id: "pedro-image-9", name: "YES.png", type: "image", icon: "image", src: "/pedro/YES.png" },
   ],
   danilo: [
      { id: "danilo-image-1", name: "dan-01.jpeg", type: "image", icon: "image", src: "/danilo/danilo-01.jpeg" },
      { id: "danilo-image-2", name: "dan-02.jpeg", type: "image", icon: "image", src: "/danilo/danilo-02.jpeg" },
      { id: "danilo-image-3", name: "dan-03.jpeg", type: "image", icon: "image", src: "/danilo/danilo-03.jpeg" },
      { id: "danilo-image-4", name: "dan-04.jpeg", type: "image", icon: "image", src: "/danilo/danilo-04.jpeg" },
      { id: "danilo-image-5", name: "dan-05.jpeg", type: "image", icon: "image", src: "/danilo/danilo-05.jpeg" },
   ],
   gabriel: [
      { id: "gabriel-image-1", name: "foto-1.jpeg", type: "image", icon: "image", src: "/gabriel/foto-1.jpeg" },
      { id: "gabriel-image-2", name: "foto-2.jpeg", type: "image", icon: "image", src: "/gabriel/foto-2.jpeg" },
      { id: "gabriel-image-3", name: "foto-3.jpeg", type: "image", icon: "image", src: "/gabriel/foto-3.jpeg" },
      { id: "gabriel-image-4", name: "foto-4.jpeg", type: "image", icon: "image", src: "/gabriel/foto-4.jpeg" },
      { id: "gabriel-image-5", name: "foto-5.jpeg", type: "image", icon: "image", src: "/gabriel/foto-5.jpeg" },
      { id: "gabriel-image-6", name: "foto-6.jpeg", type: "image", icon: "image", src: "/gabriel/foto-6.jpeg" },
   ],
};


function Icon({ type, size = 28 }) {

   const common = {

      width: size,

      height: size,

      viewBox: "0 0 24 24",

      fill: "none",

      stroke: "currentColor",

      strokeWidth: 1.5,

      strokeLinecap: "round",

      strokeLinejoin: "round",

   };



   if (type === "folder") {

      return (

         <svg {...common}>

            <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />

            <path d="M3.5 10h17" />

         </svg>

      );

   }



   if (type === "image") {
      return (
         <svg {...common}>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
         </svg>
      );
   }

   if (type === "music") {

      return (

         <svg {...common}>

            <path d="M9 18V5l12-2v13" />

            <circle cx="6" cy="18" r="3" />

            <circle cx="18" cy="16" r="3" />

         </svg>

      );

   }



   if (type === "video") {

      return (

         <svg {...common}>

            <rect x="3" y="5" width="18" height="14" rx="2" />

            <path d="m10 9 5 3-5 3z" />

         </svg>

      );

   }



   if (type === "image") {

      return (

         <svg {...common}>

            <rect x="3" y="3" width="18" height="18" rx="3" />

            <circle cx="8.5" cy="8.5" r="1.5" />

            <path d="m21 15-5-5L5 21" />

         </svg>

      );

   }



   return (

      <svg {...common}>

         <path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />

         <path d="M14 3.5V8h4" />

         <path d="M8 13h8M8 17h8" />

      </svg>

   );

}



function WindowControls({ onClose }) {

   return (

      <div className="window-controls">

         <button

            className="window-control close"

            onClick={onClose}

            aria-label="Fechar janela"

            title="Fechar"

         />

         <span className="window-control minimize" />

         <span className="window-control maximize" />

      </div>

   );

}



function App() {

   const [nameInput, setNameInput] = useState("");

   const [username, setUsername] = useState("");

   const [loggedIn, setLoggedIn] = useState(false);



   const [files, setFiles] = useState(() => {
      try {
         const saved = localStorage.getItem("enfant-files");
         const storedFiles = saved ? JSON.parse(saved) : [];
         const allowedIds = new Set(initialFiles.map((file) => file.id));

         // Migra a pasta antiga "my-folder" para o ID definitivo "joao".
         const normalizedFiles = storedFiles
            .filter((file) => allowedIds.has(file.id) || file.id === "my-folder")
            .map((file) => file.id === "my-folder"
               ? { ...file, id: "joao", name: "João", type: "folder", icon: "folder" }
               : file
            );

         // Preserva as posições salvas e remove atalhos antigos que não fazem mais parte do desktop.
         const mergedFiles = initialFiles.map((defaultFile) => {
            const savedFile = normalizedFiles.find((file) => file.id === defaultFile.id);
            return savedFile ? { ...defaultFile, ...savedFile, name: defaultFile.name, type: defaultFile.type, icon: defaultFile.icon } : defaultFile;
         });

         return mergedFiles;
      } catch {
         return initialFiles;
      }
   });


   const [windows, setWindows] = useState([]);

   const [activeWindow, setActiveWindow] = useState(null);

   const [selectedFile, setSelectedFile] = useState(null);
   const [imageViewer, setImageViewer] = useState(null);
   const [videoViewer, setVideoViewer] = useState(null);
   const [videoPlaying, setVideoPlaying] = useState(true);
   const [videoCurrentTime, setVideoCurrentTime] = useState(0);
   const [videoDuration, setVideoDuration] = useState(0);
   const videoElementRef = useRef(null);
   const activeVideoFolder = videoViewer?.folderId ?? "joao";
   const folderVideos = (folderContents[activeVideoFolder] ?? []).filter((file) => file.type === "video");
   const currentVideoIndex = videoViewer ? folderVideos.findIndex((file) => file.id === videoViewer.id) : -1;

   const changeVideo = (direction) => {
      if (!folderVideos.length || currentVideoIndex < 0) return;
      const nextIndex = (currentVideoIndex + direction + folderVideos.length) % folderVideos.length;
      setVideoViewer({ ...folderVideos[nextIndex], folderId: activeVideoFolder });
      setVideoPlaying(true);
   };

   const toggleVideoPlayback = () => {
      const video = videoElementRef.current;
      if (!video) return;
      if (video.paused) {
         video.play().then(() => setVideoPlaying(true)).catch(() => setVideoPlaying(false));
      } else {
         video.pause();
         setVideoPlaying(false);
      }
   };

   const [youtubeUrl, setYoutubeUrl] = useState("");

   const [clock, setClock] = useState(new Date());
   const [terminalOpen, setTerminalOpen] = useState(false);
   const [terminalLines, setTerminalLines] = useState([]);
   const [bootLogoVisible, setBootLogoVisible] = useState(false);
   const terminalScreenRef = useRef(null);
   const automaticBootRef = useRef(false);

   // A primeira entrada após o login inicia a sequência automaticamente.
   useEffect(() => {
      if (loggedIn) {
         automaticBootRef.current = true;
         setTerminalOpen(true);
      }
   }, [loggedIn]);

   useEffect(() => {
      if (!imageViewer) return;
      const handleKeyDown = (event) => {
         if (event.key === "Escape") { setImageViewer(null); setVideoViewer(null); }
         if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            const images = (folderContents[imageViewer.folderId ?? "joao"] ?? []).filter((file) => file.type === "image");
            const currentIndex = images.findIndex((file) => file.id === imageViewer.id);
            const direction = event.key === "ArrowRight" ? 1 : -1;
            const nextIndex = (currentIndex + direction + images.length) % images.length;
            setImageViewer({ ...images[nextIndex], folderId: imageViewer.folderId ?? "joao" });
         }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
   }, [imageViewer, videoViewer]);

   useEffect(() => {
      if (!terminalOpen || !terminalScreenRef.current) return;
      const screen = terminalScreenRef.current;
      screen.scrollTop = screen.scrollHeight;
   }, [terminalLines, terminalOpen]);



   const [trackTitle, setTrackTitle] = useState("Carregando playlist...");
   const [currentVideoId, setCurrentVideoId] = useState("TGbVaJ5kl7s");

   const [isPlaying, setIsPlaying] = useState(false);

   const [currentTime, setCurrentTime] = useState(0);

   const [duration, setDuration] = useState(0);

   const [upNext, setUpNext] = useState([]);

   const [playlistIndex, setPlaylistIndex] = useState(0);

   const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 600px)").matches);

   const playerRef = useRef(null);

   const playerIntervalRef = useRef(null);
   const upcomingCacheRef = useRef(new Map());
   const updateUpcomingRef = useRef(null);
   const upcomingRequestRef = useRef(0);

   useEffect(() => {
      if (!bootLogoVisible) return;
      const logoTimer = window.setTimeout(() => setBootLogoVisible(false), 2800);
      return () => window.clearTimeout(logoTimer);
   }, [bootLogoVisible]);

   useEffect(() => {
      if (!terminalOpen) return;
      setTerminalLines([]);
      const terminalSequence = createTerminalSequence();
      let lineIndex = 0, charIndex = 0, currentLine = "", timeoutId;
      const typeNext = () => {
         if (lineIndex >= terminalSequence.length) {
            if (automaticBootRef.current) {
               timeoutId = window.setTimeout(() => {
                  automaticBootRef.current = false;
                  setTerminalOpen(false);
                  setBootLogoVisible(true);
               }, 850);
            }
            return;
         }
         const line = terminalSequence[lineIndex];
         if (line === "") {
            setTerminalLines((current) => [...current, ""]);
            lineIndex += 1;
            timeoutId = window.setTimeout(typeNext, 420);
            return;
         }
         if (charIndex < line.length) {
            currentLine += line[charIndex++];
            setTerminalLines((current) => {
               const next = [...current];
               next[lineIndex] = currentLine;
               return next;
            });
            timeoutId = window.setTimeout(typeNext, 42 + Math.random() * 28);
            return;
         }
         lineIndex += 1; charIndex = 0; currentLine = "";
         timeoutId = window.setTimeout(typeNext, 620);
      };
      timeoutId = window.setTimeout(typeNext, 450);
      return () => window.clearTimeout(timeoutId);
   }, [terminalOpen]);



   const dragRef = useRef(null);

   const windowDragRef = useRef(null);

   const nextZ = useRef(10);



   useEffect(() => {

      localStorage.setItem("enfant-files", JSON.stringify(files));

   }, [files]);



   useEffect(() => {

      const timer = setInterval(() => setClock(new Date()), 1000);

      return () => clearInterval(timer);

   }, []);



   useEffect(() => {

      const media = window.matchMedia("(max-width: 600px)");

      const update = () => setIsMobile(media.matches);

      update();

      media.addEventListener?.("change", update);

      return () => media.removeEventListener?.("change", update);

   }, []);



   // Inicializa a playlist do YouTube quando o usuário entra no desktop.

   useEffect(() => {

      if (!loggedIn) return;



      let cancelled = false;



      const createPlayer = () => {

         if (cancelled || !document.getElementById("enfant-youtube-engine")) return;

         if (playerRef.current) return;



         playerRef.current = new window.YT.Player("enfant-youtube-engine", {

            width: "200",

            height: "200",

            videoId: "TGbVaJ5kl7s",

            playerVars: {

               listType: "playlist",

               list: "PLNYJhLlxaHvE",

               autoplay: 1,

               controls: 0,

               playsinline: 1,

               rel: 0,

            },

            events: {

               onReady: (event) => {

                  event.target.setVolume(55);

                  event.target.loadPlaylist({

                     listType: "playlist",

                     list: "PLNYJhLlxaHvE",

                     index: 0,

                  });

                  event.target.playVideo();

                  window.setTimeout(() => {

                     try {

                        const data = event.target.getVideoData();

                        if (data?.title) setTrackTitle(data.title);
                        if (data?.video_id) setCurrentVideoId(data.video_id);

                        setDuration(event.target.getDuration() || 0);

                     } catch {}

                  }, 1200);

               },

               onStateChange: (event) => {

                  const yt = window.YT;

                  setIsPlaying(event.data === yt.PlayerState.PLAYING);

                  try {

                     const data = event.target.getVideoData();

                     if (data?.title) setTrackTitle(data.title);
                     if (data?.video_id) setCurrentVideoId(data.video_id);

                     setDuration(event.target.getDuration() || 0);

                     const currentIndex = event.target.getPlaylistIndex?.();

                     if (Number.isInteger(currentIndex) && currentIndex >= 0) {

                        setPlaylistIndex(currentIndex);

                     }

                     // Atualiza a fila assim que o YouTube troca de faixa.
                     window.setTimeout(() => updateUpcomingRef.current?.(), 150);

                  } catch {}

               },

               onError: () => setTrackTitle("Não foi possível carregar a playlist"),

            },

         });

      };



      const loadApi = () => {

         if (window.YT?.Player) {

            createPlayer();

            return;

         }



         if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {

            const script = document.createElement("script");

            script.src = "https://www.youtube.com/iframe_api";

            document.head.appendChild(script);

         }



         const previousCallback = window.onYouTubeIframeAPIReady;

         window.onYouTubeIframeAPIReady = () => {

            if (typeof previousCallback === "function") previousCallback();

            createPlayer();

         };

      };



      loadApi();



      playerIntervalRef.current = window.setInterval(() => {

         const player = playerRef.current;

         if (!player || typeof player.getCurrentTime !== "function") return;

         try {

            setCurrentTime(player.getCurrentTime() || 0);

            setDuration(player.getDuration() || 0);

            const data = player.getVideoData();

            if (data?.title) setTrackTitle(data.title);
            if (data?.video_id) setCurrentVideoId(data.video_id);

         } catch {}

      }, 1000);



      return () => {

         cancelled = true;

         if (playerIntervalRef.current) window.clearInterval(playerIntervalRef.current);

      };

   }, [loggedIn]);



   useEffect(() => {

      let cancelled = false;

      const getTrackTitle = (videoId) => {
         const cache = upcomingCacheRef.current;
         if (!cache.has(videoId)) {
            const titleRequest = fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`)
               .then((response) => {
                  if (!response.ok) throw new Error("oEmbed indisponível");
                  return response.json();
               })
               .then((data) => data.title || "Faixa do YouTube")
               .catch(() => `Faixa ${videoId.slice(0, 6)}`);
            cache.set(videoId, titleRequest);
         }
         return cache.get(videoId);
      };

      const updateUpcoming = async () => {
         const player = playerRef.current;
         if (!player || typeof player.getPlaylist !== "function") return;

         const requestId = ++upcomingRequestRef.current;
         try {
            const ids = player.getPlaylist() || [];
            const currentIndex = Math.max(0, player.getPlaylistIndex?.() ?? 0);
            if (!ids.length) return;

            const nextTracks = Array.from(
               { length: Math.min(5, Math.max(0, ids.length - 1)) },
               (_, i) => {
                  const index = (currentIndex + i + 1) % ids.length;
                  return { videoId: ids[index], index };
               }
            ).filter((track) => Boolean(track.videoId));

            // Os títulos são carregados em paralelo e reutilizados do cache nas próximas atualizações.
            const tracks = await Promise.all(nextTracks.map(async (track) => ({
               ...track,
               title: await getTrackTitle(track.videoId),
            })));

            if (!cancelled && requestId === upcomingRequestRef.current) setUpNext(tracks);
         } catch {}
      };

      updateUpcomingRef.current = updateUpcoming;
      updateUpcoming();

      // Verificação de segurança menos frequente; mudanças de faixa atualizam a fila imediatamente.
      const timer = window.setInterval(updateUpcoming, 60000);

      return () => {
         cancelled = true;
         updateUpcomingRef.current = null;
         window.clearInterval(timer);
      };

   }, [loggedIn]);

   function playPlaylistTrack(index) {

      const player = playerRef.current;

      if (!player || !Number.isInteger(index)) return;

      try {

         // Mantém a reprodução dentro da playlist para que Próxima/Anterior e UP NEXT continuem sincronizados.

         player.playVideoAt(index);

         setPlaylistIndex(index);

      } catch {}

   }



   function togglePlayback() {

      const player = playerRef.current;

      if (!player) return;

      try {

         if (player.getPlayerState() === window.YT?.PlayerState?.PLAYING) {

            player.pauseVideo();

         } else {

            player.playVideo();

         }

      } catch {}

   }



   function nextTrack() {

      try {

         playerRef.current?.nextVideo();

      } catch {}

   }



   function previousTrack() {

      try {

         playerRef.current?.previousVideo();

      } catch {}

   }



   function seekTrack(event) {

      const player = playerRef.current;

      if (!player || !duration) return;

      const value = Number(event.target.value);

      player.seekTo(value, true);

      setCurrentTime(value);

   }



   function formatTime(value) {

      if (!Number.isFinite(value) || value < 0) return "0:00";

      const minutes = Math.floor(value / 60);

      const seconds = Math.floor(value % 60).toString().padStart(2, "0");

      return `${minutes}:${seconds}`;

   }



   useEffect(() => {

      function handlePointerMove(event) {

         if (dragRef.current) {

            const drag = dragRef.current;



            const dx = event.clientX - drag.startX;

            const dy = event.clientY - drag.startY;



            setFiles((current) =>

               current.map((file) =>

                  file.id === drag.id

                     ? {

                           ...file,

                           x: Math.max(0, drag.fileX + dx),

                           y: Math.max(0, drag.fileY + dy),

                        }

                     : file

               )

            );

         }



         if (windowDragRef.current) {

            const drag = windowDragRef.current;



            const dx = event.clientX - drag.startX;

            const dy = event.clientY - drag.startY;



            setWindows((current) =>

               current.map((win) =>

                  win.id === drag.id

                     ? {

                           ...win,

                           x: Math.max(-window.innerWidth + 100, Math.min(window.innerWidth - 80, drag.windowX + dx)),

                           y: Math.max(48, Math.min(window.innerHeight - 90, drag.windowY + dy)),

                        }

                     : win

               )

            );

         }

      }



      function handlePointerUp() {

         dragRef.current = null;

         windowDragRef.current = null;

      }



      window.addEventListener("pointermove", handlePointerMove);

      window.addEventListener("pointerup", handlePointerUp);



      return () => {

         window.removeEventListener("pointermove", handlePointerMove);

         window.removeEventListener("pointerup", handlePointerUp);

      };

   }, []);



   function login(event) {

      event.preventDefault();



      const name = nameInput.trim();



      if (!name) return;



      setUsername(name);

      setLoggedIn(true);

   }



   function openWindow(file, content = null) {
      // Cada aplicativo/arquivo da área de trabalho mantém uma única janela.
      const existingWindow = windows.find((win) => win.fileId === file.id);
      if (existingWindow) {
         focusWindow(existingWindow.id);
         return;
      }

      const id = `window-${file.id}`;
      const newWindow = {
         id,
         fileId: file.id,
         title: file.name,
         type: file.type,
         content: content ?? file.content ?? "",
         x: file.type === "music"
            ? Math.max(10, (window.innerWidth - Math.min(1320, window.innerWidth - 90)) / 2)
            : (isMobile ? 12 + (windows.length % 4) * 12 : 180 + (windows.length % 5) * 35),
         y: file.type === "music"
            ? Math.max(58, (window.innerHeight - Math.min(760, window.innerHeight - 145)) / 2)
            : (isMobile ? 60 + (windows.length % 4) * 18 : 100 + (windows.length % 5) * 30),
         z: ++nextZ.current,
      };

      setWindows((current) => {
         // Segunda proteção contra abertura duplicada em cliques muito rápidos.
         const alreadyOpen = current.find((win) => win.fileId === file.id);
         if (alreadyOpen) return current;
         return [...current, newWindow];
      });
      setActiveWindow(id);
   }


   function openFile(file) {

      if (file.type === "folder") {

         openWindow({

            ...file,

            type: "folder",

         });

         return;

      }



      if (file.type === "music") {

         openWindow(file);

         return;

      }



      openWindow(file);

   }



   function closeWindow(id) {
      const remainingWindows = windows
         .filter((win) => win.id !== id && !win.minimized)
         .sort((a, b) => b.z - a.z);
      setWindows((current) => current.filter((win) => win.id !== id));

      if (activeWindow === id) {
         setActiveWindow(remainingWindows[0]?.id ?? null);
      }
   }



   function focusWindow(id) {

      setActiveWindow(id);

      setWindows((current) =>

         current.map((win) =>

            win.id === id
               ? { ...win, minimized: false, z: ++nextZ.current }
               : win

         )

      );

   }


   function handleDockAppClick(id) {

      const clickedWindow = windows.find((win) => win.id === id);

      if (!clickedWindow) return;

      // Clicar no aplicativo que já está em primeiro plano minimiza somente ele.
      if (activeWindow === id && !clickedWindow.minimized) {

         const remainingWindows = windows.filter(
            (win) => win.id !== id && !win.minimized
         );

         const nextWindow = remainingWindows.sort((a, b) => b.z - a.z)[0];

         setWindows((current) =>
            current.map((win) =>
               win.id === id ? { ...win, minimized: true } : win
            )
         );

         setActiveWindow(nextWindow ? nextWindow.id : null);
         return;

      }

      // Clicar em um aplicativo minimizado restaura sua janela.
      // Clicar em um aplicativo aberto em segundo plano traz ele para frente.
      focusWindow(id);

   }



   function startWindowDrag(event, win) {

      if (event.target.closest("button")) return;



      focusWindow(win.id);

      if (event.currentTarget.setPointerCapture && event.pointerId !== undefined) {

         try { event.currentTarget.setPointerCapture(event.pointerId); } catch {}

      }



      windowDragRef.current = {

         id: win.id,

         startX: event.clientX,

         startY: event.clientY,

         windowX: win.x,

         windowY: win.y,

      };

   }



   function startFileDrag(event, file) {

      if (event.button !== 0) return;



      dragRef.current = {

         id: file.id,

         startX: event.clientX,

         startY: event.clientY,

         fileX: file.x,

         fileY: file.y,

      };



      setSelectedFile(file.id);

   }



   function getYouTubeId(url) {

      try {

         const parsed = new URL(url);



         if (parsed.hostname.includes("youtu.be")) {

            return parsed.pathname.slice(1).split("/")[0];

         }



         if (

            parsed.hostname.includes("youtube.com") ||

            parsed.hostname.includes("youtube-nocookie.com")

         ) {

            if (parsed.pathname === "/watch") {

               return parsed.searchParams.get("v");

            }



            const match = parsed.pathname.match(/\/(embed|shorts|live)\/([^/?]+)/);



            return match ? match[2] : null;

         }



         return null;

      } catch {

         return null;

      }

   }



   function renderWindowContent(win) {

      if (win.type === "folder") {

         const contents = folderContents[win.fileId] ?? [];



         return (

            <div className="folder-content">

               {contents.map((file) => (
                  <button
                     className={`folder-item ${file.type === "image" ? "folder-image-item" : ""}`}
                     key={file.id}
                     onDoubleClick={() => file.type === "image" ? setImageViewer({ ...file, folderId: win.fileId }) : file.type === "video" ? setVideoViewer({ ...file, folderId: win.fileId }) : openFile(file)}
                     onClick={() => {
                        setSelectedFile(file.id);
                        if (file.type === "image" && window.matchMedia("(pointer: coarse)").matches) {
                           setImageViewer({ ...file, folderId: win.fileId });
                        }
                     }}
                  >
                     {file.type === "image" ? (
                        <img className="folder-image-thumb" src={file.src} alt={file.name} loading="lazy" />
                     ) : <Icon type={file.icon} size={25} />}
                     <span>{file.name}</span>
                  </button>
               ))}



               {contents.length === 0 && (

                  <p className="empty-folder">Esta pasta está vazia.</p>

               )}

            </div>

         );

      }



      if (win.type === "music") {
         const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
         const visibleTracks = upNext.slice(0, 5);

         return (
            <div className="music-content music-experience">
               <section className="music-now-playing">
                  <div className="music-album-art">
                     <img src={`https://img.youtube.com/vi/${currentVideoId}/hqdefault.jpg`} alt="Capa da faixa atual" />
                     <span className="music-art-overlay">ENFANT T.</span>
                  </div>
                  <div className="music-track-info">
                     <span className="music-eyebrow">TOCANDO AGORA · RÁDIO ENFANT</span>
                     <h2>{trackTitle}</h2>
                     <p>ENFANT T. · Lista do YouTube</p>
                     <div className="music-equalizer" aria-hidden="true">
                        {Array.from({ length: 30 }, (_, index) => <i key={index} style={{ "--bar": `${18 + ((index * 17) % 58)}%` }} />)}
                     </div>
                  </div>
                  <div className="music-timeline">
                     <input className="music-progress" aria-label="Progresso da música" type="range" min="0" max={Math.max(duration, 1)} value={Math.min(currentTime, duration || 0)} onChange={seekTrack} style={{ "--progress": `${progress}%` }} />
                     <div className="music-time"><span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span></div>
                  </div>
                  <div className="music-controls music-controls-editorial">
                     <button type="button" onClick={previousTrack} aria-label="Música anterior" title="Anterior"><svg viewBox="0 0 24 24"><path d="M6 5v14M19 6l-9 6 9 6z" /></svg></button>
                     <button type="button" className="music-play" onClick={togglePlayback} aria-label={isPlaying ? "Pausar" : "Reproduzir"} title={isPlaying ? "Pausar" : "Reproduzir"}>
                        {isPlaying ? <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg> : <svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z" /></svg>}
                     </button>
                     <button type="button" onClick={nextTrack} aria-label="Próxima música" title="Próxima"><svg viewBox="0 0 24 24"><path d="M18 5v14M5 6l9 6-9 6z" /></svg></button>
                  </div>
                  <div className="music-status"><span className={isPlaying ? "music-live-dot playing" : "music-live-dot"} />{isPlaying ? "TOCANDO AGORA" : "PAUSADO"}</div>
               </section>

               <aside className="music-queue">
                  <div className="music-queue-heading">
                     <div><h3>Lista de reprodução — <strong>ENFANT T.</strong></h3><p>{visibleTracks.length ? `${visibleTracks.length + 1} faixas na fila visível` : "RÁDIO ENFANT"}</p></div>
                     <span className="music-queue-mark">•••</span>
                  </div>
                  {visibleTracks.length ? (
                     <ol className="music-queue-list">
                        <li className="music-queue-current"><span className="music-queue-thumb"><img src={`https://img.youtube.com/vi/${currentVideoId}/default.jpg`} alt="" /></span><span className="music-queue-copy"><strong>{trackTitle}</strong><small>Reproduzindo agora</small></span><span className="music-queue-playing">Ⅱ</span></li>
                        {visibleTracks.map((track) => (
                           <li key={track.videoId}>
                              <button type="button" onClick={() => playPlaylistTrack(track.index)}>
                                 <span className="music-queue-thumb"><img src={`https://img.youtube.com/vi/${track.videoId}/default.jpg`} alt="" /></span>
                                 <span className="music-queue-copy"><strong>{track.title}</strong><small>RÁDIO ENFANT</small></span>
                                 <span className="music-queue-play">▶</span>
                              </button>
                           </li>
                        ))}
                     </ol>
                  ) : <p className="up-next-empty">Carregando a fila da playlist…</p>}
                  <p className="music-queue-note">CURADORIA SONORA · ENFANT T.</p>
               </aside>
            </div>
         );
      }



      if (win.type === "video") {

         return (

            <div className="file-placeholder">

               <Icon type="video" size={44} />

               <h3>Vídeo</h3>

               <p>Adicione um vídeo a este espaço quando quiser.</p>

            </div>

         );

      }



      if (win.type === "image") {

         return (

            <div className="file-placeholder">

               <Icon type="image" size={44} />

               <h3>Imagem</h3>

               <p>Suas imagens poderão aparecer aqui.</p>

            </div>

         );

      }



      return (

         <div className="text-content">

            {win.fileId === "about" ? (

               <>

                  <p className="document-date">ENFANT T. / NOTAS PESSOAIS</p>

                  <h2>Sobre mim.</h2>

                  <p>

                     Um espaço pessoal para reunir ideias, projetos, músicas e

                     referências.

                  </p>

                  <p>

                     Aos poucos, este lugar ganha a sua cara.

                  </p>

               </>

            ) : (

               <p>{win.content || "Este arquivo está vazio."}</p>

            )}

         </div>

      );

   }



   if (!loggedIn) {

   return (

      <main className="login-screen">

         <div className="lock-screen">

            <div className="lock-clock">

               <h1>

                  {clock.toLocaleTimeString("pt-BR", {

                     hour: "2-digit",

                     minute: "2-digit",

                  })}

               </h1>



               <p>

                  {clock.toLocaleDateString("pt-BR", {

                     weekday: "long",

                     day: "numeric",

                     month: "long",

                  })}

               </p>

            </div>



            <div className="signin-panel">

               <div className="signin-avatar">

                  <svg

                     viewBox="0 0 24 24"

                     width="46"

                     height="46"

                     fill="none"

                     stroke="currentColor"

                     strokeWidth="1.1"

                  >

                     <circle cx="12" cy="8" r="4" />

                     <path d="M4 21v-2a8 8 0 0 1 16 0v2" />

                  </svg>

               </div>



               <svg className="wordmark-filter" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <filter id="enfant-liquid-warp-login" x="-35%" y="-45%" width="170%" height="190%">
                     <feTurbulence type="fractalNoise" baseFrequency="0.008 0.045" numOctaves="2" seed="8" result="noise">
                        <animate attributeName="baseFrequency" dur="5s" values="0.008 0.045;0.018 0.075;0.006 0.025;0.008 0.045" repeatCount="indefinite" />
                     </feTurbulence>
                     <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G">
                        <animate attributeName="scale" dur="3.8s" values="18;42;25;48;18" repeatCount="indefinite" />
                     </feDisplacementMap>
                  </filter>
               </svg>
               <h2>ENFANT T.</h2>



               <form onSubmit={login} className="signin-form">

                  <input

                     id="username"

                     type="text"

                     placeholder="Nome de usuário"

                     value={nameInput}

                     onChange={(event) => setNameInput(event.target.value)}

                     autoComplete="name"

                     maxLength={32}

                     autoFocus

                  />



                  <button

                     type="submit"

                     disabled={!nameInput.trim()}

                     aria-label="Entrar"

                     title="Entrar"

                  >

                     <svg

                        viewBox="0 0 24 24"

                        width="19"

                        height="19"

                        fill="none"

                        stroke="currentColor"

                        strokeWidth="1.8"

                        strokeLinecap="round"

                        strokeLinejoin="round"

                     >

                        <path d="M5 12h14" />

                        <path d="m12 5 7 7-7 7" />

                     </svg>

                  </button>

               </form>

            </div>



            <div className="lock-footer">

               <span>ENFANT T.</span>



               <div className="lock-status">

                  <svg

                     viewBox="0 0 24 24"

                     width="16"

                     height="16"

                     fill="none"

                     stroke="currentColor"

                     strokeWidth="1.5"

                  >

                     <rect x="5" y="10" width="14" height="11" rx="2" />

                     <path d="M8 10V7a4 4 0 0 1 8 0v3" />

                  </svg>



                  <span>SESSÃO LOCAL</span>

               </div>

            </div>

         </div>

      </main>

   );

}



   return (

      <main

         className="desktop"

         onPointerDown={(event) => {

            if (event.target === event.currentTarget) {

               setSelectedFile(null);

            }

         }}

      >

         <header className="topbar">

            <div className="topbar-brand">

               <span className="mini-brand">E.</span>

               <span>ENFANT T.</span>

            </div>



            <div className="topbar-right topbar-music-label">
               <span>RÁDIO ENFANT</span>
            </div>

         </header>



         <div id="enfant-youtube-engine" className="youtube-engine" aria-hidden="true" />

         <div
            className="desktop-wordmark"
            aria-hidden="true"
            onPointerMove={(event) => {
               const rect = event.currentTarget.getBoundingClientRect();
               event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
               event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
            }}
            onPointerLeave={(event) => {
               event.currentTarget.style.removeProperty("--mouse-x");
               event.currentTarget.style.removeProperty("--mouse-y");
            }}
         >
            <svg className="wordmark-filter" xmlns="http://www.w3.org/2000/svg">
               <filter id="enfant-liquid-warp" x="-35%" y="-45%" width="170%" height="190%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.008 0.045" numOctaves="2" seed="8" result="noise">
                     <animate attributeName="baseFrequency" dur="5s" values="0.008 0.045;0.018 0.075;0.006 0.025;0.008 0.045" repeatCount="indefinite" />
                  </feTurbulence>
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G">
                     <animate attributeName="scale" dur="3.8s" values="18;42;25;48;18" repeatCount="indefinite" />
                  </feDisplacementMap>
               </filter>
            </svg>
            <span className="wordmark-layer wordmark-red">ENFANT T.</span>
            <span className="wordmark-layer wordmark-blue">ENFANT T.</span>
            <span className="wordmark-main">ENFANT T.</span>
         </div>



         <aside
            className="persistent-player"
            aria-label="Player de música"
            style={{
               display: windows.some((win) => win.type === "music" && !win.minimized)
                  ? "none"
                  : "flex",
            }}
         >

            <div className="persistent-art">

               <img
                  src={`https://img.youtube.com/vi/${currentVideoId}/default.jpg`}
                  alt="Capa da música atual"
                  onError={(event) => {
                     event.currentTarget.style.display = "none";
                  }}
               />

            </div>

            <div className="persistent-track">

               <strong>{trackTitle}</strong>

               <span>{isPlaying ? "Tocando agora" : "RÁDIO ENFANT"}</span>

            </div>

            <button type="button" onClick={previousTrack} aria-label="Faixa anterior" title="Anterior">|◀</button>

            <button type="button" className="persistent-play" onClick={togglePlayback} aria-label={isPlaying ? "Pausar música" : "Tocar música"} title={isPlaying ? "Pausar" : "Tocar"}>

               {isPlaying ? "Ⅱ" : "▶"}

            </button>

            <button type="button" onClick={nextTrack} aria-label="Próxima faixa" title="Próxima">▶|</button>

         </aside>



         <section className="desktop-files" aria-label="Arquivos da área de trabalho">

            {files.map((file) => (

               <button

                  key={file.id}

                  className={`desktop-file ${

                     selectedFile === file.id ? "selected" : ""

                  }`}

                  style={{

                     left: file.x,

                     top: file.y,

                  }}

                  onPointerDown={(event) => startFileDrag(event, file)}

                  onClick={() => {

                     setSelectedFile(file.id);

                     if (isMobile) openFile(file);

                  }}

                  onDoubleClick={() => { if (!isMobile) openFile(file); }}

                  onContextMenu={(event) => {

                     event.preventDefault();

                     openFile(file);

                  }}

                  title={`Clique duas vezes para abrir ${file.name}`}

               >

                  <span className={`file-icon icon-${file.icon}`}>

                     <Icon type={file.icon} size={29} />

                  </span>



                  <span className="file-name">{file.name}</span>

               </button>

            ))}

         </section>



         {windows.map((win) => (

            <section

               key={win.id}

               className={`window ${win.type === "music" ? "music-window" : ""} ${

                  activeWindow === win.id ? "window-active" : ""

               }`}

               style={{

                  left: win.x,

                  top: win.y,

                  zIndex: win.z,

                  display: win.minimized ? "none" : "block",

               }}

               onPointerDown={() => focusWindow(win.id)}

            >

               <header

                  className="window-header"

                  onPointerDown={(event) => startWindowDrag(event, win)}

               >

                  <WindowControls onClose={() => closeWindow(win.id)} />



                  <span className="window-title">{win.title}</span>



                  <span className="window-header-spacer" />

               </header>



               <div className="window-body">{renderWindowContent(win)}</div>

            </section>

         ))}



         <nav className="dock" aria-label="Barra de tarefas">

            <button

               className="dock-app home-app"

               onClick={() => setTerminalOpen(true)}
               title="Sobre o ENFANT T."

            >

               E.

            </button>



            <span className="dock-separator" />



            {windows.map((win) => (

               <button

                  key={win.id}

                  className={`dock-app ${

                     activeWindow === win.id ? "dock-app-active" : ""

                  }`}

                  onClick={() => handleDockAppClick(win.id)}

                  title={win.title}

               >

                  <Icon type={win.type === "folder" ? "folder" : win.type} size={22} />

               </button>

            ))}



            <span className="dock-separator" />



            <span className="dock-clock">

               {clock.toLocaleTimeString("pt-BR", {

                  hour: "2-digit",

                  minute: "2-digit",

               })}

            </span>

         </nav>

         {bootLogoVisible && (
            <div className="enfant-boot-logo" aria-label="ENFANT T.">
               <div className="enfant-boot-wordmark">
                  <span className="boot-wordmark-red">ENFANT T.</span>
                  <span className="boot-wordmark-blue">ENFANT T.</span>
                  <span className="boot-wordmark-main">ENFANT T.</span>
               </div>
            </div>
         )}

         {imageViewer && (
            <div className="image-viewer-overlay" role="dialog" aria-modal="true" aria-label={`Visualizando ${imageViewer.name}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setImageViewer(null); }}>
               <button className="image-viewer-close" type="button" onClick={() => setImageViewer(null)} aria-label="Fechar imagem">×</button>
               <button className="image-viewer-nav image-viewer-prev" type="button" aria-label="Imagem anterior" onClick={() => {
                  const images = (folderContents[imageViewer.folderId ?? "joao"] ?? []).filter((file) => file.type === "image");
                  const index = images.findIndex((file) => file.id === imageViewer.id);
                  setImageViewer({ ...images[(index - 1 + images.length) % images.length], folderId: imageViewer.folderId ?? "joao" });
               }}>‹</button>
               <figure className="image-viewer-figure">
                  <img src={imageViewer.src} alt={imageViewer.name} />
                  <figcaption>{imageViewer.name}</figcaption>
               </figure>
               <button className="image-viewer-nav image-viewer-next" type="button" aria-label="Próxima imagem" onClick={() => {
                  const images = (folderContents[imageViewer.folderId ?? "joao"] ?? []).filter((file) => file.type === "image");
                  const index = images.findIndex((file) => file.id === imageViewer.id);
                  setImageViewer({ ...images[(index + 1) % images.length], folderId: imageViewer.folderId ?? "joao" });
               }}>›</button>
            </div>
         )}

         {videoViewer && (
            <div className="media-viewer-overlay" role="dialog" aria-modal="true" aria-label={`Reproduzindo ${videoViewer.name}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setVideoViewer(null); }}>
               <section className="video-editorial-player">
                  <header className="video-editorial-header">
                     <span className="video-editorial-brand">ENFANT T.</span>
                     <span className="video-editorial-section">IMAGEM EM MOVIMENTO</span>
                     <button className="video-editorial-close" type="button" onClick={() => setVideoViewer(null)} aria-label="Fechar vídeo">×</button>
                  </header>
                  <div className="video-editorial-heading">
                     <div>
                        <span className="video-editorial-kicker">ARQUIVO / VÍDEO</span>
                        <h2>{videoViewer.name.replace(/\.[^/.]+$/, "")}</h2>
                     </div>
                     <span className="video-editorial-index">ENFANT T. — 001</span>
                  </div>
                  <figure className="media-viewer-figure">
                     <div className="video-editorial-screen">
                        <video
                           key={videoViewer.id}
                           ref={videoElementRef}
                           src={videoViewer.src}
                           autoPlay
                           playsInline
                           preload="metadata"
                           onLoadedMetadata={(event) => { setVideoDuration(event.currentTarget.duration || 0); setVideoCurrentTime(0); }}
                           onTimeUpdate={(event) => setVideoCurrentTime(event.currentTarget.currentTime || 0)}
                           onPlay={() => setVideoPlaying(true)}
                           onPause={() => setVideoPlaying(false)}
                           onEnded={() => folderVideos.length > 1 && changeVideo(1)}
                        >
                           Seu navegador não conseguiu reproduzir este vídeo.
                        </video>
                     </div>
                     <figcaption>
                        <span>ARQUIVO LOCAL</span>
                        <span>{videoViewer.name}</span>
                     </figcaption>
                  </figure>
                  <div className="video-editorial-timeline">
                     <input
                        className="video-editorial-progress"
                        type="range"
                        min="0"
                        max={Math.max(videoDuration, 0)}
                        step="0.1"
                        value={Math.min(videoCurrentTime, videoDuration || 0)}
                        aria-label="Posição do vídeo"
                        style={{ "--video-progress": `${videoDuration ? (videoCurrentTime / videoDuration) * 100 : 0}%` }}
                        disabled={!videoDuration}
                        onChange={(event) => {
                           const nextTime = Number(event.target.value);
                           setVideoCurrentTime(nextTime);
                           if (videoElementRef.current) videoElementRef.current.currentTime = nextTime;
                        }}
                     />
                     <div className="video-editorial-time"><span>{formatTime(videoCurrentTime)}</span><span>{formatTime(videoDuration)}</span></div>
                  </div>
                  <div className="video-editorial-controls" aria-label="Controles de vídeo">
                     <button type="button" onClick={() => changeVideo(-1)} disabled={folderVideos.length < 2} aria-label="Vídeo anterior" title="Vídeo anterior">‹</button>
                     <button className="video-editorial-play" type="button" onClick={toggleVideoPlayback} aria-label={videoPlaying ? "Pausar vídeo" : "Reproduzir vídeo"} title={videoPlaying ? "Pausar" : "Reproduzir"}>
                        {videoPlaying ? "Ⅱ" : "▶"}
                     </button>
                     <button type="button" onClick={() => changeVideo(1)} disabled={folderVideos.length < 2} aria-label="Próximo vídeo" title="Próximo vídeo">›</button>
                     <span className="video-editorial-counter">{String(Math.max(currentVideoIndex + 1, 1)).padStart(2, "0")} / {String(folderVideos.length).padStart(2, "0")}</span>
                  </div>
                  <footer className="video-editorial-footer">
                     <span>ENFANT T. / COLETIVO ARTÍSTICO</span>
                     <span>REPRODUÇÃO INDEPENDENTE</span>
                  </footer>
               </section>
            </div>
         )}

         {terminalOpen && (
            <div className="enfant-terminal-overlay" role="dialog" aria-modal="true" aria-label="Terminal ENFANT T.">
               <section className="enfant-terminal-window">
                  <header className="enfant-terminal-header">
                     <span>ENFANT T. / TERMINAL</span>
                     <button type="button" onClick={() => { automaticBootRef.current = false; setTerminalOpen(false); }} aria-label="Fechar terminal">×</button>
                  </header>
                  <div className="enfant-terminal-screen" ref={terminalScreenRef}>
                     <div className="enfant-terminal-output" aria-live="polite">
                        {terminalLines.map((line, index) => (
                           <div
                              className={line === "TUDO É POSSÍVEL." ? "terminal-manifesto-line" : line.startsWith("$") || line.startsWith("%") ? "terminal-command-line" : ""}
                              key={index}
                           >{line || " "}</div>
                        ))}
                        {terminalLines.length < TERMINAL_SEQUENCE_LENGTH && <span className="enfant-terminal-cursor" />}
                     </div>
                  </div>
               </section>
            </div>
         )}

      </main>

   );

}



export default App;