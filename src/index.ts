// src/index.ts

// Version of the plugin API understood by this definitions package
export const PLUGIN_API_VERSION = 1 as const;

// A plugin is just a function that returns a string.
export type DemoPlugin = () => string;

// The minimal manifest a plugin must provide.
// For now: just "kind" + "apiVersion" so the host can verify compatibility.
export interface RemotePluginManifest {
    kind: "demo-plugin";
    apiVersion: typeof PLUGIN_API_VERSION;
}

// The shape that a remote plugin JS module must expose after you load it.
// The host will dynamically import this module from a GitHub release asset/CDN.
export interface RemotePluginModule {
    manifest: RemotePluginManifest;
    createPlugin: () => DemoPlugin;
}
