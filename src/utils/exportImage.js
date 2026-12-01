// html2canvas does not support CSS `object-fit`, so cropped photos get
// stretched to their box. Before rendering, swap each <img> in the cloned
// DOM for a div that uses `background-size` (which html2canvas supports).
export function replaceObjectFitImages(sourceRoot) {
  const sourceImgs = Array.from(sourceRoot.querySelectorAll("img"));
  return (clonedDoc, clonedRoot) => {
    const root = clonedRoot ?? clonedDoc;
    const clonedImgs = Array.from(root.querySelectorAll("img"));
    clonedImgs.forEach((clone, i) => {
      const source = sourceImgs[i];
      if (!source) return;
      const fit = window.getComputedStyle(source).objectFit;
      if (fit !== "cover" && fit !== "contain") return;
      const rect = source.getBoundingClientRect();
      const div = clonedDoc.createElement("div");
      div.className = clone.className;
      div.setAttribute("role", "img");
      div.style.width = `${rect.width}px`;
      div.style.height = `${rect.height}px`;
      div.style.display = "block";
      div.style.backgroundImage = `url("${source.currentSrc || source.src}")`;
      div.style.backgroundSize = fit;
      div.style.backgroundPosition = "center";
      div.style.backgroundRepeat = "no-repeat";
      clone.parentNode.replaceChild(div, clone);
    });
  };
}
