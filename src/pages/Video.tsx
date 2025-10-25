import React, { useRef, useState } from "react";
import VideoFooter from "./components/footer/VideoFooter";
import "./video.css";
import VideoSidebar from "./components/Sidebar/VideoSidebar";

type VideoProps = {
  likes: number;
  messages: number;
  shares: number;
  name: string;
  description: string;
  music: string;
  url: string;
};

const Video: React.FC<VideoProps> = ({
  likes,
  messages,
  shares,
  name,
  description,
  music,
  url,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);

  const handleStart = () => {
    if (!videoRef.current) return;
    if (play) {
      videoRef.current.pause();
      setPlay(false);
    } else {
      videoRef.current.play();
      setPlay(true);
    }
  };

  const handleShare = () => {
    const text = `Confira este vídeo incrível! ${window.location.href}`;

    const popup = document.createElement("div");
    popup.className = "popup";
    popup.innerHTML = `
      <button id="fechar" class="fechar-btn">X</button>
      <h2>Compartilhar</h2>
      <p>Digite o DDD do seu número (somente números, 2 dígitos):</p>
      <input type="text" id="ddd" class="input-ddd" />
      <p>Digite o número do seu telefone:</p>
      <input type="text" id="numero" class="input-numero" />
      <button id="compartilhar" class="compartilhar-btn">Compartilhar</button>
    `;

    const body = document.querySelector("body");
    if (!body) return;
    body.appendChild(popup);

    const fecharButton = popup.querySelector<HTMLButtonElement>("#fechar");
    fecharButton?.addEventListener("click", () => {
      body.removeChild(popup);
    });

    const compartilharButton = popup.querySelector<HTMLButtonElement>(
      "#compartilhar"
    );
    compartilharButton?.addEventListener("click", () => {
      const ddd = (popup.querySelector<HTMLInputElement>("#ddd")?.value ?? "").trim();
      const numero = (popup.querySelector<HTMLInputElement>("#numero")?.value ?? "").trim();
      const numeroCompleto = `+55${ddd}${numero}`;
      const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(
        text
      )}&phone=${numeroCompleto}`;

      const windowWidth = 550;
      const windowHeight = 420;
      const windowLeft = window.screenX + (window.innerWidth - windowWidth) / 2;
      const windowTop = window.screenY + (window.innerHeight - windowHeight) / 2;
      const windowOptions = `left=${windowLeft},top=${windowTop},width=${windowWidth},height=${windowHeight},location=0,toolbar=0,status=0,menubar=0,resizable=0,scrollbars=0`;

      window.open(url, "Compartilhar", windowOptions);
      body.removeChild(popup);
    });
  };

  const openVideo = () => {
    const videoUrl =
      "https://firebasestorage.googleapis.com/v0/b/tiktok---jornada-2730f.appspot.com/o/RANG.mp4?alt=media&token=446bd591-ef7f-4439-9b21-28164040f701";
    const width = 1280;
    const height = 720;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;
    const windowOptions = `left=${left},top=${top},width=${width},height=${height},location=0,toolbar=0,status=0,menubar=0,resizable=0,scrollbars=0`;

    const popup = window.open("", "Video", windowOptions);
    if (!popup) return;

    popup.document.write(`
      <html>
        <head><title>Video</title></head>
        <body>
          <iframe width="${width}" height="${height}" src="${videoUrl}" frameborder="0" allowfullscreen autoplay></iframe>
        </body>
      </html>
    `);
  };

  return (
    <div className="video">
      <video
        className="video__player"
        ref={videoRef}
        onClick={handleStart}
        loop
        src={url}
      ></video>
      <VideoSidebar
        likes={likes}
        messages={messages}
        onMessageClick={openVideo}
        shares={shares}
        onShare={handleShare}
      />
      <VideoFooter name={name} description={description} music={music} />
    </div>
  );
};

export default Video;
