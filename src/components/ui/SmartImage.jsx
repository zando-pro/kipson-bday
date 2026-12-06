import { useState } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Lazy-loaded image that fades in when ready and shows a pink
 * gradient placeholder if the image link is broken.
 */
export default function SmartImage({ src, alt, className = '', imgClassName = '', eager = false }) {
  const [status, setStatus] = useState('loading');
  const [prevSrc, setPrevSrc] = useState(src);
  if (src !== prevSrc) {
    setPrevSrc(src);
    setStatus('loading');
  }

  const failed = status === 'error' || !src;

  return (
    <div className={`relative overflow-hidden bg-lavender ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {status === 'loading' && !failed && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-jpink/15 via-lavender to-jpurple/15" />
      )}

      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-jc-gradient opacity-90">
          <div className="flex flex-col items-center gap-1 px-3 text-center text-white">
            <Sparkles className="h-7 w-7" aria-hidden="true" />
            <span className="font-script text-2xl leading-none">Jen Craftz</span>
          </div>
        </div>
      )}
    </div>
  );
}
