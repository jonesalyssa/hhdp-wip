import React from "react";
import ReclamationCover from "../../assets/previews/Reclamation.jpg";
import "./Reclamation.css";

const Reclamation = () => {
  return (
    <main className="cemetery-page" id="main" tabIndex={-1}>
      <section className="cemetery-hero">
        <div className="cemetery-hero-inner">
          <div className="cemetery-kicker">
            <span className="cemetery-kicker-line" />
            ORIGINAL COMMENTARY / LAND RECLAMATION
          </div>

          <h1>
            Reclamation, Reuse, and the Resurrection of American Landscapes
          </h1>

          <p className="cemetery-deck">
            From submerged Appalachian communities to thriving public recreation
            sites, the landscapes of Southwest Virginia tell a story of
            industry, conservation, and second chances.
          </p>

          <div className="cemetery-byline">
            <span>BY ALYSSA JONES</span>
            <span className="cemetery-byline-divider">/</span>
            <span>OCTOBER 30, 2026</span>
          </div>
        </div>
      </section>

      <div className="cemetery-feature-image">
        <img src={ReclamationCover} alt="Appalachian landscape" />
        <span className="cemetery-image-caption">
          APPALACHIAN LANDSCAPES / RECLAMATION & REUSE
        </span>
      </div>

      <article className="cemetery-article">
        <div className="cemetery-article-meta">
          <span>THE ESSAY</span>
          <span className="cemetery-meta-rule" />
          <span>LAND RECLAMATION & CONSERVATION</span>
        </div>

        <div className="cemetery-prose">
          <p className="cemetery-lead">
            Growing up in Ridgeway, Virginia, I was warned about what lurks
            beneath the waters of Philpott Lake. I have vivid childhood memories
            of learning about mysterious drownings and catfish the size of men
            supposedly dwelling in submerged homes. As a teenager, I dismissed
            these stories as old wives' tales intended to keep children away
            from the dam.
          </p>

          <p>
            What I thought was just local folklore has some roots in reality,
            minus the exaggerated size of the catfish.
          </p>

          <p>
            Upstream, another lake has legends of its own. According to local
            lore, fairies frolicking through the Blue Ridge Mountains foothills
            wept upon hearing of Christ's crucifixion. Their tears crystallized
            into tiny cross-shaped stones believed to protect against misfortune
            and witches' hexes.
          </p>

          <p>
            Geologists spoiled the fun. The stones are naturally occurring
            staurolite crystals that bear iron. Nonetheless, the legend lent its
            name to what would become Fairy Stone State Park.
          </p>

          <p>Iron built the community now lost under its waters.</p>

          <p>
            Fayerdale was a booming iron-ore mining and logging community in the
            early 1900s that met a swift downfall attributed to the inability to
            compete with more geographically advantageous regions. By the 1920s,
            Fayerdale could no longer compete with regions producing cheaper
            ore. Logging was responsible for much of the remaining economic
            activity until the community's sawmill caught fire in 1928.
          </p>

          <p>
            As economic collapse left families struggling, locals either left or
            turned to illicit moonshine operations to support themselves.
            Fayerdale became a shadow of its former prosperity by the Great
            Depression.
          </p>

          <p>
            In 1933, newspaper publisher Junius B. Fishburn donated over 4,500
            acres of Patrick County land to build a new state park. Roosevelt's
            Civilian Conservation Corps paid unmarried young men a monthly
            salary of $30 to dam Goblintown Creek, create trails, and build
            cabins to transform the community into Fairy Stone State Park.
            Finally, the former site of Fayerdale was flooded to create Fairy
            Stone Lake.
          </p>

          <p>
            Within less than 4 decades, this community went from an emerging
            economy to a recreation site we still enjoy almost a century later.
          </p>

          <p>
            Fairy Stone State Park now serves as a recreational site for
            camping, fishing, boating, and swimming as visitors search for the
            legendary cross-shaped stones. This transformation illuminates the
            potential for post-industrial land reuse.
          </p>

          <p>
            Unlike Fairy Stone Lake's transition from an industrial community to
            a public recreation site, Philpott Lake demonstrates how multiple
            land uses can healthily coexist.
          </p>

          <p>
            Philpott Dam was completed in the 1950s by the U.S. Army Corps of
            Engineers to provide hydroelectric power and protection against
            flooding. This reservoir also serves as a recreation hub for
            fishing, boating, and camping, and it even includes a park with a
            playground I frequented as a child.
          </p>

          <p>
            Flood protection, recreation, and electricity generation occur
            simultaneously at Philpott. Recreational access does not diminish
            the reservoir's importance to the communities it serves.
          </p>
        </div>

        <aside className="cemetery-pullquote">
          <span className="cemetery-quote-symbol">“</span>
          <blockquote>
            Permanence does not always correlate with environmental decline.
          </blockquote>
        </aside>

        <div className="cemetery-prose">
          <p>
            One of today's most common arguments against new energy production,
            mineral extraction, and industrial projects is that we cannot
            sacrifice the environment for short-term economic gain. This is a
            concern that we must take seriously, but it paints an incomplete
            picture of the prospects for future land use.
          </p>

          <p>
            Industrial development can absolutely alter ecosystems, damage
            habitats, and irreversibly reshape communities. This merits healthy
            scrutiny. However, permanence does not always correlate with
            environmental decline.
          </p>

          <p>
            What I discounted as childhood ghost stories turned out to be my
            home county's most notable land-use successes.
          </p>

          <p>
            Fairy Stone is a thriving conservation and recreation landscape.
            Philpott now generates low-carbon electricity while providing flood
            protection and public recreation. These sites demonstrate that land
            can not only retain but sometimes gain value.
          </p>

          <p className="cemetery-conclusion">
            Production is sometimes only a small part of the land's history, and
            it's not necessarily competing with generational conservation
            efforts. As we continue to weigh the consequences of new projects,
            we should approach options for reclamation as opportunities rather
            than afterthoughts.
          </p>
        </div>
      </article>
    </main>
  );
};

export default Reclamation;
