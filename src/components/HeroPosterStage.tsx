import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { FramedPoster } from './FramedPoster';

const HeroPoster3D = lazy(() => import('./HeroPoster3D'));

interface HeroPosterStageProps {
  imageUrl: string;
  title: string;
  category: string;
}

function HeroPosterFallback({ imageUrl, title, category }: HeroPosterStageProps) {
  return (
    <div
      data-testid="hero-3d-fallback"
      className="vault-perspective flex h-full w-full items-center justify-center px-8 py-6"
    >
      <div className="vault-css-3d-poster w-full max-w-[260px] sm:max-w-[300px]">
        <FramedPoster
          imageUrl={imageUrl}
          title={title}
          category={category}
          size="lg"
          eager
        />
      </div>
    </div>
  );
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function shouldEnableWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  // Respect data-saver or very constrained 2G connections for fast mobile loading
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') {
    return false;
  }
  return true;
}

export function HeroPosterStage({ imageUrl, title, category }: HeroPosterStageProps) {
  const [mount3D, setMount3D] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  // Defer WebGL chunk loading until after first paint for snappy mobile load
  useEffect(() => {
    if (!shouldEnableWebGL()) {
      setWebglFailed(true);
      return;
    }
    const id = window.setTimeout(() => setMount3D(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  const fallback = (
    <HeroPosterFallback imageUrl={imageUrl} title={title} category={category} />
  );

  return (
    <div
      className="relative mx-auto flex aspect-[4/4.3] w-full max-w-[300px] items-center justify-center sm:max-w-[400px] lg:max-w-[500px]"
      data-renderer={mount3D && !webglFailed && sceneReady ? 'webgl' : 'css-fallback'}
    >
      {/* Restrained showroom electric-blue radial backlight */}
      <div
        aria-hidden="true"
        className="vault-hero-glow pointer-events-none absolute inset-[-10%] rounded-full"
      />

      {/* Sleek CSS 3D fallback remains visible until WebGL reports first texture ready */}
      {(!mount3D || webglFailed || !sceneReady) && (
        <div className="absolute inset-0 z-10">{fallback}</div>
      )}

      {mount3D && !webglFailed && !imageUrl.startsWith('art://') ? (
        <CanvasErrorBoundary fallback={fallback}>
          <Suspense fallback={null}>
            <div
              className={`absolute inset-0 z-20 transition-opacity duration-500 ${
                sceneReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <HeroPoster3D
                imageUrl={imageUrl}
                onUnsupported={() => setWebglFailed(true)}
                onReady={() => setSceneReady(true)}
              />
            </div>
          </Suspense>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
