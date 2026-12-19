/** Renders /articles/hailuo-ai-vs-seedance-reels with the two supplied Shorts in vertical players. */
export function HailuoSeedancePost() {
  return (
    <>
      <p>
        Today, I tried Hailuo AI to create a promotional video for my clothing website, <a href="https://www.outlierfit.shop">OutlierFit</a>.
      </p>
      <p>
        Before trying it, I worried that the result might fall short of the video I had previously generated with Seedance,
        especially given the much lower price. I was pleasantly surprised by how well it turned out.
      </p>
      <h2>My Hailuo AI video</h2>
      <p>This 11-second video cost me about $1.</p>
      <figure className="article-figure">
        <iframe
          className="article-short-video"
          src="https://www.youtube-nocookie.com/embed/wAgPsmhvpTQ"
          title="OutlierFit promotional reel generated with Hailuo AI"
          width="360"
          height="640"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <figcaption>Hailuo AI · 11 seconds · About $1</figcaption>
      </figure>
      <h2>My Seedance video</h2>
      <p>This 30-second video cost me about $15.</p>
      <figure className="article-figure">
        <iframe
          className="article-short-video"
          src="https://www.youtube-nocookie.com/embed/T0sdSK6XKDA"
          title="OutlierFit promotional reel generated with Seedance"
          width="360"
          height="640"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <figcaption>Seedance · 30 seconds · About $15</figcaption>
      </figure>
      <h2>My impression</h2>
      <p>
        The Seedance video looks more realistic to me. I’m still very happy with the Hailuo AI result, especially for about $1.
        Based on this experience, I strongly recommend Hailuo AI to entrepreneurs looking for an affordable way to create promotional videos.
      </p>
    </>
  );
}
