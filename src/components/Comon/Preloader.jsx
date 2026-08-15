import React from "react";

const Preloader = ({ variant = 3, text = "Please Wait Loading Data...", className = "" }) => {
  const loaderNum = Number(variant);

  const renderLoader = () => {
    switch (loaderNum) {
      case 1:
        return <div className="preloader-1"></div>;
      case 2:
        return <div className="preloader-2"></div>;
      case 4:
        return <div className="preloader-4"></div>;
      case 5:
        return <div className="preloader-5"></div>;
      case 6:
        return (
          <div className="preloader-cube-wrapper">
            <div className="preloader-cube">
              <div className="preloader-sides">
                <div className="top"></div>
                <div className="right"></div>
                <div className="bottom"></div>
                <div className="left"></div>
                <div className="front"></div>
                <div className="back"></div>
              </div>
            </div>
          </div>
        );
      case 3:
      default:
        return <div className="preloader-3"></div>;
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center min-h-[40vh] p-6 ${className}`}>
      <style>{`
        :root {
          --loader-primary: #1B4332;
          --loader-secondary: rgba(27, 67, 50, 0.25);
          --loader-cube-side: 2.25rem;
          --loader-cube-side-half: calc(var(--loader-cube-side) / 2);
          --loader-cube-border: #FAF9F6;
        }

        .preloader-1 {
          width: 3.5rem;
          aspect-ratio: 1.154;
          background: 
            radial-gradient(farthest-side, var(--loader-primary) 90%, #0000) 50% 0,
            radial-gradient(farthest-side, var(--loader-primary) 90%, #0000) 0 100%,
            radial-gradient(farthest-side, var(--loader-primary) 90%, #0000) 100% 100%;
          background-size: 35% calc(35% * 1.154);
          background-repeat: no-repeat;
          animation: preloader-l16 1s infinite;
        }
        @keyframes preloader-l16 { 
          50%, 100% { background-position: 100% 100%, 50% 0, 0 100%; } 
        }

        .preloader-2 {
          height: 3rem;
          width: 3rem;
          border-radius: 50%;
          border: 0.6rem solid;
          border-color: var(--loader-primary) var(--loader-secondary);
          animation: preloader-l1 1s infinite linear;
        }
        @keyframes preloader-l1 { to { transform: rotate(.5turn); } }

        .preloader-3 {
          width: 3.5rem;
          height: 3.5rem;
          border: 0.6rem solid var(--loader-secondary);
          border-radius: 50%;
          position: relative;
          transform: rotate(45deg);
          box-sizing: border-box;
        }
        .preloader-3::before {
          content: "";
          position: absolute;
          box-sizing: border-box;
          inset: -0.6rem;
          border-radius: 50%;
          border: 0.6rem solid var(--loader-primary);
          animation: preloader-prixClipFix 2s infinite linear;
        }
        @keyframes preloader-prixClipFix {
          0%   { clip-path: polygon(50% 50%, 0 0, 0 0, 0 0, 0 0, 0 0); }
          25%  { clip-path: polygon(50% 50%, 0 0, 100% 0, 100% 0, 100% 0, 100% 0); }
          50%  { clip-path: polygon(50% 50%, 0 0, 100% 0, 100% 100%, 100% 100%, 100% 100%); }
          75%  { clip-path: polygon(50% 50%, 0 0, 100% 0, 100% 100%, 0 100%, 0 100%); }
          100% { clip-path: polygon(50% 50%, 0 0, 100% 0, 100% 100%, 0 100%, 0 0); }
        }

        .preloader-4 {
          width: 3.5rem;
          height: 3.5rem;
          border-radius: 50%;
          display: inline-block;
          position: relative;
          border: 0.6rem solid;
          box-sizing: border-box;
          animation: preloader-animloader 1s linear infinite alternate;
        }
        @keyframes preloader-animloader {
          0% { border-color: var(--loader-primary) rgba(255,255,255,0) rgba(255,255,255,0) rgba(255,255,255,0); }
          33% { border-color: var(--loader-primary) var(--loader-primary) rgba(255,255,255,0) rgba(255,255,255,0); }
          66% { border-color: var(--loader-primary) var(--loader-primary) var(--loader-primary) rgba(255,255,255,0); }
          100% { border-color: var(--loader-primary) var(--loader-primary) var(--loader-primary) var(--loader-primary); }
        }

        .preloader-5 {
          width: 3.5rem;
          height: 3.5rem;
          border: 0.6rem solid var(--loader-primary);
          border-bottom-color: transparent;
          border-radius: 50%;
          display: inline-block;
          position: relative;
          box-sizing: border-box;
          animation: preloader-rotation 1s linear infinite;
        }
        .preloader-5::after {
          content: '';  
          position: absolute;
          box-sizing: border-box;
          left: 11px;
          top: 21px;
          border: 0.6rem solid transparent;
          border-right-color: var(--loader-primary);
          transform: rotate(-40deg);
        }
        @keyframes preloader-rotation {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .preloader-cube-wrapper {
          min-height: 4.5rem;
          width: 4.5rem;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .preloader-cube {
          position: absolute;
          width: var(--loader-cube-side);
          height: var(--loader-cube-side);
        }
        .preloader-sides {
          animation: preloader-rotate 3s ease infinite;
          animation-delay: 0.8s;
          transform-style: preserve-3d;
          transform: rotateX(-37.5deg) rotateY(45deg);
          width: 100%;
          height: 100%;
        }
        .preloader-cube .preloader-sides * {
          position: absolute;
          width: var(--loader-cube-side);
          height: var(--loader-cube-side);
          box-sizing: border-box;
          background: var(--loader-primary);
          border: 0.1rem solid var(--loader-cube-border);
        }
        .preloader-cube .preloader-sides .top {
          animation: preloader-top-animation 3s ease infinite;
          animation-delay: 0ms;
          transform: rotateX(90deg) translateZ(var(--loader-cube-side));
          animation-fill-mode: forwards;
          transform-origin: 50% 50%;
        }
        .preloader-cube .preloader-sides .bottom {
          animation: preloader-bottom-animation 3s ease infinite;
          animation-delay: 0ms;
          transform: rotateX(-90deg) translateZ(var(--loader-cube-side));
          animation-fill-mode: forwards;
          transform-origin: 50% 50%;
        }
        .preloader-cube .preloader-sides .front {
          animation: preloader-front-animation 3s ease infinite;
          animation-delay: 100ms;
          transform: rotateY(0deg) translateZ(var(--loader-cube-side));
          animation-fill-mode: forwards;
          transform-origin: 50% 50%;
        }
        .preloader-cube .preloader-sides .back {
          animation: preloader-back-animation 3s ease infinite;
          animation-delay: 100ms;
          transform: rotateY(-180deg) translateZ(var(--loader-cube-side));
          animation-fill-mode: forwards;
          transform-origin: 50% 50%;
        }
        .preloader-cube .preloader-sides .left {
          animation: preloader-left-animation 3s ease infinite;
          animation-delay: 100ms;
          transform: rotateY(-90deg) translateZ(var(--loader-cube-side));
          animation-fill-mode: forwards;
          transform-origin: 50% 50%;
        }
        .preloader-cube .preloader-sides .right {
          animation: preloader-right-animation 3s ease infinite;
          animation-delay: 100ms;
          transform: rotateY(90deg) translateZ(var(--loader-cube-side));
          animation-fill-mode: forwards;
          transform-origin: 50% 50%;
        }

        @keyframes preloader-rotate {
          0% { transform: rotateX(-37.5deg) rotateY(45deg); }
          50% { transform: rotateX(-37.5deg) rotateY(405deg); }
          100% { transform: rotateX(-37.5deg) rotateY(405deg); }
        }
        @keyframes preloader-top-animation {
          0% { opacity: 1; transform: rotateX(90deg) translateZ(var(--loader-cube-side)); }
          20% { opacity: 1; transform: rotateX(90deg) translateZ(var(--loader-cube-side-half)); }
          70% { opacity: 1; transform: rotateX(90deg) translateZ(var(--loader-cube-side-half)); }
          90% { opacity: 1; transform: rotateX(90deg) translateZ(var(--loader-cube-side)); }
          100% { opacity: 1; transform: rotateX(90deg) translateZ(var(--loader-cube-side)); }
        }
        @keyframes preloader-bottom-animation {
          0% { opacity: 1; transform: rotateX(-90deg) translateZ(var(--loader-cube-side)); }
          20% { opacity: 1; transform: rotateX(-90deg) translateZ(var(--loader-cube-side-half)); }
          70% { opacity: 1; transform: rotateX(-90deg) translateZ(var(--loader-cube-side-half)); }
          90% { opacity: 1; transform: rotateX(-90deg) translateZ(var(--loader-cube-side)); }
          100% { opacity: 1; transform: rotateX(-90deg) translateZ(var(--loader-cube-side)); }
        }
        @keyframes preloader-front-animation {
          0% { opacity: 1; transform: rotateY(0deg) translateZ(var(--loader-cube-side)); }
          20% { opacity: 1; transform: rotateY(0deg) translateZ(var(--loader-cube-side-half)); }
          70% { opacity: 1; transform: rotateY(0deg) translateZ(var(--loader-cube-side-half)); }
          90% { opacity: 1; transform: rotateY(0deg) translateZ(var(--loader-cube-side)); }
          100% { opacity: 1; transform: rotateY(0deg) translateZ(var(--loader-cube-side)); }
        }
        @keyframes preloader-back-animation {
          0% { opacity: 1; transform: rotateY(-180deg) translateZ(var(--loader-cube-side)); }
          20% { opacity: 1; transform: rotateY(-180deg) translateZ(var(--loader-cube-side-half)); }
          70% { opacity: 1; transform: rotateY(-180deg) translateZ(var(--loader-cube-side-half)); }
          90% { opacity: 1; transform: rotateY(-180deg) translateZ(var(--loader-cube-side)); }
          100% { opacity: 1; transform: rotateY(-180deg) translateZ(var(--loader-cube-side)); }
        }
        @keyframes preloader-left-animation {
          0% { opacity: 1; transform: rotateY(-90deg) translateZ(var(--loader-cube-side)); }
          20% { opacity: 1; transform: rotateY(-90deg) translateZ(var(--loader-cube-side-half)); }
          70% { opacity: 1; transform: rotateY(-90deg) translateZ(var(--loader-cube-side-half)); }
          90% { opacity: 1; transform: rotateY(-90deg) translateZ(var(--loader-cube-side)); }
          100% { opacity: 1; transform: rotateY(-90deg) translateZ(var(--loader-cube-side)); }
        }
        @keyframes preloader-right-animation {
          0% { opacity: 1; transform: rotateY(90deg) translateZ(var(--loader-cube-side)); }
          20% { opacity: 1; transform: rotateY(90deg) translateZ(var(--loader-cube-side-half)); }
          70% { opacity: 1; transform: rotateY(90deg) translateZ(var(--loader-cube-side-half)); }
          90% { opacity: 1; transform: rotateY(90deg) translateZ(var(--loader-cube-side)); }
          100% { opacity: 1; transform: rotateY(90deg) translateZ(var(--loader-cube-side)); }
        }
      `}</style>

      <div className="relative flex flex-col items-center">
        {renderLoader()}
        {text && (
          <p className="mt-6 text-xs font-black uppercase tracking-widest text-brand-sage animate-pulse">
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default Preloader;
