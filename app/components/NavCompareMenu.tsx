"use client";

/**
 * Compatibility shim (2026-12-17).
 *
 * "Compare" used to be a standalone top-level dropdown. It has been folded
 * into the unified "Resources" dropdown so Compare no longer appears as its
 * own nav item anywhere. All existing imports of <NavCompareMenu /> keep
 * working unchanged and now render the Resources menu.
 */
export { NavResourcesMenu as NavCompareMenu } from "./NavResourcesMenu";
