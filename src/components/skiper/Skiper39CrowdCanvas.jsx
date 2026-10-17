import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import defaultPeepsImg from "../../assets/images/peeps/all-peeps.png";

const CrowdCanvas = ({ src = defaultPeepsImg, rows = 15, cols = 7 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resolvedSrc = src || defaultPeepsImg;

    // UTILS
    const randomRange = (min, max) => min + Math.random() * (max - min);
    const randomIndex = (array) => randomRange(0, array.length) | 0;
    const removeFromArray = (array, i) => array.splice(i, 1)[0];
    const removeItemFromArray = (array, item) => removeFromArray(array, array.indexOf(item));
    const removeRandomFromArray = (array) => removeFromArray(array, randomIndex(array));
    const getRandomFromArray = (array) => array[randomIndex(array) | 0];

    // TWEEN FACTORIES
    const resetPeep = ({ stage, peep }) => {
      const direction = Math.random() > 0.5 ? 1 : -1;
      const offsetY = 100 - 250 * gsap.parseEase("power2.in")(Math.random());
      const startY = Math.max(0, stage.height - peep.height + offsetY);
      let startX;
      let endX;

      if (direction === 1) {
        startX = -peep.width;
        endX = stage.width;
        peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width;
        endX = 0;
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;

      return { startX, startY, endX };
    };

    const normalWalk = ({ peep, props }) => {
      const { startY, endX } = props;
      const xDuration = 10;
      const yDuration = 0.25;

      const tl = gsap.timeline();
      tl.timeScale(randomRange(0.5, 1.5));
      tl.to(
        peep,
        {
          duration: xDuration,
          x: endX,
          ease: "none",
        },
        0,
      );
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: Math.floor(xDuration / yDuration),
          yoyo: true,
          y: startY - 10,
        },
        0,
      );

      return tl;
    };

    const walks = [normalWalk];

    // FACTORY FUNCTIONS
    const createPeep = ({ image, rect }) => {
      const peep = {
        image,
        rect: [],
        width: 0,
        height: 0,
        drawArgs: [],
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        walk: null,
        setRect: (rect) => {
          peep.rect = rect;
          peep.width = rect[2];
          peep.height = rect[3];
          peep.drawArgs = [peep.image, ...rect, 0, 0, peep.width, peep.height];
        },
        render: (ctx) => {
          ctx.save();
          ctx.translate(peep.x, peep.y);
          ctx.scale(peep.scaleX, 1);
          try {
            ctx.drawImage(
              peep.image,
              peep.rect[0],
              peep.rect[1],
              peep.rect[2],
              peep.rect[3],
              0,
              0,
              peep.width,
              peep.height,
            );
          } catch (err) {
            // Ignore rendering errors on unready frames
          }
          ctx.restore();
        },
      };

      peep.setRect(rect);
      return peep;
    };

    // MAIN
    const img = new Image();
    const stage = { width: 0, height: 0 };

    const allPeeps = [];
    const availablePeeps = [];
    const crowd = [];

    let isInitialized = false;

    const createPeeps = () => {
      const { naturalWidth: width, naturalHeight: height } = img;
      if (!width || !height) return false;

      const total = rows * cols;
      const rectWidth = width / rows;
      const rectHeight = height / cols;

      allPeeps.length = 0;
      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep({
            image: img,
            rect: [
              (i % rows) * rectWidth,
              ((i / rows) | 0) * rectHeight,
              rectWidth,
              rectHeight,
            ],
          }),
        );
      }
      return true;
    };

    const initCrowd = () => {
      while (availablePeeps.length) {
        addPeepToCrowd()?.walk?.progress(Math.random());
      }
    };

    const addPeepToCrowd = () => {
      if (!availablePeeps.length) return null;
      const peep = removeRandomFromArray(availablePeeps);
      const walk = getRandomFromArray(walks)({
        peep,
        props: resetPeep({ peep, stage }),
      }).eventCallback("onComplete", () => {
        removePeepFromCrowd(peep);
        addPeepToCrowd();
      });

      peep.walk = walk;
      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);

      return peep;
    };

    const removePeepFromCrowd = (peep) => {
      removeItemFromArray(crowd, peep);
      availablePeeps.push(peep);
    };

    const render = () => {
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

      crowd.forEach((peep) => {
        peep.render(ctx);
      });

      ctx.restore();
    };

    const resize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth || canvas.parentElement?.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || canvas.parentElement?.clientHeight || 500;
      
      stage.width = width;
      stage.height = height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      if (allPeeps.length === 0) {
        const created = createPeeps();
        if (!created) return;
      }

      crowd.forEach((peep) => {
        if (peep.walk) peep.walk.kill();
      });

      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);

      initCrowd();
    };

    const init = () => {
      if (isInitialized) return;
      const created = createPeeps();
      if (!created) return;
      isInitialized = true;
      resize();
      gsap.ticker.add(render);
    };

    img.onload = () => {
      init();
    };

    img.onerror = (e) => {
      console.warn("CrowdCanvas: Failed to load image at", resolvedSrc);
    };

    img.src = resolvedSrc;

    if (img.complete && img.naturalWidth) {
      init();
    }

    const resizeObserver = new ResizeObserver(() => {
      if (isInitialized) {
        resize();
      } else if (img.complete && img.naturalWidth) {
        init();
      }
    });

    resizeObserver.observe(canvas);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const handleResize = () => {
      if (isInitialized) resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      gsap.ticker.remove(render);
      crowd.forEach((peep) => {
        if (peep.walk) peep.walk.kill();
      });
    };
  }, [src, rows, cols]);

  return (
    <canvas ref={canvasRef} className="absolute bottom-0 h-[90vh] w-full" />
  );
};

const Skiper39 = () => {
  return (
    <div className="relative h-[80vh] min-h-[500px] w-full bg-black text-white overflow-hidden border-t border-slate-800/80">
      <div className="top-12 sm:top-16 absolute left-1/2 grid -translate-x-1/2 content-start justify-items-center gap-4 text-center z-10 px-4">
        <h2 className="font-serif-luxury text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white">
          Empowering Professionals &amp; Businesses <br />
          <span className="text-zinc-300 italic">Across the Gulf Coast.</span>
        </h2>
      </div>
      <div className="absolute bottom-0 h-full w-full opacity-90">
        <CrowdCanvas src={defaultPeepsImg} rows={15} cols={7} />
      </div>
    </div>
  );
};

export { CrowdCanvas, Skiper39 };
export default Skiper39;
