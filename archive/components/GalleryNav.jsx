import { Link } from 'react-router-dom';

// Top bar of a gallery page; the tab ids double as the gallery layout class names
export function GalleryNav({ navRef }) {
  return (
    <nav ref={navRef}>
      <div className="nav-item back-btn">
        <Link to="/design">
          <p>← GRAPHIC DESIGN</p>
        </Link>
      </div>

      <div className="nav-item">
        <p id="layout-1-gallery">GALLERY</p>
      </div>

      <div className="nav-item">
        <p id="layout-2-gallery">DETAILED</p>
      </div>

      <div className="nav-item">
        <p id="layout-3-gallery">INFO</p>
      </div>
    </nav>
  );
}
