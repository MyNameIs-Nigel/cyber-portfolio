"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { AMBIENT_SCENES, SCENE_QUERY_PARAM } from "./ambient.constants";
import { resolveScene } from "./resolveScene";

const AmbientBackdrop = dynamic(() => import("./AmbientBackdrop").then((module) => module.AmbientBackdrop));

export function AmbientSettings() {
  const searchParams = useSearchParams();
  const scene = resolveScene(searchParams.get(SCENE_QUERY_PARAM));

  return (
    <>
      {scene === "none" ? null : <AmbientBackdrop id={scene} />}
      <label className="inline-flex items-center gap-2 text-xs text-muted">
        Background effect
        <select
          className="rounded-lg border border-border bg-surface px-2 py-1.5 text-xs text-fg"
          value={scene}
          onChange={(event) => {
            const url = new URL(window.location.href);
            url.searchParams.set(SCENE_QUERY_PARAM, event.currentTarget.value);
            window.history.pushState(null, "", url);
          }}
        >
          {AMBIENT_SCENES.map((id) => (
            <option key={id} value={id}>
              {id[0].toUpperCase() + id.slice(1)}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
