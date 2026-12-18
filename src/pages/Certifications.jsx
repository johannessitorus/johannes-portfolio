
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import CertificationCard from "../components/CertificationCard";
import PreviewImage from "../components/PreviewImage";
import { portfolio } from "../data/portfolio";

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (selectedCertificate && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedCertificate]);

  const certifications = [...portfolio.certifications].sort(
    (a, b) => (b.issued || "").localeCompare(a.issued || "")
  );

  const providers = [
    "All",
    ...new Set(certifications.map((cert) => cert.provider)),
  ];

  const filteredCertifications =
    activeFilter === "All"
      ? certifications
      : certifications.filter(
          (cert) => cert.provider === activeFilter
        );

  return (
    <div className="page-reveal space-y-12">
      {/* Page Header */}
      <section className="pt-8">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
          Certifications
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-6 max-w-2xl leading-7 text-accent">
          Professional certifications, digital badges,
          and completed learning programs.
        </p>

        <div className="mt-10 h-px bg-white/10" />
      </section>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {providers.map((provider) => (
          <button
            key={provider}
            type="button"
            onClick={() => setActiveFilter(provider)}
            aria-pressed={activeFilter === provider}
            className={`min-h-11 rounded-md border px-5 py-2.5 font-mono text-xs transition-colors ${
              activeFilter === provider
                ? "border-primary bg-primary text-background"
                : "border-accent/70 text-accent hover:border-accent hover:text-primary"
            }`}
          >
            {provider}
          </button>
        ))}
      </div>

      {/* Certificates Grid */}
      {filteredCertifications.length === 0 && <p>No certificates to display.</p>}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCertifications.map((certification) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            onPreview={(certificate, trigger) => {
              triggerRef.current = trigger;
              setSelectedCertificate(certificate);
            }}
          />
        ))}
      </section>

      {/* Certificate Preview Modal */}
      <dialog
          ref={dialogRef}
          aria-labelledby="certificate-preview-title"
          className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-auto rounded-xl border border-accent/70 bg-surface text-primary backdrop:bg-black/90"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect();
              if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
                event.currentTarget.close();
              }
            }
          }}
          onClose={() => {
            setSelectedCertificate(null);
            triggerRef.current?.focus();
          }}
        >
          {selectedCertificate && <>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 p-4">
              <h2 id="certificate-preview-title" className="min-w-0 text-sm font-medium text-primary">
                {selectedCertificate.title}
              </h2>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current.close()}
                aria-label="Close certificate preview"
                className="grid size-11 shrink-0 place-items-center rounded-md text-accent hover:bg-white/10 hover:text-primary"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto p-4">
              <PreviewImage
                key={selectedCertificate.image}
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
              />
            </div>
          </>}
      </dialog>
    </div>
  );
}
