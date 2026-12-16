export const origin = "https://n0xah.github.io";
export const releaseReady = true;
export const draftPreviewRequested = process.env.PORTFOLIO_DRAFTS === "1";

if (process.env.PORTFOLIO_RELEASE === "1" && !releaseReady) {
  throw new Error("La V1 doit être validée avant de générer un artefact publiable.");
}
