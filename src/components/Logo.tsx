// Official Nexora Media logo. Exported from the owner's master artwork
// ("Nexora Media Luxury Brand Logo.png") with the background removed; the
// artwork itself is not redrawn or recoloured. Replace these files with the
// designer's vector export when it is available.
export default function Logo({ light = false }: { light?: boolean }) {
  if (light) {
    // On dark green backgrounds the logo sits on an ivory panel so its
    // original colours stay legible.
    return (
      <span className="inline-flex rounded-2xl bg-cream px-5 py-4">
        <img
          src="/brand/nexora-logo-full.webp"
          alt="Nexora Media — Digital & Social Media Marketing Agency"
          width={519}
          height={400}
          className="h-28 w-auto"
          loading="lazy"
          decoding="async"
        />
      </span>
    );
  }

  return (
    <img
      src="/brand/nexora-logo-lockup.webp"
      alt="Nexora Media"
      width={229}
      height={160}
      className="h-12 w-auto sm:h-14"
      decoding="async"
    />
  );
}
