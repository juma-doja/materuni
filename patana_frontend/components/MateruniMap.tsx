"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, LocateFixed } from "lucide-react";

type Language = "sw" | "en";

const mapCopy = {
  sw: {
    marker: "Materuni Waterfalls",
    place: "Uru Mashariki · Moshi, Tanzania",
    mapMode: "Mtazamo wa pembe",
    twoD: "Ramani ya juu",
    fallback: "Ramani hai haijafunguka. Fungua ramani ya Materuni.",
    locate: "Rudisha mwonekano Materuni",
  },
  en: {
    marker: "Materuni Waterfalls",
    place: "Uru Mashariki · Moshi, Tanzania",
    mapMode: "Tilt map view",
    twoD: "Top-down map",
    fallback: "The live map did not load. Open the Materuni map.",
    locate: "Return to Materuni",
  },
} satisfies Record<Language, Record<string, string>>;

export default function MateruniMap({ language }: { language: Language }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("maplibre-gl").Map | null>(null);
  const localeRef = useRef(language);
  const [is3D, setIs3D] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  localeRef.current = language;

  useEffect(() => {
    let cancelled = false;
    let marker: import("maplibre-gl").Marker | undefined;
    let mapLoaded = false;

    void import("maplibre-gl").then(({ Map, Marker, Popup, NavigationControl, AttributionControl, setWorkerUrl }) => {
      if (cancelled || !containerRef.current) return;
      setWorkerUrl("/maplibre-gl-worker.mjs");
      let map: import("maplibre-gl").Map;
      try {
        map = new Map({
          container: containerRef.current,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: [37.3997, -3.2504],
          zoom: 13.8,
          minZoom: 8,
          maxZoom: 18,
          attributionControl: false,
          cooperativeGestures: true,
        });
      } catch {
        setFallback(true);
        return;
      }
      mapRef.current = map;
      map.addControl(new NavigationControl({ showCompass: true, visualizePitch: true }), "top-right");
      map.addControl(new AttributionControl({ compact: true }), "bottom-right");

      const markerElement = document.createElement("button");
      markerElement.type = "button";
      markerElement.className = "materuni-map-marker";
      markerElement.setAttribute("aria-label", mapCopy[localeRef.current].marker);
      const pulse = document.createElement("span");
      pulse.className = "materuni-map-marker-pulse";
      const core = document.createElement("span");
      core.className = "materuni-map-marker-core";
      markerElement.append(pulse, core);

      const popupNode = document.createElement("div");
      popupNode.className = "materuni-map-popup-content";
      const title = document.createElement("strong");
      title.textContent = mapCopy[localeRef.current].marker;
      const place = document.createElement("span");
      place.textContent = mapCopy[localeRef.current].place;
      popupNode.append(title, place);
      const popup = new Popup({ offset: 20, closeButton: true, className: "materuni-map-popup" }).setDOMContent(popupNode);
      marker = new Marker({ element: markerElement, anchor: "center" })
        .setLngLat([37.3997, -3.2504])
        .setPopup(popup)
        .addTo(map);

      map.once("load", () => {
        mapLoaded = true;
        if (!cancelled) setReady(true);
      });
      map.on("error", (event) => {
        if (!cancelled && !mapLoaded && event.error) setFallback(true);
      });
    }).catch(() => {
      if (!cancelled) setFallback(true);
    });

    return () => {
      cancelled = true;
      marker?.remove();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const markerButton = containerRef.current?.querySelector<HTMLButtonElement>(".materuni-map-marker");
    if (markerButton) markerButton.setAttribute("aria-label", mapCopy[language].marker);
    const popup = containerRef.current?.querySelector(".materuni-map-popup-content");
    if (popup) {
      const [title, place] = popup.children;
      if (title) title.textContent = mapCopy[language].marker;
      if (place) place.textContent = mapCopy[language].place;
    }
  }, [language]);

  const togglePerspective = () => {
    const map = mapRef.current;
    if (!map) return;
    const next3D = !is3D;
    setIs3D(next3D);
    map.easeTo({ pitch: next3D ? 58 : 0, bearing: next3D ? -18 : 0, duration: 900 });
    map.setProjection({ type: next3D ? "globe" : "mercator" });
  };

  const returnToMateruni = () => mapRef.current?.flyTo({ center: [37.3997, -3.2504], zoom: 13.8, duration: 1100 });
  const copy = mapCopy[language];

  return (
    <div className={`materuni-map ${is3D ? "is-tilted" : ""}`}>
      {fallback ? (
        <iframe
          className="materuni-map-fallback"
          title={language === "sw" ? "Ramani ya Materuni" : "Map of Materuni"}
          src="https://www.openstreetmap.org/export/embed.html?bbox=37.356%2C-3.278%2C37.444%2C-3.222&layer=mapnik&marker=-3.2504%2C37.3997"
          loading="lazy"
        />
      ) : (
        <div ref={containerRef} className="materuni-map-canvas" aria-label={language === "sw" ? "Ramani shirikishi ya Materuni" : "Interactive map of Materuni"} />
      )}
      {!ready && !fallback && <div className="materuni-map-loading" aria-hidden="true"><span /></div>}
      <div className="materuni-map-label"><Compass size={14} /><span>MATERUNI <i>·</i> KILIMANJARO</span></div>
      <div className="materuni-map-tools">
        {!fallback && <button type="button" onClick={togglePerspective} aria-pressed={is3D} title={is3D ? copy.twoD : copy.mapMode}>{is3D ? "2D" : "3D"}</button>}
        {!fallback && <button type="button" onClick={returnToMateruni} aria-label={copy.locate} title={copy.locate}><LocateFixed size={16} /></button>}
      </div>
      {fallback && <p className="materuni-map-fallback-note">{copy.fallback}</p>}
    </div>
  );
}
