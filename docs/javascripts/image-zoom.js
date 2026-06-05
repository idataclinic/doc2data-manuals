(function () {
  const selector = "a.manual-image-link img";
  const zoom = 1.15;
  const previewWidth = 560;
  const previewHeight = 260;

  function setupZoom() {
    let preview = document.querySelector(".manual-zoom-preview");
    if (!preview) {
      preview = document.createElement("div");
      preview.className = "manual-zoom-preview";
      document.body.appendChild(preview);
    }

    document.querySelectorAll(selector).forEach((image) => {
      if (image.dataset.zoomReady === "true") return;
      image.dataset.zoomReady = "true";

      const show = () => {
        preview.style.backgroundImage = `url("${image.currentSrc || image.src}")`;
        preview.classList.add("is-visible");
      };

      const hide = () => {
        preview.classList.remove("is-visible");
      };

      const move = (event) => {
        const rect = image.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width));
        const y = Math.max(0, Math.min(event.clientY - rect.top, rect.height));
        const sourceWidth = image.naturalWidth || rect.width;
        const sourceHeight = image.naturalHeight || rect.height;
        const scaleX = sourceWidth / rect.width;
        const scaleY = sourceHeight / rect.height;
        const bgWidth = sourceWidth * zoom;
        const bgHeight = sourceHeight * zoom;
        const bgX = -(x * scaleX * zoom - previewWidth / 2);
        const bgY = -(y * scaleY * zoom - previewHeight / 2);
        const pad = 16;
        const left = Math.min(window.innerWidth - previewWidth - pad, event.clientX + pad);
        const top = Math.min(window.innerHeight - previewHeight - pad, event.clientY + pad);

        preview.style.left = `${Math.max(pad, left)}px`;
        preview.style.top = `${Math.max(pad, top)}px`;
        preview.style.backgroundSize = `${bgWidth}px ${bgHeight}px`;
        preview.style.backgroundPosition = `${bgX}px ${bgY}px`;
      };

      image.addEventListener("mouseenter", show);
      image.addEventListener("mousemove", move);
      image.addEventListener("mouseleave", hide);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupZoom);
  } else {
    setupZoom();
  }

  document.addEventListener("DOMContentSwitch", setupZoom);
})();
