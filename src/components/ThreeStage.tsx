import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createContactDeliveryScene } from '../three/ContactDeliveryScene';
import { createHeroWorkstationScene, type SceneController } from '../three/HeroWorkstationScene';
import { createHologramScene } from '../three/HologramScene';
import { createUnifiedIntroScene } from '../three/UnifiedIntroScene';

interface ThreeStageProps {
  variant: 'intro' | 'hero' | 'hologram' | 'contact';
  scrollProgressRef?: React.RefObject<number>;
  audioPlaying?: boolean;
  onInteractiveClick?: (target: string) => void;
  className?: string;
}

export function ThreeStage({
  variant,
  scrollProgressRef,
  audioPlaying = false,
  onInteractiveClick,
  className,
}: ThreeStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SceneController | null>(null);
  const onClickRef = useRef(onInteractiveClick);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  onClickRef.current = onInteractiveClick;

  useEffect(() => {
    controllerRef.current?.setAudioPlaying?.(audioPlaying);
  }, [audioPlaying]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Soft studio PBR environment for crisp ceramic, metal, and glass highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    const envMap = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    container.appendChild(renderer.domElement);

    let controller: SceneController;
    if (variant === 'intro') {
      controller = createUnifiedIntroScene(renderer, envMap);
    } else if (variant === 'hero') {
      controller = createHeroWorkstationScene(renderer, envMap);
    } else if (variant === 'hologram') {
      controller = createHologramScene(renderer, envMap);
    } else {
      controller = createContactDeliveryScene(renderer, envMap);
    }
    controllerRef.current = controller;
    controller.setAudioPlaying?.(audioPlaying);

    const handleResize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      renderer.setSize(width, height, false);
      controller.resize(width, height);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerY = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;

      if (controller.onPointerHover) {
        const rect = renderer.domElement.getBoundingClientRect();
        const ndcX = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        const ndcY = -(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
        const hit = controller.onPointerHover(ndcX, ndcY);
        setIsHoveringInteractive((prev) => (prev === hit ? prev : hit));
      }
    };

    const onCanvasClick = (event: MouseEvent) => {
      if (!controller.onPointerClick) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const ndcX = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ndcY = -(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      const hitTarget = controller.onPointerClick(ndcX, ndcY);
      if (hitTarget) {
        onClickRef.current?.(hitTarget);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('click', onCanvasClick);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px' },
    );
    intersectionObserver.observe(container);

    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      frameId = window.requestAnimationFrame(tick);
      if (!isVisible) return;
      const elapsed = (now - start) / 1000;
      const progress = scrollProgressRef?.current ?? 0.5;
      controller.render(elapsed, pointerX, pointerY, progress);
    };
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controllerRef.current = null;
      controller.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, scrollProgressRef]);

  return (
    <div
      ref={hostRef}
      className={`three-stage-canvas-host ${className ?? ''}`}
      data-interactive-3d={isHoveringInteractive ? 'true' : undefined}
      style={{ cursor: isHoveringInteractive ? 'pointer' : undefined }}
    >
      {webglFailed && (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            opacity: 0.55,
          }}
        >
          3D Stage · WebGL
        </div>
      )}
    </div>
  );
}
