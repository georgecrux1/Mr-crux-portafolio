import { Config } from "@remotion/cli/config";

// Usa el Chromium que ya está instalado en el servidor (no descarga otro).
Config.setBrowserExecutable("/opt/pw-browsers/chromium_headless_shell");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
