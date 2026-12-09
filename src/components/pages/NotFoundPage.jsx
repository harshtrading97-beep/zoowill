// Branded 404 Page in Zoowill's aesthetic for unknown URL paths
import { ArrowLeft, Compass, MessageCircle } from "lucide-react";
import { WHATSAPP_ENQUIRY_URL } from "../../data/navigation";

export default function NotFoundPage({ onGoHome, onGoToCatalogue }) {
  return (
    <section
      style={{
        minHeight: "76vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "160px 20px 80px",
        background: "linear-gradient(180deg, #FAF8F5 0%, #F3EFEA 100%)",
      }}
    >
      <div
        style={{
          maxWidth: 540,
          width: "100%",
          background: "#FFFFFF",
          border: "1px solid rgba(231, 174, 175, 0.55)",
          borderRadius: 26,
          padding: "44px 28px",
          textAlign: "center",
          boxShadow: "0 24px 60px -20px rgba(26, 23, 21, 0.12)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: 18,
            fontWeight: 600,
            color: "#D44515",
            marginBottom: 8,
          }}
        >
          404 · Route Not Found
        </span>

        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 400,
            color: "#1A1715",
            lineHeight: 1.12,
            marginBottom: 14,
          }}
        >
          Page Not Found
        </h1>

        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 14,
            color: "#6B625C",
            lineHeight: 1.65,
            marginBottom: 28,
          }}
        >
          The page you are looking for does not exist or may have moved. Return to the Zoowill home page or browse our handcrafted equestrian catalogue.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <button
            type="button"
            onClick={onGoToCatalogue}
            className="btn btn-terra"
          >
            <Compass size={15} strokeWidth={1.9} />
            <span>Back to Catalogue</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="btn btn-outline"
          >
            <ArrowLeft size={14} strokeWidth={1.9} />
            <span>Back to Home</span>
          </button>
        </div>

        <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(231, 174, 175, 0.3)" }}>
          <a
            href={WHATSAPP_ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: "#D44515",
              textDecoration: "none",
            }}
          >
            <MessageCircle size={13} strokeWidth={2} />
            <span>Need help finding equipment? Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
