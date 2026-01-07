const GoogleMap = () => {
  return (
    <div className="w-full h-80 rounded-xl overflow-hidden border border-border shadow-card">
      <iframe
        className="w-full h-full"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3639.665638646333!2d78.0153483747025!3d11.118258589052038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babd5002c1f213f%3A0xcc39431d26c4ec75!2sSri%20Sendhur%20Muruga%20Car%20Parking!5e1!3m2!1sen!2sin!4v1767757499419!5m2!1sen!2sin"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        title="Sri Sendhur Muruga Car Parking - Namakkal"
      />
    </div>
  );
};

export default GoogleMap;
