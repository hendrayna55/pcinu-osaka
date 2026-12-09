import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';

const slidePositions = {
    '-2': { left: '0%', width: '20%', scale: 0.72 },
    '-1': { left: '13%', width: '28%', scale: 0.88 },
    0: { left: '30%', width: '40%', scale: 1.04 },
    1: { left: '59%', width: '28%', scale: 0.88 },
    2: { left: '80%', width: '20%', scale: 0.72 },
};

function getOffset(index, activeIndex, length) {
    let offset = (index - activeIndex + length) % length;
    if (offset > length / 2) offset -= length;
    return offset;
}

export default function TriptychSection() {
    const { copy } = useLanguage();
    const { heading, subtitle, photos } = copy.triptych;
    const [activeIndex, setActiveIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [dragging, setDragging] = useState(false);
    const dragStartRef = useRef(null);
    const activePhoto = photos[activeIndex % photos.length];

    useEffect(() => {
        if (
            photos.length < 2 ||
            paused ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return undefined;
        }

        const timer = window.setInterval(() => {
            setActiveIndex((index) => (index + 1) % photos.length);
        }, 4200);

        return () => window.clearInterval(timer);
    }, [paused, photos.length]);

    const moveSlide = (direction) => {
        setActiveIndex((index) => (index + direction + photos.length) % photos.length);
    };

    const handlePointerDown = (event) => {
        if (!event.isPrimary || event.button !== 0) return;

        dragStartRef.current = {
            pointerId: event.pointerId,
            x: event.clientX,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        setPaused(true);
    };

    const handlePointerUp = (event) => {
        const drag = dragStartRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;

        const distance = event.clientX - drag.x;
        dragStartRef.current = null;
        setDragging(false);

        if (Math.abs(distance) > 40) {
            moveSlide(distance < 0 ? 1 : -1);
        }

        if (event.pointerType !== 'mouse') {
            setPaused(false);
        }
    };

    const handlePointerCancel = (event) => {
        dragStartRef.current = null;
        setDragging(false);
        if (event.pointerType !== 'mouse') {
            setPaused(false);
        }
    };

    const handleLostPointerCapture = () => {
        dragStartRef.current = null;
        setDragging(false);
    };

    return (
        <section
            className="pcinu-home-section pcinu-gallery-section"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setPaused(false);
                }
            }}
        >
            <div className="pcinu-container">
                <div className="mx-auto max-w-3xl text-center" data-animate>
                    <p className="pcinu-eyebrow">{copy.brand.name}</p>
                    <h2 className="pcinu-section-title mt-3 text-[var(--surface-text)]">
                        {heading}
                    </h2>
                    <p className="pcinu-body-lg mt-4 text-[var(--surface-text-muted)]">
                        {subtitle}
                    </p>
                </div>

                <div
                    className="pcinu-gallery-carousel mt-10"
                    role="region"
                    aria-label={copy.triptych.carouselLabel}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onLostPointerCapture={handleLostPointerCapture}
                    data-dragging={dragging}
                    data-animate
                >
                    {photos.map((photo, index) => {
                        const offset = getOffset(index, activeIndex, photos.length);
                        const position =
                            slidePositions[offset] ??
                            {
                                left: offset < 0 ? '-8%' : '88%',
                                width: '20%',
                                scale: 0.72,
                            };

                        return (
                            <figure
                                key={photo.title}
                                className="pcinu-gallery-slide"
                                data-offset={offset}
                                aria-hidden={Math.abs(offset) > 2}
                                style={{
                                    left: position.left,
                                    width: position.width,
                                    transform: `scale(${position.scale})`,
                                    zIndex: 3 - Math.abs(offset),
                                    opacity: Math.abs(offset) > 2 ? 0 : undefined,
                                    pointerEvents: Math.abs(offset) > 1 ? 'none' : 'auto',
                                }}
                            >
                                <img
                                    src={photo.image}
                                    alt={photo.alt}
                                    draggable="false"
                                    onError={(event) => {
                                        event.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                />
                                <figcaption>{photo.title}</figcaption>
                            </figure>
                        );
                    })}

                </div>

                <div className="pcinu-gallery-caption">
                    <span className="pcinu-gallery-current-title">{activePhoto?.title}</span>
                    <div className="pcinu-gallery-navigation">
                        <div className="pcinu-gallery-controls">
                            <button
                                type="button"
                                onClick={() => moveSlide(-1)}
                                aria-label={copy.triptych.previousLabel}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m15 18-6-6 6-6" />
                                </svg>
                            </button>
                            <span>
                                {String((activeIndex % photos.length) + 1).padStart(2, '0')}
                                <span aria-hidden="true"> / </span>
                                {String(photos.length).padStart(2, '0')}
                            </span>
                            <button
                                type="button"
                                onClick={() => moveSlide(1)}
                                aria-label={copy.triptych.nextLabel}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </button>
                        </div>
                        <div className="pcinu-gallery-dots">
                            {photos.map((photo, index) => (
                                <button
                                    key={photo.title}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`${photo.title} (${index + 1}/${photos.length})`}
                                    aria-current={index === activeIndex ? 'true' : undefined}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
