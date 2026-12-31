import { FaFacebook, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { useEffect } from "react";

const products = [
  ["card1", "Web development", "Fast, responsive websites built around your business.", "Learn more"],
  ["card2", "Mobile apps", "Android and iOS apps from first idea to release.", "Get started"],
  ["card3", "Cloud solutions", "Host, scale and monitor your applications.", "Explore cloud"],
  ["card4", "AI chatbot", "Answers drawn from your approved documents.", "Try the assistant"],
];
const business = [
  ["business1", "Workflow automation", "Cut repeated manual work and save time.", "Learn more"],
  ["business2", "Data analytics", "Turn business data into clear dashboards.", "Learn more"],
  ["business3", "Fintech", "Digital products for finance needs.", "Discuss a project"],
  ["business4", "Support", "Maintenance and help after launch.", "Contact us"],
];
const columns = {
  Solutions: ["Web", "Mobile", "Cloud", "AI chatbot"],
  Services: ["Development", "Automation", "Analytics", "Support"],
  Industries: ["Education", "Fintech", "Business"],
  Company: ["About us", "Careers", "Contact us"],
  Legal: ["Privacy", "Terms of use"],
};

const picture = (name) => ({
  backgroundImage: `url(/${name}.jpg), linear-gradient(135deg, #dbe8fb, #e9e4ff)`,
});

function Cards({ items }) {
  return (
    <div className="grid4">
      {items.map(([image, title, text, button]) => (
        <article className="pcard" key={title}>
          <div className="pimg" style={picture(image)} />
          <div className="pbody">
            <h3>{title}</h3>
            <p>{text}</p>
            <a className="btn" href="#contact">{button}</a>
          </div>
        </article>
      ))}
    </div>
  );
}

function Panel({ id, image, title, text, button }) {
  return (
    <section className="wide" id={id}>
      <div className="wide-copy">
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="btn" href="#contact">{button}</a>
      </div>
      <div className="wide-img" style={picture(image)} />
    </section>
  );
}

export default function Sections() {
    useEffect(() => {
        const seen = new IntersectionObserver((list) => list.forEach((e) => {
            if (e.isIntersecting) {
            e.target.classList.add("show");
            seen.unobserve(e.target);
            }
        }), { threshold: 0.15 });
        document.querySelectorAll(".pcard, .wide, .follow").forEach((el) => {
            el.classList.add("reveal");
            seen.observe(el);
        });
        return () => seen.disconnect();
        }, []);
  return (
    <main>
      <section className="block" id="solutions"><Cards items={products} /></section>
      <Panel id="services" image="panel1" title="Designed for today and tomorrow"
        text="Software that grows with your team, your customers and your goals." button="Start your project" />
      <section className="block blue" id="industries">
        <h2>For business</h2>
        <Cards items={business} />
      </section>
      <Panel id="about" image="panel2" title="About Optymal Gateway"
        text="We develop software solutions and provide services for businesses." button="Talk to our team" />

      <section className="follow">
        <h3>Follow Optymal Gateway</h3>
        <div>
          {[FaFacebook, FaXTwitter, FaYoutube].map((Icon, i) => <a href="#home" key={i}><Icon /></a>)}
        </div>
      </section>

      <footer id="contact">
        {Object.entries(columns).map(([heading, links]) => (
          <div key={heading}>
            <h4>{heading}</h4>
            {links.map((l) => <a href="#home" key={l}>{l}</a>)}
          </div>
        ))}
        <small>© 2026 Optymal Gateway</small>
      </footer>

      <a className="to-top" href="#home">Back to top ↑</a>
    </main>
  );
}