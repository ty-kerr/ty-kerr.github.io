/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
