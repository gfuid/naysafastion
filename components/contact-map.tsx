export function ContactMap() {
  return (
    <section className="h-96 bg-muted">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3481.0373773193144!2d76.96!3d29.39!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDIzJzI0LjAiTiA3NsKwNTcnMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Naysa Fashion Location"
        className="grayscale hover:grayscale-0 transition-all duration-500"
      />
    </section>
  )
}
