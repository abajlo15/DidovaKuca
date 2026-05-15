"use client";

import { AdvancedMarker, APIProvider, Map } from "@vis.gl/react-google-maps";
import { useI18n } from "@/components/I18nProvider";

type PropertyMapProps = {
  lat: number;
  lng: number;
  title: string;
  mapsUrl?: string;
};

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID ?? "DEMO_MAP_ID";

export function PropertyMap({ lat, lng, title, mapsUrl }: PropertyMapProps) {
  const { messages } = useI18n();

  if (!apiKey) {
    return null;
  }

  return (
    <div className="mt-6 space-y-4">
      <div
        className="overflow-hidden rounded-2xl ring-1 ring-slate-200"
        role="region"
        aria-label={messages.ui.mapAriaLabel}
      >
        <APIProvider apiKey={apiKey}>
          <Map
            defaultCenter={{ lat, lng }}
            defaultZoom={16}
            mapId={mapId}
            gestureHandling="cooperative"
            className="h-72 w-full"
          >
            <AdvancedMarker position={{ lat, lng }} title={title} />
          </Map>
        </APIProvider>
      </div>

      {mapsUrl ? (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          {messages.ui.showMap}
        </a>
      ) : null}
    </div>
  );
}
