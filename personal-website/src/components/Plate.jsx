/* Full-bleed animated art panel with a small caption, between sections. */
export default function Plate({ scene, caption, align = 'left' }) {
  return (
    <figure className="plate" data-scene={scene}>
      <figcaption className={`plate-caption ${align}`}>{caption}</figcaption>
    </figure>
  )
}
