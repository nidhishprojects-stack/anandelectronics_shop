export default function ShopMap() {
  return (
    <div className="overflow-hidden rounded-xl border border-outline-variant shadow-card">
      <iframe
        allowFullScreen
        className="h-[420px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.0316226499!2d78.11939637507758!3d9.921892290143693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c5e49a21dc85%3A0x8b6f24cba7b33451!2sAnand%20Electronics!5e0!3m2!1sen!2sin!4v1719405600000!5m2!1sen!2sin"
        style={{ border: 0 }}
        title="Anand Electronics location on Google Maps"
      />
    </div>
  );
}
