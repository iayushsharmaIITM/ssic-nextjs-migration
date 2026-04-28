import Link from "next/link";

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div>
          <i className="fas fa-phone-alt"></i>
          <a href="tel:8874667588">+91 88746 67588</a>
          <a href="tel:9936816482" className="tb-second">+91 99368 16482</a>
          <a href="mailto:ssic.nsd@gmail.com">
            <i className="fas fa-envelope"></i> ssic.nsd@gmail.com
          </a>
        </div>
        <div className="tb-right">
          <Link href="/#admission" className="tb-right-link">
            <i className="fas fa-user-plus"></i> Apply Now
          </Link>
          <Link href="/#notices">
            <i className="fas fa-bell"></i> Notices
          </Link>
          <Link href="/contact">
            <i className="fas fa-map-marker-alt"></i> Location
          </Link>
        </div>
      </div>
    </div>
  );
}
